import { useEffect, useMemo, useRef, useState } from 'react'
import { matchPath, useLocation } from 'react-router-dom'
import { Network, RefreshCw } from '@/components/icons'
import { analisar } from '@/trace/analyze'
import { carregarFontes, type Fontes } from '@/trace/sources'
import { norm, outro, vizinhos, type Edge, type Model, type Node } from '@/trace/model'
import { screens } from '@/screens'

type Anchor = { id: string; label: string; kind: Node['kind']; primaryId: string; nodeIds: string[]; rects: DOMRect[] }
type ConnectionRole = 'source' | 'consumer' | 'related'
type Connection = { id: string; label: string; edge: Edge; role: ConnectionRole }
type GraphNode = { id: string; label: string; primaryId: string; nodeIds: string[]; x: number; y: number }
type GraphLink = { from: string; to: string; role: ConnectionRole; status: Edge['status'] }
type Graph = { nodes: Record<string, GraphNode>; links: Record<string, GraphLink>; trail: string[] }
type GraphStroke = { key: string; d: string; role: ConnectionRole; status: Edge['status'] }
type PointTone = 'node' | 'selected' | ConnectionRole
const pointWidth = 160
const pointHeight = 72
const graphColumnGap = 170
const graphRowGap = 78
const screenColumnGap = 184
const proposalCoursesId = 'malha:entidade:cursos-da-proposta'
const proposalTeamId = 'malha:entidade:equipe-da-proposta'
const courseTeamId = 'malha:entidade:equipe-do-curso'
const nestedInformationIds = new Set([proposalCoursesId, proposalTeamId, courseTeamId])
const emptyGraph = (): Graph => ({ nodes: {}, links: {}, trail: [] })
const patterns = screens.map((screen) => screen.path).sort((a, b) => Number(a.includes(':')) - Number(b.includes(':')))
const screenOf = (path: string) => patterns.find((pattern) => matchPath(pattern, path)) ?? path

function connectionRole(edge: Edge, ownIds: string[]): ConnectionRole {
  if (edge.rel === 'origem de' || edge.rel === 'produz') {
    if (ownIds.includes(edge.to)) return 'source'
    if (ownIds.includes(edge.from)) return 'consumer'
  }
  if (edge.rel === 'usa') {
    if (ownIds.includes(edge.to)) return 'consumer'
    if (ownIds.includes(edge.from)) return 'source'
  }
  if (edge.rel === 'contém' && nestedInformationIds.has(edge.to)) {
    if (ownIds.includes(edge.from)) return 'consumer'
    if (ownIds.includes(edge.to)) return 'source'
  }
  return 'related'
}

function elbowPath(from: GraphNode, to: GraphNode) {
  const direction = Math.sign(to.x - from.x) || 1
  const x1 = from.x + direction * 14, x2 = to.x - direction * 16
  const middle = (x1 + x2) / 2
  const vertical = Math.sign(to.y - from.y)
  const radius = Math.min(8, Math.abs(x2 - x1) / 4, Math.abs(to.y - from.y) / 4)
  if (!vertical || radius < 1) return `M ${x1} ${from.y} L ${x2} ${to.y}`
  return `M ${x1} ${from.y} H ${middle - direction * radius} Q ${middle} ${from.y} ${middle} ${from.y + vertical * radius} V ${to.y - vertical * radius} Q ${middle} ${to.y} ${middle + direction * radius} ${to.y} H ${x2}`
}

