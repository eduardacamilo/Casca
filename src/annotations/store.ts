import { useEffect, useState } from 'react'
import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import type { Pin, PinAnchor } from './types'
import { storageKey } from '@/lib/storage-key'
import { opcoesProjeto, projetoAtivo } from '@/projetos/registro'

// Anotações compartilhadas no Supabase. Chave pública (anon): a tabela `pins` permite ler, criar
// e excluir; editar e reposicionar usam substituição de registro. Configure o projeto Supabase em
// VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY (ver .env.example) — nunca comite credenciais reais.
// Sem as variáveis, a camada de anotações fica desativada (avisa no console) em vez de derrubar a casca.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY
const supabase: SupabaseClient | null = supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null
export const annotationsConfigured = supabase !== null
if (!annotationsConfigured) console.warn('Anotações desativadas: configure VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY (ver .env.example) para habilitar.')

export const canEdit = true // qualquer visitante cria anotações
export const canManage = true
export const canDelete = true // qualquer visitante exclui

type Row = { id: string; data: Omit<Pin, 'id'> }
const toPin = (r: Row): Pin => ({ ...r.data, id: r.id })
// Cada projeto vê só os próprios comentários. Comentário sem projeto (criado antes da separação) é do primeiro projeto.
const doProjetoAtivo = (pin: Pin) => (pin.projeto ?? opcoesProjeto[0].id) === projetoAtivo.id
const moving = new Set<string>()
const requireSupabase = (): SupabaseClient => {
  if (!supabase) throw new Error('Configure VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY (ver .env.example) para usar as anotações.')
  return supabase
}

export function usePins() {
  const [pins, setPins] = useState<Pin[]>([])
  useEffect(() => {
    if (!supabase) return
    const merge = (list: Pin[]) =>
      setPins((cur) => {
        const ids = new Set(cur.map((p) => p.id))
        return [...cur, ...list.filter((p) => !ids.has(p.id))]
      })
    supabase
      .from('pins')
      .select('id, data')
      .order('created_at')
      .then(({ data }) => data && merge((data as Row[]).map(toPin).filter(doProjetoAtivo)))
    const channel = supabase
      .channel(`pins:${crypto.randomUUID()}`)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'pins' }, (e) => merge([toPin(e.new as Row)].filter(doProjetoAtivo)))
      .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'pins' }, (e) =>
        setPins((cur) => cur.filter((p) => p.id !== (e.old as { id: string }).id)),
      )
      .subscribe()
    return () => {
      supabase.removeChannel(channel)
    }
  }, [])
  const add = (pin: Pin) => {
    setPins((cur) => [...cur, pin])
    if (!supabase) return void console.warn('Anotação não salva: Supabase não configurado (ver .env.example).')
    const { id, ...resto } = pin
    const data = { ...resto, projeto: projetoAtivo.id }
    supabase.from('pins').insert({ id, data }).then(({ error }) => error && console.error('Falha ao salvar anotação', error))
  }
  const remove = (id: string) => {
    setPins((cur) => cur.filter((p) => p.id !== id))
    if (!supabase) return void console.warn('Exclusão não sincronizada: Supabase não configurado (ver .env.example).')
    supabase.from('pins').delete().eq('id', id).then(({ error }) => error && console.error('Falha ao excluir anotação', error))
  }
  const move = async (id: string, screen: string, anchor: PinAnchor) => {
    const sb = requireSupabase()
    if (moving.has(id)) throw new Error('Aguarde o reposicionamento atual.')
    if (!anchor.selector || ![anchor.x, anchor.y, anchor.px, anchor.py].every((value) => typeof value === 'number' && Number.isFinite(value))) throw new Error('Destino inválido.')
    moving.add(id)
    try {
      const { data: original, error: readError } = await sb.from('pins').select('id, data').eq('id', id).single()
      if (readError || !original || original.data.screen !== screen || (original.data.scope && original.data.scope !== 'elemento')) throw new Error('Anotação não encontrada nesta tela.')
      // A RLS atual permite INSERT/DELETE, mas não UPDATE. Cria a nova âncora
      // antes de remover o registro anterior, preservando texto, autor e data.
      const replacement: Row = { id: crypto.randomUUID(), data: { ...original.data, ...anchor } }
      const { error: insertError } = await sb.from('pins').insert(replacement)
      if (insertError) throw insertError
      const { data: deleted, error: deleteError } = await sb.from('pins').delete().eq('id', id).select('id')
      if (deleteError || !deleted?.length) {
        // Se a resposta se perdeu depois do DELETE, a remoção pode ter sido
        // concluída. Só desfaz a cópia após confirmar que o original existe.
        const { data: stillOriginal, error: verifyError } = await sb.from('pins').select('id').eq('id', id).maybeSingle()
        if (verifyError) throw new Error('Não foi possível confirmar o salvamento. O comentário foi preservado; recarregue para conferir se há uma cópia.')
        if (stillOriginal) {
          const { error: rollbackError } = await sb.from('pins').delete().eq('id', replacement.id)
          if (rollbackError) throw new Error('A posição anterior foi preservada, mas uma cópia pode ter sido criada. Recarregue para conferir.')
          throw new Error('Não foi possível salvar a nova posição. Tente novamente.')
        }
      }
      const next = toPin(replacement)
      setPins((current) => [...current.filter((pin) => pin.id !== id && pin.id !== next.id), next])
      return next
    } finally {
      moving.delete(id)
    }
  }
  const update = async (id: string, kind: Pin['kind'], text: string) => {
    const sb = requireSupabase()
    if (moving.has(id)) throw new Error('Aguarde a alteração atual.')
    if (!text.trim()) throw new Error('Escreva a anotação antes de salvar.')
    moving.add(id)
    try {
      const { data: original, error: readError } = await sb.from('pins').select('id, data').eq('id', id).single()
      if (readError || !original) throw new Error('Anotação não encontrada. Recarregue a página.')
      const replacement: Row = { id: crypto.randomUUID(), data: { ...original.data, kind, text: text.trim(), editedAt: new Date().toISOString() } }
      const { error: insertError } = await sb.from('pins').insert(replacement)
      if (insertError) throw new Error('Não foi possível salvar a edição. Tente novamente.')
      const { data: deleted, error: deleteError } = await sb.from('pins').delete().eq('id', id).select('id')
      if (deleteError || !deleted?.length) {
        const { data: stillOriginal, error: verifyError } = await sb.from('pins').select('id').eq('id', id).maybeSingle()
        if (verifyError) throw new Error('Não foi possível confirmar a edição. Recarregue para conferir o comentário.')
        if (stillOriginal) {
          const { error: rollbackError } = await sb.from('pins').delete().eq('id', replacement.id)
          if (rollbackError) throw new Error('O original foi preservado, mas pode haver uma cópia. Recarregue para conferir.')
          throw new Error('Não foi possível salvar a edição. Tente novamente.')
        }
      }
      const next = toPin(replacement)
      setPins((current) => [...current.filter((pin) => pin.id !== id && pin.id !== next.id), next])
      return next
    } finally {
      moving.delete(id)
    }
  }
  return [pins, add, remove, move, update] as const
}

const AUTHOR_KEY = 'protoshell-autor'
export const getAuthor = () => {
  try {
    return localStorage.getItem(storageKey(AUTHOR_KEY)) ?? ''
  } catch {
    return ''
  }
}
export const setAuthor = (name: string) => {
  try {
    localStorage.setItem(storageKey(AUTHOR_KEY), name)
  } catch {
    /* sem storage */
  }
}
