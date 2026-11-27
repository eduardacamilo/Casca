import { useEffect, useState } from 'react'
import { matchPath } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Eraser, FileText, Route, Target } from '@/components/icons'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { cn } from '@/lib/utils'
import { journeys } from '@/journeys'
import { screens } from '@/screens'
import { projectTraceability } from '@/traceability'
import { flowsForScreen, gapsForScreen, itemOf, itemsWithoutElement, notImplementedTopics, screensForStory, storiesForScreen, storyKeyOf, storyTargetsOnScreen, type TraceElement, type TraceGap, type TraceGapKind, type TraceGapOwner, type TraceNature, type TraceRelation, type TraceTopic } from '@/adapters/traceability'
import type { TraceTargets } from '@/annotations/types'
import type { Model } from './model'

// Lateral de Requisitos da Casca. Lê só o contrato de rastreabilidade do projeto (src/traceability.ts), em três abas:
// Referências (HUs da tela e onde estão no protótipo), Documentação (como a tela funciona) e Lacunas (o que ainda
// não está definido, desenhado ou implementado). Sem rastreabilidade para a rota, mostra as etapas de jornada.

const data = projectTraceability
const matchesPath = (pattern: string | undefined, currentPath: string) => !!pattern && !!matchPath({ path: pattern.split('?')[0], end: true }, currentPath.split('?')[0])
const statusOf = (path: string) => new URLSearchParams(path.split('?')[1] ?? '').get('status') ?? ''

const natureInfo: Record<TraceNature, { label: string; className: string }> = {
  documentado: { label: 'Documentado', className: 'border-sky-500/40 text-sky-700 dark:text-sky-300' },
  interpretacao: { label: 'Interpretação', className: 'border-amber-500/40 text-amber-700 dark:text-amber-300' },
  implementado: { label: 'Implementado', className: 'border-emerald-500/40 text-emerald-700 dark:text-emerald-300' },
  simulado: { label: 'Simulado', className: 'border-cyan-500/40 text-cyan-700 dark:text-cyan-300' },
  visual: { label: 'Só visual', className: 'border-zinc-400/60 text-muted-foreground' },
  'nao-implementado': { label: 'Não implementado', className: 'border-red-500/40 text-red-700 dark:text-red-300' },
  lacuna: { label: 'Lacuna', className: 'border-orange-500/50 text-orange-700 dark:text-orange-300' },
}

// Tipos de lacuna (registro) e grupos derivados (sem elemento, não implementado), na ordem de exibição.
type GapGroup = TraceGapKind | 'sem-elemento' | 'nao-implementado'
const gapGroupInfo: Record<GapGroup, { label: string; hint: string; className: string }> = {
  'regra-indefinida': { label: 'Regra sem definição', hint: 'A HU não define a regra.', className: 'border-orange-500/50 text-orange-700 dark:text-orange-300' },
  duvida: { label: 'Dúvida a validar', hint: 'Decisão pendente de negócio, design ou protótipo.', className: 'border-amber-500/50 text-amber-700 dark:text-amber-300' },
  divergencia: { label: 'Divergência', hint: 'Figma e HUs (ou duas HUs) não batem.', className: 'border-fuchsia-500/50 text-fuchsia-700 dark:text-fuchsia-300' },
  'sem-representacao': { label: 'Sem representação visual', hint: 'A regra existe, mas não há desenho.', className: 'border-violet-500/50 text-violet-700 dark:text-violet-300' },
  'sem-regra': { label: 'Figma sem regra', hint: 'Elemento desenhado sem regra nas HUs.', className: 'border-zinc-400/60 text-muted-foreground' },
  dependencia: { label: 'Dependência', hint: 'Depende de algo externo ainda não resolvido.', className: 'border-sky-500/50 text-sky-700 dark:text-sky-300' },
  'sem-elemento': { label: 'Requisito sem elemento', hint: 'Item da HU que vale para a tela, sem elemento no protótipo.', className: 'border-violet-500/50 text-violet-700 dark:text-violet-300' },
  'nao-implementado': { label: 'Não implementado', hint: 'Comportamento esperado que o protótipo ainda não tem.', className: 'border-red-500/40 text-red-700 dark:text-red-300' },
}
const ownerLabel: Record<TraceGapOwner, string> = { negocio: 'Negócio', design: 'Design', ia: 'Time de IA', desenvolvimento: 'Desenvolvimento', prototipo: 'Protótipo' }