function graphStrokes(graph: Graph): GraphStroke[] {
  const links = Object.entries(graph.links).flatMap(([key, link]) => {
    const from = graph.nodes[link.from], to = graph.nodes[link.to]
    return from && to ? [{ key, link, from, to, direction: Math.sign(to.x - from.x) }] : []
  })
  const strokes: GraphStroke[] = []
  const drawn = new Set<string>()
  for (const end of ['to', 'from'] as const) {
    const groups = new Map<string, typeof links>()
    for (const item of links) {
      if (drawn.has(item.key) || !item.direction) continue
      const id = item.link[end]
      const groupKey = `${id}|${item.link.role}|${item.direction}`
      groups.set(groupKey, [...(groups.get(groupKey) ?? []), item])
    }
    for (const group of groups.values()) {
      if (group.length < 2) continue
      const direction = group[0].direction
      const near = end === 'to' ? group[0].to : group[0].from
      const farYs = group.map((item) => end === 'to' ? item.from.y : item.to.y)
      if (Math.max(...farYs) - Math.min(...farYs) < 20) continue
      const gaps = group.map((item) => Math.abs(item.to.x - item.from.x) - 30)
      if (Math.min(...gaps) < 70) continue
      const busDistance = Math.min(110, Math.min(...gaps) * 0.45)
      const busX = end === 'to' ? near.x - direction * (16 + busDistance) : near.x + direction * (14 + busDistance)
      const status = group.find((item) => item.link.status !== 'confirmado')?.link.status ?? 'confirmado'
      if (end === 'to') {
        strokes.push({ key: `bus:${group[0].key}`, d: `M ${busX} ${near.y} H ${near.x - direction * 16}`, role: group[0].link.role, status })
        for (const item of group) {
          const x = item.from.x + direction * 14
          const vertical = Math.sign(near.y - item.from.y)
          const radius = Math.min(8, Math.abs(busX - x) / 2, Math.abs(near.y - item.from.y) / 2)
          const d = !vertical || radius < 1
            ? `M ${x} ${item.from.y} H ${busX} V ${near.y}`
            : `M ${x} ${item.from.y} H ${busX - direction * radius} Q ${busX} ${item.from.y} ${busX} ${item.from.y + vertical * radius} V ${near.y}`
          strokes.push({ key: item.key, d, role: item.link.role, status: item.link.status })
          drawn.add(item.key)
        }
      } else {
        strokes.push({ key: `bus:${group[0].key}`, d: `M ${near.x + direction * 14} ${near.y} H ${busX}`, role: group[0].link.role, status })
        for (const item of group) {
          const x = item.to.x - direction * 16
          const vertical = Math.sign(item.to.y - near.y)
          const radius = Math.min(8, Math.abs(x - busX) / 2, Math.abs(item.to.y - near.y) / 2)
          const d = !vertical || radius < 1
            ? `M ${busX} ${near.y} V ${item.to.y} H ${x}`
            : `M ${busX} ${near.y} V ${item.to.y - vertical * radius} Q ${busX} ${item.to.y} ${busX + direction * radius} ${item.to.y} H ${x}`
          strokes.push({ key: item.key, d, role: item.link.role, status: item.link.status })
          drawn.add(item.key)
        }
      }
    }
  }
  for (const item of links) if (!drawn.has(item.key)) strokes.push({ key: item.key, d: elbowPath(item.from, item.to), role: item.link.role, status: item.link.status })
  return strokes
}

function connectionsFor(model: Model, anchors: Anchor[], current: Pick<Anchor, 'id' | 'nodeIds'>): Connection[] {
  const own = new Set(current.nodeIds)
  const connections = new Map<string, Connection>()
  for (const id of own) for (const edge of vizinhos(model, id)) {
    if (edge.rel !== 'usa' && edge.rel !== 'origem de' && !(edge.rel === 'contém' && nestedInformationIds.has(edge.to))) continue
    const other = outro(edge, id)
    if (own.has(other)) continue
    const node = model.nodes.get(other)
    if (!node || (node.kind !== 'dado' && node.kind !== 'entidade' && node.kind !== 'origem')) continue
    const anchor = anchors.find((item) => item.nodeIds.includes(other) || item.id === other)
    const targetId = anchor?.id ?? other
    if (targetId !== current.id && !connections.has(targetId)) connections.set(targetId, {
      id: targetId, label: anchor?.label ?? node.label, edge, role: connectionRole(edge, current.nodeIds),
    })
  }
  const ordered = [...connections.values()]
  return [
    ...ordered.filter((item) => item.role === 'source'),
    ...ordered.filter((item) => item.role === 'consumer'),
    ...ordered.filter((item) => item.role === 'related'),
  ]
}

