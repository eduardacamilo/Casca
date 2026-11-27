import { useEffect, useRef, useState } from 'react'
import { Popover } from '@base-ui/react/popover'
import { Boxes, ChevronRight, ExternalLink, Search, X } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { componentDocs } from '@/lib/design-component-docs'
import type { ScreenComponent, ScreenInventory } from '@/lib/screen-component-inventory'

type Props = {
  inventory: ScreenInventory | null
  loading: boolean
  error: boolean
  onRetry: () => void
  onOpenDesignSystem: (anchor: string) => void
  onClose: () => void
  selected: string | null
  onSelect: (item: ScreenComponent) => void
}

const groups = [
  { kind: 'project', title: 'Componentes do projeto' },
  { kind: 'library', title: 'Biblioteca visual' },
] as const

function ComponentCard({ item, selected, open, onOpenChange, onOpenDesignSystem }: { item: ScreenComponent; selected: boolean; open: boolean; onOpenChange: (open: boolean) => void; onOpenDesignSystem: (anchor: string) => void }) {
  const doc = componentDocs[item.id]
  return <div data-component-key={`${item.kind}:${item.id}`}>
    <Popover.Root open={open} onOpenChange={onOpenChange}>
      <Popover.Trigger render={<button type="button" className={`flex w-full items-center gap-2 rounded-lg border bg-card px-3 py-2.5 text-left text-sm transition-colors hover:bg-muted ${selected ? 'border-orange-500 ring-1 ring-orange-500/40' : ''}`} />}>
        <span className="min-w-0 flex-1 truncate font-semibold">{item.name}</span>
        <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner side="right" align="start" sideOffset={8} className="z-50">
          <Popover.Popup className="dark max-h-[min(32rem,calc(100vh-2rem))] w-[min(25rem,calc(100vw-2rem))] overflow-y-auto rounded-xl border bg-popover p-4 text-popover-foreground shadow-xl outline-none">
            <div className="flex items-start justify-between gap-3 border-b pb-3">
              <div><h3 className="text-sm font-semibold">{item.name}</h3><p className="mt-1 break-all font-mono text-[11px] text-muted-foreground">{item.source}</p></div>
              <Button size="icon-xs" variant="ghost" aria-label="Fechar detalhes do componente" tooltip="Fechar detalhes do componente" onClick={() => onOpenChange(false)}><X /></Button>
            </div>
            <div className="space-y-3 pt-3 text-xs leading-relaxed">
              {doc?.summary && <p>{doc.summary}</p>}
              {doc?.api && <p><strong>API principal:</strong> {doc.api}</p>}
              {doc?.example && <div><p className="mb-1 font-semibold">Exemplo de uso</p><pre className="overflow-x-auto rounded-md bg-muted p-2 font-mono text-[11px] leading-relaxed"><code>{doc.example}</code></pre></div>}
              <p className="break-all text-muted-foreground"><strong className="text-foreground">Encontrado em:</strong> {item.usedIn.join(', ')}</p>
              {item.anchor && <Button size="xs" variant="outline" onClick={() => onOpenDesignSystem(item.anchor!)}><ExternalLink /> Ver na biblioteca visual</Button>}
            </div>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  </div>
}

export function ScreenComponentsPanel({ inventory, loading, error, onRetry, onOpenDesignSystem, onClose, selected, onSelect }: Props) {
  const [query, setQuery] = useState('')
  const [openKey, setOpenKey] = useState<string | null>(null)
  const list = useRef<HTMLDivElement>(null)
  const normalized = query.trim().toLocaleLowerCase('pt-BR')
  const filtered = inventory?.components.filter((item) => `${item.name} ${item.id} ${item.source} ${componentDocs[item.id]?.summary ?? ''}`.toLocaleLowerCase('pt-BR').includes(normalized)) ?? []
  useEffect(() => {
    if (!selected) { setOpenKey(null); return }
    setOpenKey(selected)
    const el = [...(list.current?.querySelectorAll<HTMLElement>('[data-component-key]') ?? [])].find((item) => item.dataset.componentKey === selected)
    el?.scrollIntoView({ block: 'nearest' })
  }, [selected, inventory])

  return <div className="flex min-h-0 flex-1 flex-col">
    <div className="shrink-0 space-y-3 border-b p-4">
      <div className="flex items-center gap-2">
        <div className="flex min-w-0 items-center gap-2 text-sm font-semibold"><Boxes className="size-4 shrink-0" /><h2 className="truncate">Componentes</h2></div>
        <Button size="icon-sm" variant="ghost" className="ml-auto" aria-label="Fechar componentes" tooltip="Fechar componentes" title="Fechar" onClick={onClose}><X /></Button>
      </div>
      <button type="button" className="flex items-center gap-1.5 pl-10 text-xs text-primary hover:underline" onClick={() => onOpenDesignSystem('biblioteca')}><ExternalLink className="size-3.5" /> Abrir biblioteca geral</button>
      {inventory && <div className="relative"><Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" /><Input aria-label="Filtrar componentes" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`Filtrar ${inventory.components.length} componentes`} className="h-8 pl-8 text-xs" /></div>}
    </div>
    <div ref={list} className="min-h-0 flex-1 space-y-5 overflow-y-auto p-4">
      {loading && <div className="space-y-5" aria-busy="true" aria-label="Carregando componentes">
        {[0, 1].map((group) => <section key={group} className="space-y-3">
          <Skeleton className="h-3 w-36" />
          {Array.from({ length: group ? 3 : 4 }, (_, row) => <div key={row} className="flex h-10 items-center gap-3 rounded-lg border p-3">
            <Skeleton className="h-4 flex-1" />
            <Skeleton className="size-4 rounded-full" />
          </div>)}
        </section>)}
      </div>}
      {error && <div className="space-y-2"><p className="text-sm text-muted-foreground">Não foi possível consultar esta tela.</p><Button size="sm" variant="outline" onClick={onRetry}>Tentar novamente</Button></div>}
      {inventory && <>
        <p className="text-xs text-muted-foreground">Arquivo da tela: <code className="break-all">{inventory.screenSource}</code></p>
        {groups.map(({ kind, title: groupTitle }) => {
          const items = filtered.filter((item) => item.kind === kind)
          if (!items.length) return null
          return <section key={kind} className="space-y-2" aria-label={groupTitle}>
            <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{groupTitle} ({items.length})</h3>
            {items.map((item) => {
              const key = `${item.kind}:${item.id}`
              return <ComponentCard key={key} item={item} selected={selected === key} open={openKey === key} onOpenChange={(open) => { setOpenKey(open ? key : null); if (open) onSelect(item) }} onOpenDesignSystem={onOpenDesignSystem} />
            })}
          </section>
        })}
        {!filtered.length && <p className="text-sm text-muted-foreground">Nenhum componente encontrado para “{query}”.</p>}
      </>}
    </div>
  </div>
}
