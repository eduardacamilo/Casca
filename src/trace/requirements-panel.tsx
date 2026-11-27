import { useMemo, useState } from 'react'
import { FileText, MessageSquareText, Pencil, Search } from '@/components/icons'
import { getAuthor, setAuthor } from '@/annotations/store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { cn } from '@/lib/utils'
import { useRequirementComments } from './requirement-comments'
import { parseRequirements } from './requirements'

export function RequirementsPanel({ source }: { source: string }) {
  const requirements = useMemo(() => parseRequirements(source), [source])
  const [query, setQuery] = useState('')
  const [section, setSection] = useState('all')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [author, updateAuthor] = useState(getAuthor)
  const [draft, setDraft] = useState('')
  const [editing, setEditing] = useState<string | null>(null)
  const [editDraft, setEditDraft] = useState('')
  const { comments, add, update, error } = useRequirementComments()
  const sections = [...new Set(requirements.map((item) => item.section))]
  const filtered = requirements.filter((item) =>
    (section === 'all' || item.section === section) &&
    (!query || `${item.title} ${item.description} ${item.section}`.toLocaleLowerCase('pt-BR').includes(query.toLocaleLowerCase('pt-BR'))),
  )
  const selected = requirements.find((item) => item.id === selectedId) ?? null
  const selectedComments = comments.filter((item) => item.requirementId === selected?.id)
  const submit = () => {
    if (!selected || !author.trim() || !draft.trim()) return
    if (add(selected.id, author.trim(), draft.trim())) {
      setAuthor(author.trim())
      setDraft('')
    }
  }

  return <div className="flex min-h-0 flex-1 flex-col">
    <div className="shrink-0 space-y-2 border-b p-3">
      <div className="flex items-center gap-2"><FileText className="size-4" /><h3 className="text-sm font-semibold">Documentação de requisitos</h3></div>
      <p className="text-[11px] text-muted-foreground">{requirements.length} requisitos extraídos das regras atuais do projeto. Itens com hipóteses estão marcados para validação.</p>
      <div className="relative"><Search className="absolute top-2.5 left-2.5 size-3.5 text-muted-foreground" /><Input className="h-8 pl-8 text-xs" placeholder="Buscar requisito…" value={query} onChange={(event) => setQuery(event.target.value)} /></div>
      <select className="h-8 w-full rounded-md border bg-background px-2 text-xs" aria-label="Filtrar por assunto" value={section} onChange={(event) => setSection(event.target.value)}>
        <option value="all">Todos os assuntos</option>
        {sections.map((item) => <option key={item} value={item}>{item}</option>)}
      </select>
      <p className="text-[10px] text-muted-foreground">{filtered.length} exibidos · Fonte: docs/fluxo.md</p>
    </div>
    <ScrollArea className="min-h-0 flex-1">
      <div className="space-y-2 p-3">
        {filtered.map((item) => {
          const number = requirements.indexOf(item) + 1
          const count = comments.filter((comment) => comment.requirementId === item.id).length
          return <div key={item.id}><button onClick={() => setSelectedId(selected?.id === item.id ? null : item.id)} aria-expanded={selected?.id === item.id} className={cn('w-full rounded-lg border p-2.5 text-left hover:bg-muted/50', selected?.id === item.id && 'border-primary bg-muted/50')}>
            <span className="flex items-start gap-2"><span className="shrink-0 text-[10px] font-semibold text-muted-foreground">REQ-{String(number).padStart(3, '0')}</span><span className="min-w-0 flex-1 text-xs font-medium">{item.title}</span></span>
            <span className="mt-1.5 flex items-center gap-2 pl-12 text-[10px] text-muted-foreground"><span className="min-w-0 flex-1 truncate">{item.section}</span>{item.needsValidation && <span className="shrink-0 text-amber-600">A validar</span>}<MessageSquareText className="size-3" />{count}</span>
          </button>
          {selected?.id === item.id && <div className="mt-2 space-y-3 rounded-xl border bg-card p-3">
            <p className="text-xs leading-relaxed">{selected.description}</p>
            {selected.needsValidation && <p className="rounded-md bg-amber-500/10 px-2 py-1.5 text-[11px] text-amber-700">Esta regra contém um ponto a validar.</p>}
            <p className="text-[10px] text-muted-foreground">Fonte: docs/fluxo.md, linha {selected.line}</p>
            <div className="border-t pt-3">
              <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold"><MessageSquareText className="size-3.5" /> Comentários ({selectedComments.length})</p>
              <p className="mb-2 text-[10px] text-muted-foreground">Os comentários ficam salvos neste navegador.</p>
              <div className="space-y-2">{selectedComments.map((comment) => <div key={comment.id} className="rounded-md bg-muted/60 p-2"><div className="flex items-start gap-1"><p className="min-w-0 flex-1 text-[10px] font-medium">{comment.author} <span className="font-normal text-muted-foreground">· {new Date(comment.createdAt).toLocaleString('pt-BR')}{comment.editedAt ? ' · editado' : ''}</span></p><Button type="button" size="icon-xs" variant="ghost" aria-label={`Editar comentário de ${comment.author}`} tooltip={`Editar comentário de ${comment.author}`} onClick={() => { setEditing(comment.id); setEditDraft(comment.text) }}><Pencil /></Button></div>{editing === comment.id ? <div className="mt-2 space-y-2"><textarea aria-label="Editar comentário" value={editDraft} onChange={(event) => setEditDraft(event.target.value)} className="min-h-20 w-full rounded-md border bg-background p-2 text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring" /><div className="flex justify-end gap-1"><Button type="button" size="xs" variant="ghost" onClick={() => setEditing(null)}>Cancelar</Button><Button type="button" size="xs" disabled={!editDraft.trim()} onClick={() => { if (update(comment.id, editDraft)) setEditing(null) }}>Salvar</Button></div></div> : <p className="mt-1 whitespace-pre-wrap text-xs">{comment.text}</p>}</div>)}</div>
              <Input className="mt-3 h-8 text-xs" aria-label="Seu nome" placeholder="Seu nome" value={author} onChange={(event) => updateAuthor(event.target.value)} />
              <textarea className="mt-2 min-h-20 w-full rounded-md border bg-background p-2 text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring" aria-label="Novo comentário" placeholder="Escreva um comentário sobre este requisito…" value={draft} onChange={(event) => setDraft(event.target.value)} />
              {error && <p role="alert" className="text-[11px] text-red-600">{error}</p>}
              <Button size="sm" className="mt-2" disabled={!author.trim() || !draft.trim()} onClick={submit}>Comentar</Button>
            </div>
          </div>}
          </div>
        })}
        {!filtered.length && <p className="py-6 text-center text-xs text-muted-foreground">Nenhum requisito encontrado.</p>}
      </div>
    </ScrollArea>
  </div>
}
