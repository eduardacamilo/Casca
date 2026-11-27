import { useConfirmar } from '@/components/wf'
import { useEffect, useId, useState } from 'react'
import { MessageSquarePlus, Pencil, Trash2, X } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { ScrollArea } from '@/components/ui/scroll-area'
import { cn } from '@/lib/utils'
import { Input } from '@/components/ui/input'
import { canDelete, canEdit, canManage, getAuthor, setAuthor } from './store'
import { kinds, type Pin, type PinKind, type PinScope } from './types'

function PinForm({
  initial,
  defaultScope = 'tela',
  allowScopeChange = false,
  onSave,
  onCancel,
  saving = false,
  error,
  author,
  onAuthorChange,
}: {
  initial?: { kind: PinKind; text: string; scope?: PinScope; context?: string }
  defaultScope?: PinScope
  allowScopeChange?: boolean
  onSave: (kind: PinKind, text: string, author?: string, scope?: PinScope, context?: string) => void
  onCancel: () => void
  saving?: boolean
  error?: string
  author: string
  onAuthorChange: (name: string) => void
}) {
  const [kind, setKind] = useState<PinKind>(initial?.kind ?? 'requisito')
  const [text, setText] = useState(initial?.text ?? '')
  const [scope, setScope] = useState<PinScope>(initial?.scope ?? defaultScope)
  const [context, setContext] = useState(initial?.context ?? '')
  const authorId = useId()
  return (
    <form
      className="space-y-2 rounded-md border p-2"
      onSubmit={(e) => {
        e.preventDefault()
        if (!text.trim() || (!initial && !author.trim())) return
        if (!initial) {
          setAuthor(author.trim())
          onAuthorChange(author.trim())
        }
        onSave(kind, text.trim(), author.trim(), scope, context.trim() || undefined)
      }}
    >
      <div className="flex gap-1">
        {(Object.keys(kinds) as PinKind[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setKind(k)}
            className={cn(
              'flex items-center gap-1.5 rounded px-2 py-1 text-xs text-muted-foreground hover:bg-muted',
              kind === k && 'bg-muted text-foreground',
            )}
          >
            <span className={cn('size-2 rounded-full', kinds[k].color)} />
            {kinds[k].label}
          </button>
        ))}
      </div>
      {!initial && (
        <div className="space-y-2">
          {allowScopeChange && <div className="flex gap-1">
            {(['tela', 'modal'] as PinScope[]).map((item) => (
              <button key={item} type="button" onClick={() => setScope(item)} className={cn('rounded px-2 py-1 text-xs text-muted-foreground hover:bg-muted', scope === item && 'bg-muted text-foreground')}>
                {item === 'tela' ? 'Tela' : 'Modal'}
              </button>
            ))}
          </div>}
          {scope === 'modal' && <Input placeholder="Nome da modal (opcional)" value={context} onChange={(e) => setContext(e.target.value)} />}
          <div className="space-y-1">
            <label htmlFor={authorId} className="text-xs font-medium">Seu nome</label>
            <Input id={authorId} placeholder="Como quer aparecer nas anotações?" autoComplete="name" autoFocus={!author.trim()} required value={author} onChange={(e) => onAuthorChange(e.target.value)} />
          </div>
        </div>
      )}
      <Textarea
        autoFocus={!!initial || !!author.trim()}
        rows={4}
        placeholder="Descreva o requisito, regra ou observação…"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) e.currentTarget.form?.requestSubmit()
          if (e.key === 'Escape') onCancel()
        }}
      />
      {error && <p role="alert" className="text-xs text-destructive">{error}</p>}
      <div className="flex justify-end gap-1">
        <Button type="button" size="sm" variant="ghost" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" size="sm" disabled={!text.trim() || (!initial && !author.trim()) || saving} motivo="Informe seu nome e escreva a anotação">
          {saving ? 'Salvando…' : 'Salvar'}
        </Button>
      </div>
    </form>
  )
}