function MeshPoint({ label, tone = 'node' }: { label: string; tone?: PointTone }) {
  const dot = {
    node: 'border-orange-400 bg-white',
    selected: 'border-white bg-orange-600',
    source: 'border-amber-200 bg-amber-500',
    consumer: 'border-sky-200 bg-sky-500',
    related: 'border-slate-200 bg-slate-500',
  }[tone]
  return <>
    <span className="absolute inset-x-0 bottom-8 line-clamp-2 text-center text-sm font-semibold leading-tight text-white drop-shadow-md">{label}</span>
    <span aria-hidden="true" className={`absolute bottom-0 left-1/2 size-6 -translate-x-1/2 rounded-full border-[3px] shadow-[0_0_0_4px_rgba(0,0,0,0.3)] transition-transform group-hover:scale-125 ${dot}`} />
  </>
}

function pageFiles(sources: Fontes) {
  const registry = sources.arquivos['src/screens.ts'] ?? ''
  const files = new Map<string, string>()
  for (const match of registry.matchAll(/import\s+(\w+)\s+from\s+['"]@\/pages\/([^'"]+)['"]/g)) files.set(match[1], `src/pages/${match[2]}.tsx`)
  for (const match of registry.matchAll(/import\s*\{([^}]+)\}\s*from\s*['"]@\/pages\/([^'"]+)['"]/g)) for (const part of match[1].split(',')) {
    const [name, alias] = part.trim().split(/\s+as\s+/)
    files.set(alias ?? name, `src/pages/${match[2]}.tsx`)
  }
  return files
}

