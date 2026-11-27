import { tituloTela } from '@/lib/menu'
import { useEffect, useMemo, useState } from 'react'
import { useProfile } from '@/journey/profile'
import { useNavigate } from 'react-router-dom'
import { Clock, CornerDownLeft, GraduationCap, Search, type LucideIcon } from '@/components/icons'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'
import { screens } from '@/screens'
import { storageKey } from '@/lib/storage-key'

// Busca rápida (⌘K / Ctrl+K): telas visíveis para o perfil ativo no menu.
// "Inteligente": ignora acentos e maiúsculas, aceita várias palavras em qualquer ordem.
// Substitua/estenda por registros do seu protótipo.
type Item = { grupo: string; titulo: string; sub?: string; to: string; icon: LucideIcon }

// Recentes: últimos itens abertos pela busca (por navegador).
const RECENTES = 'busca-recentes'
const lerRecentes = (): Item[] => { try { return JSON.parse(localStorage.getItem(storageKey(RECENTES)) ?? '[]') } catch { return [] } }

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

export function BuscaRapida({ telas, compacto = false }: { telas: string[]; compacto?: boolean }) {
  const [aberta, setAberta] = useState(false)
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const navigate = useNavigate()
  const pode = (p: string) => telas.includes(p)
  const perfil = useProfile()

  // Atalho global ⌘K / Ctrl+K
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setAberta((a) => !a)
      }
    }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [])

  const itens = useMemo<Item[]>(() => screens.filter((s) => !s.hidden && pode(s.path)).map((s) => ({ grupo: 'Telas', titulo: tituloTela(s.path, s.title, perfil), to: s.path, icon: s.icon })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [telas.join(), perfil])

  const resultados = useMemo(() => {
    const termos = norm(q).split(/\s+/).filter(Boolean)
    if (!termos.length) {
      const recentes = lerRecentes().filter((x) => itens.some((i) => i.to === x.to && i.titulo === x.titulo)).map((x) => ({ ...itens.find((i) => i.to === x.to && i.titulo === x.titulo)!, grupo: 'Recentes' }))
      return [...recentes, ...itens.filter((i) => i.grupo === 'Telas')]
    }
    return itens
      .map((i) => {
        const titulo = norm(i.titulo), texto = norm(`${i.titulo} ${i.sub ?? ''} ${i.grupo}`)
        if (!termos.every((t) => texto.includes(t))) return null
        const score = termos.reduce((n, t) => n + (titulo.startsWith(t) ? 3 : titulo.includes(t) ? 2 : 1), 0)
        return { i, score }
      })
      .filter((x): x is { i: Item; score: number } => !!x)
      .sort((a, b) => b.score - a.score)
      .slice(0, 30)
      .map((x) => x.i)
  }, [q, itens])

  useEffect(() => setSel(0), [q])

  const ir = (i?: Item) => {
    if (!i) return
    if (i.grupo !== 'Telas') {
      const novo = [{ ...i, grupo: '' }, ...lerRecentes().filter((x) => !(x.to === i.to && x.titulo === i.titulo))].slice(0, 5)
      try { localStorage.setItem(storageKey(RECENTES), JSON.stringify(novo.map(({ titulo, to }) => ({ titulo, to })))) } catch { /* sem armazenamento */ }
    }
    setAberta(false)
    setQ('')
    navigate(i.to)
  }

  const grupos = [...new Set(resultados.map((r) => r.grupo))]

  return (
    <>
      <Tooltip>
        <TooltipTrigger render={<button
          type="button"
          aria-label="Busca rápida"
          onClick={() => setAberta(true)}
          className={cn('flex h-9 w-full items-center gap-2 rounded-xl border bg-transparent px-3 text-sm text-muted-foreground transition-colors hover:border-foreground/20', compacto && 'size-8 justify-center rounded-lg p-0')}
        />}>
          <Search className="size-4 shrink-0" />
          {!compacto && <><span className="flex-1 text-left">Buscar…</span><kbd className="rounded-md border bg-muted px-1.5 font-sans text-[0.7rem] font-medium">⌘K</kbd></>}
        </TooltipTrigger>
        <TooltipContent side="right" hidden={!compacto}>Busca rápida</TooltipContent>
      </Tooltip>

      <Dialog open={aberta} onOpenChange={setAberta}>
        <DialogContent className="top-[15%] max-w-xl translate-y-0 gap-0 overflow-hidden p-0 sm:max-w-xl" showCloseButton={false}>
          <DialogTitle className="sr-only">Busca rápida</DialogTitle>
          <div className="flex items-center gap-2 border-b px-4">
            <Search className="size-4 text-muted-foreground" />
            <input
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowDown') (e.preventDefault(), setSel((s) => Math.min(s + 1, resultados.length - 1)))
                if (e.key === 'ArrowUp') (e.preventDefault(), setSel((s) => Math.max(s - 1, 0)))
                if (e.key === 'Enter') ir(resultados[sel])
              }}
              placeholder="Busque telas pelo nome…"
              className="h-14 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
            />
            <kbd className="rounded-md border bg-muted px-1.5 text-[0.7rem] text-muted-foreground">Esc</kbd>
          </div>
          <div className="max-h-[55vh] overflow-y-auto p-2">
            {resultados.length === 0 && <p className="px-3 py-8 text-center text-sm text-muted-foreground">Nada encontrado para “{q}”.</p>}
            {grupos.map((g) => (
              <div key={g} className="mb-1">
                <div className="flex items-center gap-1.5 px-3 pt-2 pb-1 text-xs font-semibold text-muted-foreground">
                  {g === 'Recentes' && <Clock className="size-3.5" />}
                  {g}
                </div>
                <div className="grid grid-cols-3 gap-1.5 px-1 pb-1">
                  {resultados.filter((r) => r.grupo === g).map((r) => {
                    const idx = resultados.indexOf(r)
                    return (
                      <button
                        key={r.to}
                        type="button"
                        onMouseMove={() => setSel(idx)}
                        onClick={() => ir(r)}
                        className={cn('flex items-center gap-2 rounded-xl border bg-card px-2.5 py-2 text-left text-sm font-medium', idx === sel && 'border-transparent bg-accent')}
                      >
                        <r.icon className={cn('size-4 shrink-0 text-muted-foreground', idx === sel && 'text-primary')} />
                        <span className="truncate">{r.titulo}</span>
                        {idx === sel && <CornerDownLeft className="ml-auto size-4 shrink-0 text-muted-foreground" />}
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-4 border-t px-4 py-2 text-xs text-muted-foreground">
            <span>↑↓ navegar</span><span>↵ abrir</span><span>Esc fechar</span>
            <span className="ml-auto flex items-center gap-1"><GraduationCap className="size-3.5" /> Busca rápida</span>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
