import { useState, type FormEvent } from 'react'
import { MessageSquareText, Pencil } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { getAuthor, setAuthor } from '@/annotations/store'
import { useScreenComments } from './screen-comments'

export function ScreenCommentComposer({ screen, compact = false }: { screen: string; compact?: boolean }) {
  const { add } = useScreenComments(screen)
  const [author, updateAuthor] = useState(getAuthor)
  const [draft, setDraft] = useState('')
  const [error, setError] = useState(false)
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!author.trim() || !draft.trim()) return
    if (add(author.trim(), draft.trim())) {
      setAuthor(author.trim())
      setDraft('')
      setError(false)
    } else setError(true)
  }
  return <form onSubmit={submit} className={compact ? 'flex min-w-0 flex-wrap items-center gap-2' : 'space-y-2'}>
    <div className={compact ? 'w-28 shrink-0' : undefined}><Input className="h-8 text-xs" aria-label="Seu nome" placeholder="Seu nome" value={author} onChange={(event) => updateAuthor(event.target.value)} /></div>
    {compact
      ? <div className="min-w-44 flex-1"><Input className="h-8 text-xs" aria-label="Novo comentário" placeholder="Comentar esta tela…" value={draft} onChange={(event) => setDraft(event.target.value)} /></div>
      : <textarea aria-label="Novo comentário" placeholder="Escreva um comentário sobre esta tela…" value={draft} onChange={(event) => setDraft(event.target.value)} className="min-h-24 w-full resize-y rounded-md border bg-background p-2 text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring" />}
    <Button type="submit" size="sm" className={compact ? 'h-8' : 'w-full'} disabled={!author.trim() || !draft.trim()}>Comentar</Button>
    {error && <p role="alert" className="w-full text-xs text-destructive">Não foi possível salvar o comentário neste navegador.</p>}
    {!compact && <p className="text-center text-[10px] text-muted-foreground">Comentários salvos neste navegador e associados a esta tela.</p>}
  </form>
}

export function ScreenCommentsPanel({ screen, showComposer = true }: { screen: string; showComposer?: boolean }) {
  const { comments, update } = useScreenComments(screen)
  const [editing, setEditing] = useState<string | null>(null)
  const [draft, setDraft] = useState('')
  const [error, setError] = useState(false)
  return <aside className="flex w-[320px] shrink-0 flex-col border-l bg-background text-foreground">
    <div className="flex items-center gap-2 border-b px-3 py-3"><MessageSquareText className="size-4" /><h3 className="text-sm font-semibold">Comentários da tela</h3><span className="ml-auto text-xs text-muted-foreground">{comments.length}</span></div>
    <div className="min-h-0 flex-1 space-y-2 overflow-y-auto p-3">
      {comments.map((comment) => <article key={comment.id} className="rounded-lg border bg-card p-2.5">
        <div className="flex items-start gap-1"><p className="min-w-0 flex-1 text-xs font-medium">{comment.author} <span className="font-normal text-muted-foreground">· {new Date(comment.createdAt).toLocaleString('pt-BR')}{comment.editedAt ? ' · editado' : ''}</span></p><Button type="button" size="icon-xs" variant="ghost" aria-label={`Editar comentário de ${comment.author}`} tooltip={`Editar comentário de ${comment.author}`} onClick={() => { setEditing(comment.id); setDraft(comment.text); setError(false) }}><Pencil /></Button></div>
        {editing === comment.id ? <div className="mt-2 space-y-2"><textarea aria-label="Editar comentário" value={draft} onChange={(event) => setDraft(event.target.value)} className="min-h-20 w-full resize-y rounded-md border bg-background p-2 text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring" />{error && <p role="alert" className="text-xs text-destructive">Não foi possível salvar a edição neste navegador.</p>}<div className="flex justify-end gap-1"><Button type="button" size="xs" variant="ghost" onClick={() => setEditing(null)}>Cancelar</Button><Button type="button" size="xs" disabled={!draft.trim()} onClick={() => { if (update(comment.id, draft)) { setEditing(null); setError(false) } else setError(true) }}>Salvar</Button></div></div> : <p className="mt-1 whitespace-pre-wrap text-xs leading-relaxed">{comment.text}</p>}
      </article>)}
      {!comments.length && <p className="py-5 text-center text-xs text-muted-foreground">Ainda não há comentários nesta tela.</p>}
    </div>
    {showComposer && <div className="border-t p-3"><ScreenCommentComposer screen={screen} /></div>}
  </aside>
}