// DataTable headers are runtime DOM anchors, but the trace parser only reads JSX controls.
// Add their code evidence to the independent knowledge model without changing prototype data.
function enrichColumns(model: Model, sources: Fontes) {
  const fileByComponent = pageFiles(sources)
  for (const screen of screens) {
    const file = fileByComponent.get(screen.component.name)
    const source = file && sources.arquivos[file]
    if (!file || !source) continue
    const screenNode = [...model.nodes.values()].find((node) => node.kind === 'tela' && node.rota === screen.path)
    const rowType = source.match(/\bColumn<([A-Za-z][\w]*)>/)?.[1]
    const entity = rowType && [...model.nodes.values()].find((node) => node.kind === 'entidade' && node.label === rowType)
    const ids = new Set(model.telaElementos.get(screen.path) ?? [])
    for (const match of source.matchAll(/\bheader:\s*['"`]([^'"`]{2,80})['"`]/g)) {
      const label = match[1].trim()
      if (!label || label.includes('${')) continue
      const line = source.slice(0, match.index).split('\n').length
      const id = `malha:coluna:${screen.data?.[0] ?? screen.path}:${norm(label).replace(/[^a-z0-9]+/g, '-')}`
      const evid = { fonte: 'código' as const, ref: `${file}:${line}`, trecho: match[0], arquivo: file, linha: line }
      const found = model.nodes.get(id)
      if (found) {
        if (!found.telas?.includes(screen.path)) found.telas = [...(found.telas ?? []), screen.path]
        if (!found.evid.some((item) => item.ref === evid.ref)) found.evid.push(evid)
      } else model.nodes.set(id, { id, label, kind: 'dado', sub: 'Coluna', descricao: `Informação exibida na coluna “${label}”.`, telas: [screen.path], evid: [evid] })
      ids.add(id)
      const addEdge = (from: string, to: string, rel: Edge['rel'], status: Edge['status']) => {
        const edgeId = `${from}|${rel}|${to}`
        if (model.edges.some((edge) => edge.id === edgeId)) return
        const edge: Edge = { id: edgeId, from, to, rel, status, evid: [evid] }
        model.edges.push(edge)
        model.out.set(from, [...(model.out.get(from) ?? []), edge])
        model.in.set(to, [...(model.in.get(to) ?? []), edge])
      }
      if (screenNode) addEdge(screenNode.id, id, 'contém', 'inferido')
      if (entity) addEdge(entity.id, id, 'contém', 'inferido')
    }
    model.telaElementos.set(screen.path, [...ids])
  }
}

function visible(el: HTMLElement, requireHorizontal = true) {
  const rect = el.getBoundingClientRect()
  const style = getComputedStyle(el)
  return rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < innerHeight && (!requireHorizontal || (rect.right > 0 && rect.left < innerWidth)) && style.visibility !== 'hidden' && style.display !== 'none'
}

function findRects(label: string, kind: Node['kind']) {
  const dialog = [...document.querySelectorAll<HTMLElement>('[role="dialog"]')].find((el) => visible(el))
  const root = dialog ?? document.querySelector('main')
  if (!root) return []
  const selector = kind === 'tela' ? 'h1,h2' : 'th,label,button,[role="button"],[data-inspect-column],[aria-label],h1,h2,h3'
  const wanted = norm(label).replace(/\s*\*$/, '')
  const matches = [...root.querySelectorAll<HTMLElement>(selector)].filter((el) => {
    if (!visible(el, false) || el.closest('[data-malha-layer]')) return false
    const text = norm(el.getAttribute('data-inspect-column') || el.getAttribute('aria-label') || el.textContent || '').replace(/\s*\*$/, '')
    return text === wanted
  })
  const rects: DOMRect[] = []
  for (const el of matches) {
    const rect = el.getBoundingClientRect()
    if (!rects.some((item) => Math.abs(item.left - rect.left) < 3 && Math.abs(item.top - rect.top) < 3)) rects.push(rect)
  }
  return rects.slice(0, 20)
}

function candidates(model: Model, route: string): Anchor[] {
  const screen = screens.find((item) => item.path === route)
  const firstData = screen?.data?.[0] ?? route
  const groups = new Map<string, Anchor>()
  const add = (node: Node, ids: string[], key: string) => {
    if (/^(?:Campo linha \d+|Ação sem rótulo)$/i.test(node.label) || node.label.length < 2) return
    // Reuse the same conceptual node for a datum found in screens backed by the same collection.
    const family = node.kind === 'dado' ? screens.filter((item) => item.data?.includes(firstData)).map((item) => item.path) : []
    const equivalents = family.flatMap((path) => (model.telaElementos.get(path) ?? []).flatMap((id) => {
      const field = model.nodes.get(id)
      if (!field || norm(field.label) !== norm(node.label)) return []
      const represented = model.out.get(id)?.find((edge) => edge.rel === 'representa' && model.nodes.get(edge.to)?.kind === 'dado')
      return represented ? [id, represented.to] : [id]
    }))
    const mergedIds = [...new Set([...ids, ...equivalents])]
    const current = groups.get(key)
    if (current) current.nodeIds = [...new Set([...current.nodeIds, ...mergedIds])]
    else groups.set(key, { id: key, label: node.label, kind: node.kind, primaryId: node.id, nodeIds: mergedIds, rects: [] })
  }
  const screenNode = [...model.nodes.values()].find((node) => node.kind === 'tela' && node.rota === route)
  for (const id of model.telaElementos.get(route) ?? []) {
    const node = model.nodes.get(id)
    if (!node || !['dado', 'entidade'].includes(node.kind)) continue
    const represented = model.out.get(id)?.find((edge) => edge.rel === 'representa' && model.nodes.get(edge.to)?.kind === 'entidade')
    const sameNamedEntity = model.in.get(id)?.find((edge) => edge.rel === 'contém' && model.nodes.get(edge.from)?.kind === 'entidade' && norm(model.nodes.get(edge.from)!.label) === norm(node.label))
    const concept = represented ? model.nodes.get(represented.to)! : sameNamedEntity ? model.nodes.get(sameNamedEntity.from)! : node
    const key = concept.kind === 'entidade' ? concept.id : `${concept.kind}:${firstData}:${norm(concept.label)}`
    add(concept, [id, concept.id], key)
  }
  for (const edge of model.edges) {
    if (edge.rel !== 'usa' || !screenNode || edge.from !== screenNode.id) continue
    const node = model.nodes.get(edge.to)
    if (node?.kind === 'entidade') add(node, [node.id], node.id)
  }
  return [...groups.values()].map((group) => ({ ...group, rects: findRects(group.label, group.kind) })).filter((group) => group.rects.length).slice(0, 28)
}

/** Experimental, read-only layer. It never writes to the prototype's collections. */
export function KnowledgeLayer() {
  const { pathname } = useLocation()
  const route = screenOf(pathname)
  const [active, setActive] = useState(false)
  const [model, setModel] = useState<Model | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [revision, setRevision] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [connectionPage, setConnectionPage] = useState(0)
  const [graph, setGraph] = useState<Graph>(emptyGraph)
  const [positions, setPositions] = useState<Record<string, { x: number; y: number }>>({})
  const graphScroll = useRef<HTMLDivElement>(null)
  const drag = useRef<{ id: string; x: number; y: number; baseX: number; baseY: number; moved: boolean } | null>(null)
  const suppressClick = useRef(false)

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin === location.origin && event.source === parent && event.data?.src === 'protoshell-malha-shell') setActive(Boolean(event.data.active))
    }
    addEventListener('message', onMessage)
    return () => removeEventListener('message', onMessage)
  }, [])

  async function update(force = false) {
    setSaving(true)
    setError('')
    try {
      const sources = await carregarFontes(force)
      const next = analisar(sources)
      enrichColumns(next, sources)
      setModel(next)
      setGraph(emptyGraph)
      setSelected(null)
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Não foi possível atualizar a Malha.')
    } finally { setSaving(false) }
  }

  useEffect(() => { if (active && !model && !saving && !error) void update() }, [active, model, saving, error])
  useEffect(() => { if (!active) { setSelected(null); setGraph(emptyGraph); setConnectionPage(0) } }, [active])
  useEffect(() => { setSelected(null); setGraph(emptyGraph); setPositions({}); setConnectionPage(0) }, [route])
  useEffect(() => {
    if (!active) return
    let timer = 0
    const redraw = () => { clearTimeout(timer); timer = window.setTimeout(() => setRevision((value) => value + 1), 120) }
    const observer = new MutationObserver((mutations) => {
      if (mutations.some((mutation) => !(mutation.target as Element).closest?.('[data-malha-layer]'))) redraw()
    })
    observer.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class', 'style', 'hidden', 'aria-hidden'] })
    addEventListener('scroll', redraw, true)
    addEventListener('resize', redraw)
    return () => { clearTimeout(timer); observer.disconnect(); removeEventListener('scroll', redraw, true); removeEventListener('resize', redraw) }
  }, [active])

  // The revision is driven by visible DOM changes; no nodes are placed for hidden controls.
  const anchors = useMemo(() => model && active ? candidates(model, route) : [], [model, active, route, revision])
  const focused = selected ? graph.nodes[selected] : null
  const current: Anchor | null = focused ? { ...focused, kind: model?.nodes.get(focused.primaryId)?.kind ?? 'dado', rects: [] } : null
  const connections = model && current ? connectionsFor(model, anchors, current) : []
  const pageSize = 12
  const pageCount = Math.ceil(connections.length / pageSize)
  const page = Math.min(connectionPage, Math.max(0, pageCount - 1))
  const graphWidth = innerWidth
  const graphNodes = Object.values(graph.nodes)
  const canvasWidth = Math.max(graphWidth, ...graphNodes.map((node) => node.x + 100))
  const canvasHeight = Math.max(innerHeight, ...graphNodes.map((node) => node.y + 130))

  function expandNode(id: string, pageIndex: number, focus = false) {
    if (!model) return
    setGraph((previous) => {
      const earlier = previous.trail.indexOf(id)
      const trail = focus ? earlier >= 0 ? previous.trail.slice(0, earlier + 1) : [...previous.trail, id] : previous.trail
      const path = new Set(trail)
      if (focus) {
        // Preserve sources already shown for the selected path, but drop sibling consumers.
        let size = -1
        while (size !== path.size) {
          size = path.size
          for (const link of Object.values(previous.links)) if (link.role !== 'related' && path.has(link.to)) path.add(link.from)
        }
      }
      const nodes = focus ? Object.fromEntries(Object.entries(previous.nodes).filter(([nodeId]) => path.has(nodeId))) : { ...previous.nodes }
      const links = focus ? Object.fromEntries(Object.entries(previous.links).filter(([, link]) => path.has(link.from) && path.has(link.to))) : { ...previous.links }
      if (!Object.keys(nodes).length) {
        // Start with only the chosen screen node; unrelated screen nodes return after clearing the selection.
        const anchor = anchors.find((item) => item.id === id)
        if (!anchor) return previous
        nodes[id] = { id, label: anchor.label, primaryId: anchor.primaryId, nodeIds: anchor.nodeIds, x: Math.round(graphWidth / 2), y: Math.round(innerHeight / 2) }
      }
      let center = nodes[id]
      if (!center) return previous
      const neighbors = connectionsFor(model, anchors, center).slice(pageIndex * pageSize, (pageIndex + 1) * pageSize)
      if (center.x < 240 && neighbors.some((item) => item.role === 'source' && !nodes[item.id])) {
        const shift = 240 - center.x
        for (const [nodeId, node] of Object.entries(nodes)) nodes[nodeId] = { ...node, x: node.x + shift }
        center = nodes[id]
      }
      const totals = { source: 0, consumer: 0, related: 0 }
      for (const item of neighbors) totals[item.role]++
      const indices = { source: 0, consumer: 0, related: 0 }
      for (const item of neighbors) {
        const index = indices[item.role]++
        if (!nodes[item.id]) {
          const anchor = anchors.find((entry) => entry.id === item.id)
          const target = model.nodes.get(item.id)
          const x = item.role === 'source' ? Math.max(80, center.x - graphColumnGap) : item.role === 'consumer' ? center.x + graphColumnGap : center.x + 100
          const preferredY = center.y + (index - (totals[item.role] - 1) / 2) * graphRowGap + (item.role === 'related' ? 120 : 0)
          let y = Math.max(80, Math.round(preferredY))
          for (let step = 1; step < 100 && Object.values(nodes).some((node) => Math.abs(node.x - x) < pointWidth + 4 && Math.abs(node.y - y) < graphRowGap); step++) {
            y = Math.max(80, Math.round(preferredY + (step % 2 ? 1 : -1) * Math.ceil(step / 2) * graphRowGap))
          }
          nodes[item.id] = { id: item.id, label: item.label, primaryId: anchor?.primaryId ?? target?.id ?? item.id, nodeIds: anchor?.nodeIds ?? [item.id], x, y }
        }
        const from = item.role === 'source' ? item.id : id
        const to = item.role === 'source' ? id : item.id
        const key = `${from}|${to}`
        if (!links[key]) links[key] = { from, to, role: item.role, status: item.edge.status }
      }
      return { nodes, links, trail }
    })
  }

  function selectNode(id: string) { setSelected(id); setConnectionPage(0); expandNode(id, 0, true) }
  function clearSelection() { setSelected(null); setGraph(emptyGraph); setConnectionPage(0) }

  useEffect(() => {
    if (!selected || !graph.nodes[selected]) return
    const node = graph.nodes[selected]
    graphScroll.current?.scrollTo({ left: Math.max(0, node.x - graphWidth / 2), top: Math.max(0, node.y - innerHeight / 2), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }, [selected, graph.nodes, graphWidth])

  if (!active) return null
  return <div data-malha-layer className="pointer-events-none fixed inset-0 z-[90] font-sans text-slate-900">
    <style>{`@keyframes malha-flow { to { stroke-dashoffset: -22; } }
      [data-malha-layer] .malha-flow { animation: malha-flow 1.4s linear infinite; }
      @media (prefers-reduced-motion: reduce) { [data-malha-layer] .malha-flow { animation: none; } }`}</style>
    {!graphNodes.length && anchors.map((anchor, index) => {
      const columns = Math.min(3, anchors.length, Math.max(1, Math.floor((innerWidth - 32) / screenColumnGap)))
      const rows = Math.ceil(anchors.length / columns)
      const rowGap = Math.min(112, Math.max(pointHeight, (innerHeight - 120) / Math.max(1, rows - 1)))
      const position = positions[anchor.id]
      const x = position?.x ?? Math.round((innerWidth - pointWidth - (columns - 1) * screenColumnGap) / 2 + (index % columns) * screenColumnGap)
      const y = position?.y ?? Math.round(Math.max(12, (innerHeight - pointHeight - (rows - 1) * rowGap) / 2) + Math.floor(index / columns) * rowGap)
      return <button key={anchor.id} type="button" className="group pointer-events-auto fixed block h-[72px] w-40 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" style={{ left: x, top: y, touchAction: 'none' }} aria-label={anchor.label} title={`${anchor.label} · ${anchor.rects.length} ocorrência(s). Arraste para mover.`} onPointerDown={(event) => { event.currentTarget.setPointerCapture(event.pointerId); drag.current = { id: anchor.id, x: event.clientX, y: event.clientY, baseX: x, baseY: y, moved: false } }} onPointerMove={(event) => { const state = drag.current; if (!state || state.id !== anchor.id) return; const dx = event.clientX - state.x, dy = event.clientY - state.y; if (Math.abs(dx) + Math.abs(dy) > 4) state.moved = true; if (state.moved) setPositions((old) => ({ ...old, [anchor.id]: { x: Math.max(0, Math.min(innerWidth - pointWidth, state.baseX + dx)), y: Math.max(0, Math.min(innerHeight - pointHeight, state.baseY + dy)) } })) }} onPointerUp={() => { suppressClick.current = Boolean(drag.current?.moved); drag.current = null }} onClick={() => { if (suppressClick.current) { suppressClick.current = false; return } selectNode(anchor.id) }}><MeshPoint label={anchor.label} /></button>
    })}
    {graphNodes.length > 0 && <div ref={graphScroll} className="pointer-events-auto fixed inset-y-0 left-0 overflow-auto" style={{ width: graphWidth }}>
      <div className="relative" style={{ width: canvasWidth, height: canvasHeight }}>
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full">
          {graphStrokes(graph).map((stroke) => <path key={stroke.key} className={stroke.role === 'related' ? undefined : 'malha-flow'} d={stroke.d} fill="none" stroke={stroke.role === 'source' ? '#fbbf24' : stroke.role === 'consumer' ? '#38bdf8' : '#94a3b8'} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 10" opacity={stroke.status === 'confirmado' ? 1 : 0.65} />)}
        </svg>
        {graphNodes.map((node) => {
          const link = Object.values(graph.links).find((item) => item.from === node.id || item.to === node.id)
          return <button key={node.id} type="button" className="group absolute block h-[72px] w-40 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" style={{ left: node.x - pointWidth / 2, top: node.y - 60 }} aria-label={`Abrir conexões de ${node.label}`} aria-pressed={node.id === selected} title={`Abrir conexões de ${node.label}`} onClick={() => selectNode(node.id)}><MeshPoint label={node.label} tone={node.id === selected ? 'selected' : link?.role ?? 'node'} /></button>
        })}
      </div>
    </div>}
    {pageCount > 1 && current && <div className="pointer-events-auto fixed bottom-4 z-10 flex -translate-x-1/2 items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs shadow-lg" style={{ left: graphWidth / 2 }}><button type="button" disabled={page === 0} onClick={() => { setConnectionPage(page - 1); expandNode(current.id, page - 1) }} className="font-semibold text-orange-700 disabled:text-slate-400">Anterior</button><span>{page + 1} de {pageCount}</span><button type="button" disabled={page === pageCount - 1} onClick={() => { setConnectionPage(page + 1); expandNode(current.id, page + 1) }} className="font-semibold text-orange-700 disabled:text-slate-400">Próximas</button></div>}
    <div className="pointer-events-auto fixed bottom-4 left-4 flex items-center gap-2 rounded-xl border border-slate-200 bg-white/95 px-3 py-2 text-xs shadow-lg"><Network className="size-4 text-orange-600" /><span>{saving ? 'Analisando fontes…' : graphNodes.length ? `${graphNodes.length} nós na malha` : `${anchors.length} nó${anchors.length === 1 ? '' : 's'} nesta tela`}</span>{graphNodes.length > 0 && <button type="button" className="border-l border-slate-200 pl-2 font-semibold text-orange-700 hover:text-orange-900" onClick={clearSelection}>Limpar seleção</button>}{error && <span className="text-red-600">{error}</span>}</div>
    <button type="button" className="pointer-events-auto fixed bottom-4 right-4 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs shadow-lg hover:bg-slate-50" onClick={() => void update(true)} disabled={saving}><RefreshCw className={`size-4 ${saving ? 'animate-spin' : ''}`} />Atualizar Malha</button>
  </div>
}