function RefChip({ id }: { id: string }) {
  const item = itemOf(data, id)
  return <details className="rounded-md border bg-muted/30 px-2 py-1 text-[11px]">
    <summary className="cursor-pointer list-none font-mono text-[10px] font-semibold">{id}{!item && ' · não encontrado'}</summary>
    {item && <p className="mt-1 leading-relaxed text-muted-foreground">{item.text}</p>}
  </details>
}

function Refs({ refs }: { refs?: string[] }) {
  if (!refs?.length) return null
  return <div className="mt-1.5 grid gap-1">{refs.map((id) => <RefChip key={id} id={id} />)}</div>
}

function Topic({ topic, onGap }: { topic: TraceTopic; onGap?: (id: string) => void }) {
  const info = natureInfo[topic.nature]
  return <li className="rounded-lg border bg-card p-2.5">
    <div className="flex items-start gap-2">
      <p className="min-w-0 flex-1 text-xs leading-relaxed">{topic.text}</p>
      <Badge variant="outline" className={cn('shrink-0 text-[10px]', info.className)}>{info.label}</Badge>
    </div>
    {topic.gap && <GapLink id={topic.gap} onGap={onGap} />}
    <Refs refs={topic.refs} />
  </li>
}

// Atalho da documentação para a lacuna na aba Lacunas (mantém o relacionamento com o registro global).
function GapLink({ id, onGap }: { id: string; onGap?: (id: string) => void }) {
  const gap = data.gaps?.find((item) => item.id === id)
  return <button type="button" onClick={() => onGap?.(id)} className="mt-1 block text-left text-[10px] text-orange-700 underline-offset-2 hover:underline dark:text-orange-300">Lacuna {id}{gap ? ` · ${gap.title}` : ''}{gap?.status === 'resolvida' ? ' (resolvida)' : gap?.status === 'decidida' ? ' (decidida)' : ''}</button>
}

function Group({ title, topics, open = false, onGap }: { title: string; topics: TraceTopic[]; open?: boolean; onGap?: (id: string) => void }) {
  return <details open={open} className="rounded-xl border">
    <summary className="cursor-pointer px-3 py-2 text-xs font-semibold">{title} <span className="font-normal text-muted-foreground">· {topics.length}</span></summary>
    <ul className="grid gap-1.5 px-2 pb-2">{topics.map((topic, index) => <Topic key={index} topic={topic} onGap={onGap} />)}</ul>
  </details>
}

const RelationStatus = ({ status }: { status: TraceRelation['status'] }) => status === 'comprovada'
  ? <Badge variant="outline" className="text-[10px]">Comprovada</Badge>
  : <Badge variant="outline" className="border-amber-500/50 text-[10px] text-amber-700 dark:text-amber-300">Sugerida · validar</Badge>

function Segmented<T extends string>({ value, options, onChange, label }: { value: T; options: { id: T; label: string }[]; onChange: (value: T) => void; label: string }) {
  return <div className="flex gap-1 rounded-lg bg-muted/60 p-1" role="tablist" aria-label={label}>
    {options.map((option) => <button key={option.id} type="button" role="tab" aria-selected={value === option.id} onClick={() => onChange(option.id)} className={cn('min-w-0 flex-1 truncate rounded-md px-2 py-1.5 text-xs', value === option.id ? 'bg-background font-semibold shadow-sm' : 'text-muted-foreground')}>{option.label}</button>)}
  </div>
}

