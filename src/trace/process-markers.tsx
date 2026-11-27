import { useState } from 'react'
import { Bug, CircleCheck, Clock, DollarSign, FileText, Flag, Lightbulb, Plus, Star, Tag, TriangleAlert, Users, X, type LucideIcon } from '@/components/icons'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from '@/components/ui/popover'
import { useCollection } from '@/lib/db'

type Marker = { id: string; name: string; color: string; icon?: string }

// Ícones para categorizar marcadores (prioridade, risco, prazo, pessoas, custo, documento, ideia, defeito…).
export const markerIcons: Record<string, { label: string; Icon: LucideIcon }> = {
  star: { label: 'Destaque', Icon: Star },
  flag: { label: 'Prioridade', Icon: Flag },
  alert: { label: 'Risco', Icon: TriangleAlert },
  check: { label: 'Concluído', Icon: CircleCheck },
  clock: { label: 'Prazo', Icon: Clock },
  users: { label: 'Pessoas', Icon: Users },
  money: { label: 'Custo', Icon: DollarSign },
  doc: { label: 'Documento', Icon: FileText },
  idea: { label: 'Ideia', Icon: Lightbulb },
  bug: { label: 'Defeito', Icon: Bug },
}

// Ícone do marcador na cor dele; sem ícone, a bolinha de cor.
export function MarkerIcon({ marker, className = 'size-3' }: { marker: Pick<Marker, 'color' | 'icon'>; className?: string }) {
  const Icon = marker.icon ? markerIcons[marker.icon]?.Icon : undefined
  return Icon ? <Icon className={`${className} shrink-0`} style={{ color: marker.color }} aria-hidden="true" /> : <span className="size-2 shrink-0 rounded-full" style={{ backgroundColor: marker.color }} />
}
type Assignment = { id: string; markerIds: string[] }
const emptyMarkers: Marker[] = []
const emptyAssignments: Assignment[] = []
const normalize = (name: string) => name.trim().toLocaleLowerCase('pt-BR')

export function useProcessMarkers() {
  const markers = useCollection('process-markers-v1', emptyMarkers)
  const assignments = useCollection('process-marker-assignments-v1', emptyAssignments)
  return new Map(assignments.all.map((assignment) => [assignment.id, markers.all.filter((marker) => assignment.markerIds.includes(marker.id))]))
}

export function ProcessMarkers({ processId }: { processId: string }) {
  const markers = useCollection('process-markers-v1', emptyMarkers)
  const assignments = useCollection('process-marker-assignments-v1', emptyAssignments)
  const selected = assignments.get(processId)?.markerIds ?? []
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [color, setColor] = useState('#6366f1')
  const [icon, setIcon] = useState<string | undefined>()
  const setSelected = (markerIds: string[]) => {
    if (assignments.get(processId)) assignments.update(processId, { markerIds })
    else assignments.add({ id: processId, markerIds })
  }
  const toggle = (id: string) => setSelected(selected.includes(id) ? selected.filter((item) => item !== id) : [...selected, id])
  const duplicate = markers.all.find((marker) => normalize(marker.name) === normalize(name))
  const create = () => {
    if (!name.trim()) return
    const marker = duplicate ?? markers.add({ name: name.trim(), color, icon })
    if (!selected.includes(marker.id)) setSelected([...selected, marker.id])
    setName('')
    setIcon(undefined)
  }

  return <section className="my-3 space-y-2 border-y py-3" aria-label="Marcadores da etapa">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h5 className="flex items-center gap-1.5 text-xs font-semibold"><Tag className="size-3.5" />Marcadores</h5>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger render={<Button type="button" size="icon-xs" variant="outline" aria-label="Adicionar marcador" tooltip="Adicionar marcador" title="Adicionar marcador"><Plus /></Button>} />
        <PopoverContent align="end" className="w-72 max-w-[calc(100vw-2rem)] max-h-[min(28rem,var(--available-height))] overflow-y-auto space-y-3 p-3">
          <PopoverTitle className="text-xs">Adicionar marcadores</PopoverTitle>
      {markers.all.length > 0 && <div className="max-h-48 space-y-2 overflow-y-auto">
        {markers.all.map((marker) => <label key={marker.id} className="flex cursor-pointer items-center gap-2 text-xs">
          <Checkbox checked={selected.includes(marker.id)} onCheckedChange={() => toggle(marker.id)} />
          <MarkerIcon marker={marker} />
          <span className="min-w-0 break-words">{marker.name}</span>
        </label>)}
      </div>}
      <form className="space-y-2 border-t pt-2" onSubmit={(event) => { event.preventDefault(); create() }}>
        <p className="text-xs font-semibold">Novo marcador</p>
        <label className="block space-y-1 text-xs"><span>Nome</span><Input value={name} onChange={(event) => setName(event.target.value)} placeholder="Ex.: Revisar com a equipe" maxLength={80} className="h-8 text-xs" /></label>
        <label className="flex items-center gap-2 text-xs"><span>Cor</span><Input type="color" value={color} onChange={(event) => setColor(event.target.value)} className="h-8 w-12 cursor-pointer p-1" /></label>
        <div className="space-y-1 text-xs"><span>Ícone</span>
          <div className="flex flex-wrap gap-1" role="radiogroup" aria-label="Ícone do marcador">
            <Button type="button" size="icon-sm" variant="ghost" role="radio" aria-checked={!icon} aria-label="Sem ícone" tooltip="Sem ícone" onClick={() => setIcon(undefined)} className={`flex size-7 items-center justify-center rounded-md border ${!icon ? 'border-ds-ink' : 'border-transparent hover:bg-muted'}`}><span className="size-2 rounded-full" style={{ backgroundColor: color }} /></Button>
            {Object.entries(markerIcons).map(([key, { label, Icon }]) => <Button key={key} type="button" size="icon-sm" variant="ghost" role="radio" aria-checked={icon === key} tooltip={label} aria-label={label} onClick={() => setIcon(key)} className={`flex size-7 items-center justify-center rounded-md border ${icon === key ? 'border-ds-ink' : 'border-transparent hover:bg-muted'}`}><Icon className="size-3.5" style={{ color }} /></Button>)}
          </div>
        </div>
        <Button type="submit" size="xs" variant="outline" disabled={!name.trim()}>{duplicate ? 'Adicionar marcador existente' : 'Salvar'}</Button>
      </form>
        </PopoverContent>
      </Popover>
    </div>
    <div className="flex flex-wrap gap-1.5">
      {markers.all.filter((marker) => selected.includes(marker.id)).map((marker) => <Badge key={marker.id} variant="outline" className="max-w-full gap-1.5">
        <MarkerIcon marker={marker} />
        <span className="break-words whitespace-normal">{marker.name}</span>
        <Button type="button" size="icon-xs" variant="ghost" className="size-5 shrink-0" aria-label={`Remover marcador ${marker.name} desta etapa`} tooltip={`Remover marcador ${marker.name} desta etapa`} onClick={() => toggle(marker.id)}><X className="size-3" /></Button>
      </Badge>)}
      {!selected.length && <p className="text-xs text-muted-foreground">Nenhum marcador adicionado.</p>}
    </div>


  </section>
}