export function AnnotationPanel({
  screen,
  pins,
  orphans,
  drafting,
  active,
  onSelect,
  onCreate,
  onCancelDraft,
  onUpdate,
  onDelete,
  onClose,
}: {
  screen: string
  pins: (Pin & { n: number })[]
  orphans: string[]
  drafting: boolean
  active: string | null
  onSelect: (id: string | null) => void
  onCreate: (kind: PinKind, text: string, author?: string, scope?: PinScope, context?: string) => void
  onCancelDraft: () => void
  onUpdate?: (id: string, kind: PinKind, text: string) => Promise<Pin>
  onDelete?: (id: string) => void
  onClose: () => void
}) {
  const [editing, setEditing] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [editError, setEditError] = useState('')
  const [manualDraft, setManualDraft] = useState(false)
  const [author, setAuthorState] = useState(getAuthor)
  const [changingAuthor, setChangingAuthor] = useState(false)
  const [authorDraft, setAuthorDraft] = useState('')
  useEffect(() => setEditing(null), [screen])
  const { confirmar, dialogo } = useConfirmar()

  return (
    <aside className="fixed inset-y-0 right-0 z-40 flex w-72 flex-col border-l border-dashed border-white/20 bg-card shadow-2xl">
      <div className="flex items-center justify-between border-b px-4 py-2">
        <div className="min-w-0">
          <p className="text-sm font-semibold">Anotações</p>
        </div>
        <Button size="icon-sm" variant="ghost" aria-label="Fechar" tooltip="Fechar" onClick={onClose}>
          <X />
        </Button>
      </div>
      {changingAuthor ? (
        <form className="space-y-2 border-b px-3 py-2" onSubmit={(event) => {
          event.preventDefault()
          const name = authorDraft.trim()
          if (!name) return
          setAuthor(name)
          setAuthorState(name)
          setChangingAuthor(false)
        }}>
          <label htmlFor="annotation-author-change" className="text-xs font-medium">Seu nome nas próximas anotações</label>
          <Input id="annotation-author-change" autoFocus autoComplete="name" required value={authorDraft} onChange={(event) => setAuthorDraft(event.target.value)} />
          <div className="flex justify-end gap-1"><Button type="button" size="sm" variant="ghost" onClick={() => setChangingAuthor(false)}>Cancelar</Button><Button type="submit" size="sm" disabled={!authorDraft.trim()}>Salvar</Button></div>
        </form>
      ) : author.trim() ? (
        <div className="flex items-center justify-between gap-2 border-b px-3 py-2 text-xs">
          <span className="min-w-0 truncate text-muted-foreground">Anotando como <strong className="text-foreground">{author.trim()}</strong></span>
          <Button type="button" size="sm" variant="ghost" onClick={() => { setAuthorDraft(author); setChangingAuthor(true) }}><Pencil /> Alterar</Button>
        </div>
      ) : null}
      <ScrollArea className="min-h-0 flex-1">
        <div className="space-y-2 p-3">
          {(drafting || manualDraft) && <PinForm author={author} onAuthorChange={setAuthorState} defaultScope={drafting ? 'elemento' : 'tela'} allowScopeChange={manualDraft} onSave={(kind, text, author, scope, context) => { onCreate(kind, text, author, scope, context); setManualDraft(false) }} onCancel={() => { setAuthorState(getAuthor()); setManualDraft(false); onCancelDraft() }} />}
          {canEdit && !drafting && !manualDraft && <Button type="button" size="sm" variant="outline" className="w-full" onClick={() => setManualDraft(true)}><MessageSquarePlus />Anotar tela ou modal</Button>}
          {pins.length === 0 && !drafting && !manualDraft && (
            <p className="px-1 py-6 text-center text-xs text-muted-foreground">
              {canEdit ? 'Nenhuma anotação nesta tela. Você pode comentar a tela, uma modal ou marcar um ponto no protótipo.' : 'Nenhuma anotação nesta tela.'}
            </p>
          )}
          {pins.map((p) =>
            editing === p.id ? (
              <PinForm
                key={p.id}
                initial={p}
                author={author}
                onAuthorChange={setAuthorState}
                saving={saving}
                error={editError}
                onSave={async (k, t) => {
                  if (!onUpdate || saving) return
                  setSaving(true)
                  setEditError('')
                  try {
                    await onUpdate(p.id, k, t)
                    setEditing(null)
                  } catch (error) {
                    setEditError(error instanceof Error ? error.message : 'Não foi possível salvar a edição.')
                  } finally {
                    setSaving(false)
                  }
                }}
                onCancel={() => setEditing(null)}
              />
            ) : (
              <div
                key={p.id}
                onClick={() => onSelect(active === p.id ? null : p.id)}
                className={cn(
                  'group cursor-pointer rounded-md border p-2 text-sm hover:bg-muted/50',
                  active === p.id && 'border-foreground/40 bg-muted/50',
                )}
              >
                <div className="mb-1 flex items-center gap-2">
                  <span
                    className={cn(
                      'flex size-5 items-center justify-center rounded-full rounded-bl-none text-[10px] font-semibold text-white',
                      orphans.includes(p.id) ? 'bg-red-600' : kinds[p.kind].color,
                    )}
                  >
                    {p.n}
                  </span>
                  <span className="text-xs text-muted-foreground">{kinds[p.kind].label}</span>
                  {p.scope && p.scope !== 'elemento' && <span className="text-[10px] text-muted-foreground">· {p.scope === 'modal' ? `Modal${p.context ? `: ${p.context}` : ''}` : 'Tela'}</span>}
                  {orphans.includes(p.id) && <span className="text-[10px] text-red-500">solto</span>}
                  {(canManage || canDelete) && (
                    <div className="ml-auto hidden gap-0.5 group-hover:flex">
                      {canManage && (<Button
                        size="icon-xs"
                        variant="ghost"
                        aria-label="Editar" tooltip="Editar"
                        onClick={(e) => {
                          e.stopPropagation()
                          setEditError('')
                          setEditing(p.id)
                        }}
                      >
                        <Pencil />
                      </Button>)}
                      <Button
                        size="icon-xs"
                        variant="destructive-ghost"
                        aria-label="Excluir" tooltip="Excluir"
                        onClick={(e) => {
                          e.stopPropagation()
                          confirmar({ titulo: 'Excluir esta anotação?', onConfirmar: () => onDelete?.(p.id) })
                        }}
                      >
                        <Trash2 />
                      </Button>
                    </div>
                  )}
                </div>
                <p className="text-xs whitespace-pre-wrap">{p.text}</p>
                {p.editedAt && <p className="mt-1 text-[10px] text-muted-foreground">Editado em {new Date(p.editedAt).toLocaleString('pt-BR')}</p>}
                <p className="mt-1 text-[11px] text-muted-foreground">— {p.author?.trim() || 'Jhonatas'}</p>
              </div>
            ),
          )}
        </div>
      </ScrollArea>
      {dialogo}
    </aside>
  )
}
