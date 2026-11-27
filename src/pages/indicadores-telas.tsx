import { useEffect, useMemo, useState } from 'react'
import { ChevronDown, Tag } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from '@/components/ui/popover'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { SectionCard } from '@/components/wf'
import { useCollection } from '@/lib/db'
import { nos } from '@/lib/processo'
import { loadScreenOverview, type ScreenOverview } from '@/lib/screen-overview'
import { matchPath } from 'react-router-dom'

type ScreenMarker = { id: string; name: string; color: string; icon?: string }
type ScreenMarkerAssignment = { id: string; markerIds: string[] }
const emptyMarkers: ScreenMarker[] = []
const emptyAssignments: ScreenMarkerAssignment[] = []
const percentageFormatter = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 })

function Metric({ title, value }: { title: string; value: number }) {
  return <article className="min-w-56 flex-1 rounded-xl border bg-card p-4">
    <p className="text-sm text-muted-foreground">{title}</p><p className="mt-0.5 text-2xl font-semibold tabular-nums">{value}</p>
  </article>
}

export default function IndicadoresTelas() {
  const [overview, setOverview] = useState<ScreenOverview | null>(null)
  const [error, setError] = useState(false)
  const [selectedMarkerIds, setSelectedMarkerIds] = useState<string[]>([])
  const markers = useCollection<ScreenMarker>('process-markers-v1', emptyMarkers).all
  const assignments = useCollection<ScreenMarkerAssignment>('process-marker-assignments-v1', emptyAssignments).all
  const markerIdsByProcess = useMemo(() => new Map(assignments.map((assignment) => [assignment.id, assignment.markerIds])), [assignments])

  useEffect(() => {
    let current = true
    loadScreenOverview().then((result) => { if (current) setOverview(result) }).catch(() => { if (current) setError(true) })
    return () => { current = false }
  }, [])

  const markersByScreen = useMemo(() => {
    const definitions = new Map(markers.map((marker) => [marker.id, marker]))
    const idsByScreen = new Map<string, Set<string>>()

    for (const node of nos) {
      if (!node.tela) continue
      const path = node.tela.split(/[?#]/, 1)[0]
      const screen = overview?.rows.find((row) => row.path === path)
        ?? overview?.rows.find((row) => matchPath({ path: row.path, end: true }, path))
      if (!screen) continue
      const markerIds = markerIdsByProcess.get(node.id) ?? []
      if (!markerIds.length) continue
      const ids = idsByScreen.get(screen.path) ?? new Set<string>()
      markerIds.forEach((id) => { if (definitions.has(id)) ids.add(id) })
      if (ids.size) idsByScreen.set(screen.path, ids)
    }

    for (const screen of overview?.rows ?? []) {
      if (!screen.hidden) continue
      const parent = overview?.rows
        .filter((row) => !row.hidden && screen.path.startsWith(`${row.path}/`))
        .sort((a, b) => b.path.length - a.path.length)[0]
      if (!parent) continue
      const inheritedIds = idsByScreen.get(parent.path)
      if (!inheritedIds?.size) continue
      const ids = idsByScreen.get(screen.path) ?? new Set<string>()
      inheritedIds.forEach((id) => ids.add(id))
      idsByScreen.set(screen.path, ids)
    }

    return new Map([...idsByScreen].map(([path, ids]) => [path, [...ids].flatMap((id) => {
      const marker = definitions.get(id)
      return marker ? [marker] : []
    })]))
  }, [markerIdsByProcess, markers, overview])

  const markerGroups = useMemo(() => markers
    .filter((marker) => !selectedMarkerIds.length || selectedMarkerIds.includes(marker.id))
    .map((marker) => {
      const markedScreens = (overview?.rows ?? []).filter((row) => markersByScreen.get(row.path)?.some((assigned) => assigned.id === marker.id))
      const markedModals = new Set(markedScreens.flatMap((screen) => screen.modalIds))
      return { marker, count: markedScreens.length + markedModals.size }
    }), [markers, markersByScreen, overview, selectedMarkerIds])
  const processMarkerGroups = useMemo(() => markers
    .filter((marker) => !selectedMarkerIds.length || selectedMarkerIds.includes(marker.id))
    .map((marker) => ({
      marker,
      count: nos.filter((node) => markerIdsByProcess.get(node.id)?.includes(marker.id)).length,
    })), [markerIdsByProcess, markers, selectedMarkerIds])

  const toggleMarker = (id: string) => setSelectedMarkerIds((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  const selectedMarkerNames = markers.filter((marker) => selectedMarkerIds.includes(marker.id)).map((marker) => marker.name)
  return <div className="mx-auto w-full max-w-7xl space-y-6 p-4 md:p-6">
    <header className="space-y-1"><h1 className="text-2xl font-semibold tracking-tight">Telas</h1><p className="text-sm text-muted-foreground">Visão geral das telas registradas, das permissões por perfil e dos modais usados em cada fluxo.</p></header>
    {error ? <p role="alert" className="rounded-lg border p-4 text-sm text-destructive">Não foi possível montar o inventário de telas. Tente recarregar a página.</p> : !overview ? <p role="status" className="text-sm text-muted-foreground">Carregando inventário…</p> : <Tabs defaultValue="telas">
      <TabsList>
        <TabsTrigger value="telas">Telas</TabsTrigger>
        <TabsTrigger value="perfis">Telas por perfil</TabsTrigger>
      </TabsList>
      <TabsContent value="telas" className="space-y-4 pt-4">
        <section className="flex gap-3 overflow-x-auto pb-1" aria-label="Totais de telas e modais">
          <Metric title="Total de interfaces" value={overview.total} />
          <Metric title="Telas principais" value={overview.mainScreens} />
          <Metric title="Telas internas" value={overview.internalScreens} />
          <Metric title="Modais e painéis" value={overview.modals} />
        </section>

        <SectionCard title="Telas e modais por marcador" actions={markers.length > 0 && <Popover>
              <PopoverTrigger render={<Button type="button" variant="outline" className="w-full justify-between sm:w-56"><span className="flex min-w-0 items-center gap-2"><Tag className="size-4 shrink-0" /><span className="truncate">{selectedMarkerNames.length === 0 ? 'Todos os marcadores' : selectedMarkerNames.length === 1 ? selectedMarkerNames[0] : `${selectedMarkerNames.length} marcadores`}</span></span><ChevronDown className="size-4 shrink-0" /></Button>} />
              <PopoverContent align="end" className="max-h-[min(28rem,var(--available-height))] space-y-3 overflow-y-auto p-3">
                <PopoverTitle className="text-sm">Filtrar por marcadores</PopoverTitle>
                <div className="max-h-52 space-y-2 overflow-y-auto">{markers.map((marker) => <label key={marker.id} className="flex cursor-pointer items-center gap-2 text-sm">
                  <Checkbox checked={selectedMarkerIds.includes(marker.id)} onCheckedChange={() => toggleMarker(marker.id)} />
                  <span className="size-2 shrink-0 rounded-full" style={{ backgroundColor: marker.color }} />
                  <span className="min-w-0 break-words">{marker.name}</span>
                </label>)}</div>
                {selectedMarkerIds.length > 0 && <Button type="button" size="xs" variant="ghost" onClick={() => setSelectedMarkerIds([])}>Limpar filtro</Button>}
              </PopoverContent>
            </Popover>}>
          {markers.length === 0 ? <p className="text-sm text-muted-foreground">Crie marcadores nas caixas do mapa do processo para ver os totais aqui.</p> :
            <div className="flex gap-3 overflow-x-auto pb-1">
              {markerGroups.map(({ marker, count }) => <article key={marker.id} className="flex min-w-56 flex-1 items-center justify-between gap-4 rounded-xl bg-ds-superficie p-4">
                <h3 className="flex min-w-0 items-center gap-2 text-sm font-semibold"><span className="size-3 shrink-0 rounded-full" style={{ backgroundColor: marker.color }} />{marker.name}</h3>
                <div className="shrink-0 text-right"><p className="text-2xl font-semibold tabular-nums">{count}</p><p className="text-xs text-muted-foreground">{percentageFormatter.format(overview.total ? count / overview.total * 100 : 0)}% das interfaces</p></div>
              </article>)}
            </div>}
        </SectionCard>

        <SectionCard title="Caixas do processo por marcador">
          <p className="mb-4 text-sm text-muted-foreground">{nos.length} caixas em Validar regras do sistema · mesmo filtro de marcadores acima.</p>
          {markers.length === 0 ? <p className="text-sm text-muted-foreground">Crie marcadores nas caixas do processo para ver os totais aqui.</p> :
            <div className="flex gap-3 overflow-x-auto pb-1">
              {processMarkerGroups.map(({ marker, count }) => <article key={marker.id} className="flex min-w-56 flex-1 items-center justify-between gap-4 rounded-xl bg-ds-superficie p-4">
                <h3 className="flex min-w-0 items-center gap-2 text-sm font-semibold"><span className="size-3 shrink-0 rounded-full" style={{ backgroundColor: marker.color }} />{marker.name}</h3>
                <div className="shrink-0 text-right"><p className="text-2xl font-semibold tabular-nums">{count}</p><p className="text-xs text-muted-foreground">{percentageFormatter.format(nos.length ? count / nos.length * 100 : 0)}% das caixas</p></div>
              </article>)}
            </div>}
        </SectionCard>
      </TabsContent>
      <TabsContent value="perfis" className="space-y-3 pt-4">
        <p className="text-sm text-muted-foreground">Total de telas e modais disponíveis para cada perfil.</p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {overview.profiles.map((row) => <article key={row.profile} className="rounded-xl border bg-card p-4">
            <div className="flex items-center justify-between gap-4">
              <h3 className="min-w-0 text-sm font-semibold">{row.profile}</h3>
              <div className="shrink-0 text-right"><p className="text-2xl font-semibold tabular-nums">{row.total}</p><p className="text-xs text-muted-foreground">interfaces</p></div>
            </div>
          </article>)}
        </div>
      </TabsContent>
    </Tabs>}
  </div>
}