type Tab = 'referencias' | 'documentacao' | 'lacunas'
type DocView = 'funcionamento' | 'faz' | 'fluxos'

export function ScreenRequirementsPanel({ screenPath, framePath, onHighlight, onOpenState }: { model: Model; screenPath: string; framePath: string; requirementsSource: string; onHighlight?: (targets: TraceTargets | null) => void; onOpenState?: (path: string) => void }) {
  const screen = screens.find((item) => item.path === screenPath) ?? screens.find((item) => matchesPath(item.path, screenPath))
  const traced = data.screens.find((item) => matchesPath(item.path, screenPath))
  const state = statusOf(framePath)
  const [tab, setTab] = useState<Tab>('referencias')
  const [docView, setDocView] = useState<DocView>('funcionamento')
  const [gapScope, setGapScope] = useState<'tela' | 'todas'>('tela')
  const [gapFilter, setGapFilter] = useState<GapGroup | 'todas'>('todas')
  // Situação: pendentes (padrão), encerradas (resolvidas no protótipo ou decididas) ou todas.
  const [gapSituation, setGapSituation] = useState<'pendentes' | 'encerradas' | 'todas'>('pendentes')
  // Seleções valem para a tela em que foram feitas: ao trocar de tela, nada fica selecionado
  // (a mesma HU ou lacuna pode existir na outra tela, com outros elementos). Trocar de aba não as perde.
  const [selection, setSelection] = useState<{ screen: string; key: string } | null>(null)
  const [gapSelection, setGapSelection] = useState<{ screen: string; id: string } | null>(null)
  const storyKey = selection && selection.screen === traced?.id ? selection.key : null
  const gapId = gapSelection && gapSelection.screen === traced?.id ? gapSelection.id : null
  const setStoryKey = (key: string | null) => setSelection(key && traced ? { screen: traced.id, key } : null)
  const setGapId = (id: string | null) => setGapSelection(id && traced ? { screen: traced.id, id } : null)
  const [activeIndex, setActiveIndex] = useState(0)

  // Derivações baratas (dados estáticos do registro), calculadas a cada renderização.
  const stories = traced ? storiesForScreen(data, traced.id) : []
  const story = stories.find((item) => item.key === storyKey) ?? null
  const relations = traced && story ? storyTargetsOnScreen(data, traced.id, story.key) : { targets: [], screenLevel: [] }
  const flows = traced ? flowsForScreen(data, traced.id) : []
  const active = relations.targets[Math.min(activeIndex, Math.max(0, relations.targets.length - 1))]
  const screenGaps = traced ? gapsForScreen(data, traced.id) : []
  const withoutElement = traced ? itemsWithoutElement(data, traced.id) : []
  const notImplemented = traced ? notImplementedTopics(data, traced.id) : []
  const isClosed = (item: TraceGap) => item.status === 'resolvida' || item.status === 'decidida'
  const inSituation = (item: TraceGap) => gapSituation === 'todas' || (gapSituation === 'encerradas') === isClosed(item)
  // Itens derivados da tela (sem elemento, não implementado) são sempre pendentes.
  const derivedCount = withoutElement.length + notImplemented.length
  const derivedShown = gapSituation !== 'encerradas'
  const gapCount = screenGaps.filter((item) => !isClosed(item)).length + derivedCount
  const gap = data.gaps?.find((item) => item.id === gapId) ?? null
  const ownElements = (ids?: string[]) => (ids ?? []).map((id) => data.elements.find((element) => element.id === id)).filter((element): element is TraceElement => !!element && element.screen === traced?.id)

  // Destaque no protótipo: na aba Lacunas, a lacuna aberta; nas outras, a HU selecionada.
  const gapTargets = tab === 'lacunas' && gap ? ownElements(gap.elements) : []
  const highlightIds = (gapTargets.length ? gapTargets.map((element) => element.id) : relations.targets.map((target) => target.element.id)).join('|')
  const activeId = gapTargets.length ? null : active?.element.id ?? null
  useEffect(() => {
    if (!onHighlight) return
    if (!highlightIds) { onHighlight(null); return }
    onHighlight({ items: highlightIds.split('|').map((id) => ({ id, label: data.elements.find((element) => element.id === id)?.description ?? id })), active: activeId })
  }, [highlightIds, activeId, onHighlight])
  useEffect(() => () => onHighlight?.(null), [onHighlight])

  const selectStory = (key: string) => { setStoryKey(storyKey === key ? null : key); setActiveIndex(0) }
  const openState = (stateValue?: string) => onOpenState?.(`${screen?.path ?? screenPath}${stateValue ? `?status=${stateValue}` : ''}`)
  const goToGap = (id: string) => {
    const target = data.gaps?.find((item) => item.id === id)
    setTab('lacunas'); setGapScope(screenGaps.some((item) => item.id === id) ? 'tela' : 'todas'); setGapFilter('todas')
    if (target && !inSituation(target)) setGapSituation(isClosed(target) ? 'encerradas' : 'pendentes')
    setGapId(id)
  }
  const clearAll = () => { setStoryKey(null); setGapId(null) }

  if (!traced) {
    const steps = journeys.flatMap((journey) => journey.steps.filter((step) => matchesPath(step.path, screenPath)).map((step) => ({ journey, step })))
    return <div className="flex min-h-0 flex-1 flex-col">
      <div className="shrink-0 border-b p-3"><div className="flex items-center gap-2"><FileText className="size-4" /><div className="min-w-0"><h3 className="text-sm font-semibold">Requisitos</h3><p className="truncate text-[10px] text-muted-foreground">{screen?.title ?? screenPath} · {screenPath}</p></div></div></div>
      <ScrollArea className="min-h-0 flex-1"><div className="space-y-2 p-3">
        {steps.map(({ journey, step }) => <article key={`${journey.id}:${step.title}`} className="rounded-xl border bg-card p-3"><h4 className="text-xs font-semibold">{journey.title} · {step.title}</h4>{step.note && <p className="mt-1 text-xs text-muted-foreground">{step.note}</p>}</article>)}
        <div className="rounded-xl border border-dashed p-4 text-center"><p className="text-xs font-medium">Sem rastreabilidade registrada para esta tela</p><p className="mt-1 text-[10px] text-muted-foreground">O projeto ainda não descreve HUs, documentação e elementos desta rota no registro src/traceability.ts.</p></div>
      </div></ScrollArea>
    </div>
  }

  // Lacunas: registro (desta tela ou todas) + derivadas da tela, agrupadas por tipo.
  const scopeGaps = gapScope === 'tela' ? screenGaps : data.gaps ?? []
  const registryGaps = scopeGaps.filter(inSituation)
  const scopeDerived = gapScope === 'tela' ? derivedCount : 0
  const groups: { group: GapGroup; count: number }[] = ([...Object.keys(gapGroupInfo)] as GapGroup[]).map((group) => ({
    group,
    count: group === 'sem-elemento' ? (gapScope === 'tela' && derivedShown ? withoutElement.length : 0) : group === 'nao-implementado' ? (gapScope === 'tela' && derivedShown ? notImplemented.length : 0) : registryGaps.filter((item) => item.kind === group).length,
  })).filter((item) => item.count > 0)
  const shown = (group: GapGroup) => gapFilter === 'todas' || gapFilter === group

  const gapCard = (item: TraceGap) => {
    const open = item.id === gapId
    const info = gapGroupInfo[item.kind]
    const here = ownElements(item.elements)
    const stories = [...new Set((item.refs ?? []).map(storyKeyOf))].map((key) => data.stories.find((story) => story.key === key)?.id).filter(Boolean)
    return <li key={item.id} className={cn('rounded-lg border', open && 'border-orange-500/60 bg-orange-500/5')}>
      <button type="button" aria-expanded={open} onClick={() => setGapId(open ? null : item.id)} className="flex w-full items-start gap-2 p-2.5 text-left">
        <span className="shrink-0 font-mono text-[10px] font-semibold text-muted-foreground">{item.id}</span>
        <span className="min-w-0 flex-1 text-xs font-medium">{item.title}</span>
        {isClosed(item) && <Badge variant="outline" className="shrink-0 border-emerald-500/40 text-[10px] text-emerald-700 dark:text-emerald-300">{item.status === 'resolvida' ? 'Resolvida' : 'Decidida'}</Badge>}
        <Badge variant="outline" className={cn('shrink-0 text-[10px]', info.className)}>{info.label}</Badge>
      </button>
      {open && <div className="space-y-1.5 border-t px-2.5 pt-2 pb-2.5 text-[11px]">
        <p className="leading-relaxed">{item.description}</p>
        <p><span className="text-muted-foreground">{item.status === 'pendente' ? 'Por que está pendente:' : 'Motivo:'}</span> {item.reason}</p>
        {item.decision && <p><span className="text-muted-foreground">Decisão:</span> {item.decision}</p>}
        <div className="flex flex-wrap gap-1">
          {item.owner && <Badge variant="outline" className="text-[10px]">Valida: {ownerLabel[item.owner]}</Badge>}
          <Badge variant="outline" className="text-[10px]">{item.status === 'resolvida' ? 'Resolvida' : item.status === 'decidida' ? 'Decidida: mantida' : 'Pendente'}</Badge>
          {stories.map((id) => <Badge key={id} variant="outline" className="text-[10px]">{id}</Badge>)}
        </div>
        {!!item.screens?.length && <p><span className="text-muted-foreground">Telas:</span> {item.screens.map((id) => data.screens.find((s) => s.id === id)?.name ?? id).join(', ')}</p>}
        {!!item.flows?.length && <p><span className="text-muted-foreground">Fluxos:</span> {item.flows.map((id) => data.flows.find((f) => f.id === id)?.name ?? id).join(', ')}</p>}
        {here.length > 0 && <div className="space-y-1">
          <p className="text-muted-foreground">Nesta tela ({here.length}), destacado no protótipo:</p>
          {here.map((element) => <div key={element.id} className="flex items-center gap-2"><span className="min-w-0 flex-1">{element.description}</span>{element.state && element.state !== state && <Button type="button" size="xs" variant="outline" onClick={() => openState(element.state)}><Target /> Abrir estado</Button>}</div>)}
        </div>}
        <Refs refs={item.refs} />
        <p className="text-[10px] text-muted-foreground">Origem: {item.source}</p>
      </div>}
    </li>
  }

  return <div className="flex min-h-0 flex-1 flex-col">
    <div className="shrink-0 space-y-2 border-b p-3">
      <div className="flex items-center gap-2">
        <FileText className="size-4 shrink-0" />
        <div className="min-w-0 flex-1"><h3 className="truncate text-sm font-semibold">Requisitos · {traced.name}</h3><p className="truncate text-[10px] text-muted-foreground">{screenPath}{state ? `?status=${state}` : ''}</p></div>
        {(storyKey || gapId) && <Button type="button" size="icon-sm" variant="ghost" aria-label="Remover destaque" tooltip="Remover destaque" onClick={clearAll}><Eraser /></Button>}
      </div>
      <p className="line-clamp-2 text-[11px] leading-relaxed text-muted-foreground" title={traced.objective}>{traced.objective}</p>
      <Segmented<Tab> label="Abas da lateral de Requisitos" value={tab} onChange={setTab} options={[
        { id: 'referencias', label: `Referências · ${stories.length}` },
        { id: 'documentacao', label: 'Documentação' },
        { id: 'lacunas', label: `Lacunas · ${gapCount}` },
      ]} />
    </div>
    <ScrollArea className="min-h-0 flex-1"><div className="space-y-3 p-3">

      {tab === 'referencias' && <section aria-label="Referências das HUs" className="space-y-2">
        <p className="text-[11px] text-muted-foreground">Quais HUs fundamentam esta tela e onde estão no protótipo.</p>
        <div className="grid gap-1.5">
          {stories.map((item) => {
            const count = storyTargetsOnScreen(data, traced.id, item.key)
            const all = [...count.targets.flatMap((target) => target.relations), ...count.screenLevel]
            const suggested = all.filter((relation) => relation.status === 'sugerida').length
            const loose = new Set(count.screenLevel.map((relation) => relation.ref)).size
            return <button key={item.key} type="button" aria-pressed={storyKey === item.key} onClick={() => selectStory(item.key)} className={cn('rounded-lg border p-2.5 text-left hover:bg-muted/50', storyKey === item.key && 'border-violet-500 bg-violet-500/5')}>
              <span className="flex items-start gap-2"><span className="shrink-0 text-[11px] font-semibold">{item.id}</span><span className="min-w-0 flex-1 text-xs">{item.title}</span></span>
              <span className="mt-1 flex flex-wrap gap-x-2 text-[10px] text-muted-foreground">
                <span>{count.targets.length} elemento{count.targets.length === 1 ? '' : 's'}</span>
                <span>{all.length - suggested} comprovada{all.length - suggested === 1 ? '' : 's'}</span>
                {suggested > 0 && <span className="text-amber-700 dark:text-amber-300">{suggested} sugerida{suggested === 1 ? '' : 's'}</span>}
                {loose > 0 && <span>{loose} sem elemento</span>}
              </span>
            </button>
          })}
        </div>

        {story && <div className="space-y-2 rounded-xl border border-violet-500/40 p-3">
          <div className="min-w-0"><p className="text-xs font-semibold">{story.id} – {story.title}</p><p className="mt-0.5 text-[10px] text-muted-foreground">Fonte: {story.source}</p></div>
          <details className="text-[11px]"><summary className="cursor-pointer font-medium">Objetivo da HU</summary><p className="mt-1 leading-relaxed text-muted-foreground">{story.objective}</p></details>
          <p className="text-[10px] text-muted-foreground">Também em: {screensForStory(data, story.key).filter((item) => item.id !== traced.id).map((item) => item.name).join(', ') || 'só nesta tela'}</p>

          {relations.targets.length > 0 && <>
            <div className="flex items-center gap-1">
              <Button type="button" size="icon-xs" variant="outline" aria-label="Relação anterior" tooltip="Relação anterior" disabled={activeIndex === 0} motivo="Esta é a primeira relação" onClick={() => setActiveIndex((index) => index - 1)}><ChevronLeft /></Button>
              <span className="min-w-0 flex-1 text-center text-[11px]">Relação {Math.min(activeIndex, relations.targets.length - 1) + 1} de {relations.targets.length}</span>
              <Button type="button" size="icon-xs" variant="outline" aria-label="Próxima relação" tooltip="Próxima relação" disabled={activeIndex >= relations.targets.length - 1} motivo="Esta é a última relação" onClick={() => setActiveIndex((index) => index + 1)}><ChevronRight /></Button>
            </div>
            <ol className="grid gap-1.5">
              {relations.targets.map((target, index) => {
                const isActive = target === active
                const hidden = !!target.element.state && target.element.state !== state
                return <li key={target.element.id} className={cn('rounded-lg border p-2', isActive && 'border-violet-600 bg-violet-500/5')}>
                  <button type="button" className="flex w-full items-start gap-2 text-left" aria-current={isActive ? 'true' : undefined} onClick={() => setActiveIndex(index)}>
                    <span className={cn('grid size-5 shrink-0 place-items-center rounded-full text-[11px] font-semibold text-white', isActive ? 'bg-violet-600' : 'bg-violet-500/70')}>{index + 1}</span>
                    <span className="min-w-0 flex-1 text-xs">{target.element.description}<span className="block text-[10px] text-muted-foreground">{target.element.kind}{target.element.state ? ` · estado "${target.element.state}"` : ''}{target.relations.some((relation) => relation.status === 'sugerida') ? ' · tem relação sugerida' : ''}</span></span>
                  </button>
                  {hidden && <Button type="button" size="xs" variant="outline" className="mt-1.5" onClick={() => openState(target.element.state)}><Target /> Abrir o estado para ver</Button>}
                  {isActive && <div className="mt-2 grid gap-1.5">{target.relations.map((relation, n) => <div key={`${relation.ref}:${n}`} className="space-y-1"><RelationStatus status={relation.status} />{relation.note && <p className="text-[10px] text-muted-foreground">{relation.note}</p>}<RefChip id={relation.ref} /></div>)}</div>}
                </li>
              })}
            </ol>
          </>}
          {relations.screenLevel.length > 0 && <details className="rounded-lg border border-dashed p-2" open={!relations.targets.length}>
            <summary className="cursor-pointer text-[11px] font-medium">Itens da HU sem elemento no protótipo · {relations.screenLevel.length}</summary>
            <div className="mt-1.5 grid gap-1.5">{relations.screenLevel.map((relation, n) => <div key={`${relation.ref}:${n}`} className="space-y-1">{relation.note && <p className="text-[10px] text-muted-foreground">{relation.note}</p>}<RefChip id={relation.ref} /></div>)}</div>
          </details>}
        </div>}
      </section>}

      {tab === 'documentacao' && <section aria-label="Documentação da tela" className="space-y-2">
        <Segmented<DocView> label="Visões da documentação" value={docView} onChange={setDocView} options={[
          { id: 'funcionamento', label: 'Funcionamento' },
          { id: 'faz', label: 'O que faz' },
          { id: 'fluxos', label: `Fluxos · ${flows.length}` },
        ]} />
        {docView === 'funcionamento' && traced.documentation.map((section, index) => <Group key={section.title} title={section.title} topics={section.topics} open={index === 0} onGap={goToGap} />)}
        {docView === 'faz' && <>
          <Group title="O que é possível fazer" topics={traced.behavior.actions} open onGap={goToGap} />
          <Group title="Como funciona" topics={traced.behavior.howItWorks} onGap={goToGap} />
          <Group title="Regras e restrições" topics={traced.behavior.rules} onGap={goToGap} />
          <Group title="Limitações e dependências" topics={traced.behavior.limitations} onGap={goToGap} />
          <Group title="Comportamento no protótipo" topics={traced.behavior.prototype} onGap={goToGap} />
          <p className="px-1 text-[10px] leading-relaxed text-muted-foreground">"Documentado" descreve o produto esperado segundo as HUs; "Implementado", "Simulado" e "Só visual" descrevem o protótipo atual.</p>
        </>}
        {docView === 'fluxos' && flows.map((flow) => <details key={flow.id} className="rounded-xl border p-2.5">
          <summary className="cursor-pointer text-xs font-medium"><Route className="mr-1 inline size-3.5" />{flow.name} <span className="font-normal text-muted-foreground">· {flow.steps.filter((step) => step.screen === traced.id).length} de {flow.steps.length} etapas aqui</span></summary>
          <p className="mt-1 text-[11px] text-muted-foreground">{flow.description}</p>
          <ol className="mt-2 grid gap-1.5">{flow.steps.map((step, index) => {
            const here = step.screen === traced.id
            return <li key={index} className={cn('rounded-md border p-2 text-[11px]', here ? 'border-violet-500/50' : 'opacity-80')}>
              <p className="font-medium">{index + 1}. {step.action} <span className="font-normal text-muted-foreground">· {data.screens.find((item) => item.id === step.screen)?.name}</span></p>
              {step.condition && <p className="mt-0.5"><span className="text-muted-foreground">Condição:</span> {step.condition}</p>}
              <p className="mt-0.5"><span className="text-muted-foreground">Resultado:</span> {step.result}</p>
              {step.restriction && <p className="mt-0.5"><span className="text-muted-foreground">Restrição:</span> {step.restriction}</p>}
              {step.gap && <GapLink id={step.gap} onGap={goToGap} />}
              <Refs refs={step.refs} />
            </li>
          })}</ol>
        </details>)}
      </section>}

      {tab === 'lacunas' && <section aria-label="Lacunas" className="space-y-2">
        <p className="text-[11px] text-muted-foreground">Pendentes: o que ainda não está definido, desenhado ou implementado. Resolvidas e decididas: o que já foi atualizado no protótipo ou mantido por decisão, com a data e o registro.</p>
        <div className="flex flex-wrap gap-1" role="group" aria-label="Situação das lacunas">
          {([
            ['pendentes', 'Pendentes', scopeGaps.filter((item) => !isClosed(item)).length + scopeDerived],
            ['encerradas', 'Resolvidas e decididas', scopeGaps.filter(isClosed).length],
            ['todas', 'Todas', scopeGaps.length + scopeDerived],
          ] as const).map(([id, label, count]) => <button key={id} type="button" aria-pressed={gapSituation === id} onClick={() => { setGapSituation(id); setGapFilter('todas') }} className={cn('rounded-md border px-2 py-1 text-[11px]', gapSituation === id ? 'bg-foreground font-semibold text-background' : 'hover:bg-muted')}>{label} · {count}</button>)}
        </div>
        <Segmented<'tela' | 'todas'> label="Escopo das lacunas" value={gapScope} onChange={(value) => { setGapScope(value); setGapFilter('todas') }} options={[
          { id: 'tela', label: 'Desta tela' },
          { id: 'todas', label: 'Todas as telas' },
        ]} />
        <div className="flex flex-wrap gap-1" role="group" aria-label="Filtrar lacunas por tipo">
          <button type="button" aria-pressed={gapFilter === 'todas'} onClick={() => setGapFilter('todas')} className={cn('rounded-full border px-2 py-0.5 text-[10px]', gapFilter === 'todas' && 'bg-muted font-semibold')}>Todos os tipos</button>
          {groups.map(({ group, count }) => <button key={group} type="button" aria-pressed={gapFilter === group} title={gapGroupInfo[group].hint} onClick={() => setGapFilter(gapFilter === group ? 'todas' : group)} className={cn('rounded-full border px-2 py-0.5 text-[10px]', gapFilter === group && 'bg-muted font-semibold')}>{gapGroupInfo[group].label} · {count}</button>)}
        </div>
        {groups.filter(({ group }) => shown(group)).map(({ group, count }) => <div key={group} className="space-y-1.5">
          <h4 className="flex items-baseline gap-1.5 text-[11px] font-semibold">{gapGroupInfo[group].label} <span className="font-normal text-muted-foreground">· {count} · {gapGroupInfo[group].hint}</span></h4>
          {group === 'sem-elemento' && <ul className="grid gap-1.5">{withoutElement.map((relation, n) => <li key={`${relation.ref}:${n}`} className="space-y-1 rounded-lg border p-2"><p className="text-[11px]">{relation.note}</p><RefChip id={relation.ref} /></li>)}</ul>}
          {group === 'nao-implementado' && <ul className="grid gap-1.5">{notImplemented.map((topic, n) => <Topic key={n} topic={topic} onGap={goToGap} />)}</ul>}
          {group !== 'sem-elemento' && group !== 'nao-implementado' && <ul className="grid gap-1.5">{registryGaps.filter((item) => item.kind === group).map(gapCard)}</ul>}
        </div>)}
        {!groups.length && <p className="rounded-xl border border-dashed p-4 text-center text-xs text-muted-foreground">{gapSituation === 'encerradas' ? 'Nenhuma lacuna resolvida ou decidida neste escopo.' : 'Nenhuma lacuna pendente neste escopo.'}</p>}
        <p className="px-1 text-[10px] text-muted-foreground">Registro global: {data.gapsSource}</p>
      </section>}
    </div></ScrollArea>
  </div>
}
