// Adaptador da Casca: contrato de rastreabilidade entre HUs, telas, fluxos e elementos do protótipo.
// O projeto descreve o conteúdo e o expõe pelo registro src/traceability.ts;
// a lateral de Requisitos da Casca só lê esse contrato. Nada aqui conhece um projeto específico.
// Ver docs/guia-de-prototipacao.md (seção Rastreabilidade).

/** Referência a um item de HU, no formato "<HU>-<tipo><número>", ex.: "4.2-RF17", "4.3-RN13", "4.4-CA23". */
export type TraceRef = string

export type TraceItemKind = 'RF' | 'RN' | 'CA' | 'RNF'

/** Item literal de uma HU (requisito, regra, critério de aceite ou requisito não funcional). */
export type TraceItem = { ref: TraceRef; kind: TraceItemKind; text: string }

/** História de usuário. Uma HU tem uma única identificação e é referenciada em vários contextos. */
export type TraceStory = {
  id: string // identificação original, ex.: "HU 4.2"
  key: string // prefixo das referências, ex.: "4.2"
  title: string // título original
  objective: string // trecho literal da seção Objetivo
  source: string // documento de origem
  items: TraceItem[]
}

/**
 * Natureza de uma afirmação na documentação, para não confundir o produto esperado com o protótipo:
 * documentado (regra da HU), interpretacao (leitura nossa, a validar), implementado, simulado (dados mockados),
 * visual (só aparência), nao-implementado e lacuna (pendência registrada).
 */
export type TraceNature = 'documentado' | 'interpretacao' | 'implementado' | 'simulado' | 'visual' | 'nao-implementado' | 'lacuna'

export type TraceTopic = { text: string; nature: TraceNature; refs?: TraceRef[]; gap?: string }

export type TraceSection = { title: string; topics: TraceTopic[] }

export type TraceScreen = {
  id: string
  path: string // padrão de rota, igual ao de src/screens.ts
  name: string
  objective: string
  documentation: TraceSection[] // seção "Documentação"
  behavior: { // seção "O que esta tela faz"
    actions: TraceTopic[]
    howItWorks: TraceTopic[]
    rules: TraceTopic[]
    limitations: TraceTopic[]
    prototype: TraceTopic[]
  }
}

export type TraceElementKind = 'botao' | 'indicador' | 'card' | 'filtro' | 'grafico' | 'tabela' | 'gantt' | 'modal' | 'drawer' | 'estado' | 'secao' | 'cabecalho'

/** Elemento do protótipo com identificador estável. No DOM do iframe aparece como data-ref="<id>". */
export type TraceElement = {
  id: string
  screen: string // id da tela
  description: string
  kind: TraceElementKind
  state?: string // valor de ?status= em que o elemento aparece (modal, drawer, estado)
}

export type TraceFlowStep = {
  action: string
  condition?: string
  result: string
  restriction?: string
  screen: string
  elements?: string[]
  refs: TraceRef[]
  gap?: string
}

export type TraceFlow = { id: string; name: string; description: string; steps: TraceFlowStep[] }

/** Relação muitos-para-muitos: um item de HU fundamenta uma tela, um elemento ou um fluxo. */
export type TraceRelation = {
  ref: TraceRef
  screen?: string
  element?: string
  flow?: string
  status: 'comprovada' | 'sugerida' // sugerida = pendente de validação
  note?: string
}

/**
 * Tipo de pendência. Dúvida de negócio e funcionalidade não implementada são coisas diferentes:
 * regra-indefinida (a HU não define), duvida (decisão a validar), divergencia (Figma × HU ou HU × HU),
 * sem-representacao (regra sem desenho), sem-regra (elemento do Figma sem regra) e dependencia (algo externo não resolvido).
 * "Não implementado" e "requisito sem elemento" não são cadastrados: saem da documentação e das relações.
 */
export type TraceGapKind = 'regra-indefinida' | 'duvida' | 'divergencia' | 'sem-representacao' | 'sem-regra' | 'dependencia'

/** Quem precisa responder ou resolver. */
export type TraceGapOwner = 'negocio' | 'design' | 'ia' | 'desenvolvimento' | 'prototipo'

/** Lacuna do registro global: cadastrada uma vez e ligada a telas, fluxos, elementos e itens das HUs. */
export type TraceGap = {
  id: string // mesmo número do documento de origem, ex.: "4.16"
  kind: TraceGapKind
  title: string
  description: string
  reason: string // por que está pendente
  owner?: TraceGapOwner
  status?: 'pendente' | 'resolvida' | 'decidida' // decidida: decisão tomada de manter como está
  decision?: string // registro da decisão (data e o que foi decidido)
  source: string // documento e seção de origem
  refs?: TraceRef[]
  screens?: string[]
  flows?: string[]
  elements?: string[]
}

/** Resumo de uma HU para quem não participou do desenvolvimento (modo de apresentação): o que contempla, em poucas linhas. */
export type TraceStorySummary = { summary: string; features: string[]; rules: string[] }

export type ProjectTraceability = {
  stories: TraceStory[]
  summaries?: Record<string, TraceStorySummary> // por chave da HU (TraceStory.key)
  screens: TraceScreen[]
  elements: TraceElement[]
  flows: TraceFlow[]
  relations: TraceRelation[]
  gaps?: TraceGap[]
  gapsSource?: string // documento das lacunas citadas em `gap`
}

// ── Derivações (sem duplicar dados) ──

export const storyKeyOf = (ref: TraceRef) => ref.split('-')[0]

export function storyOf(data: ProjectTraceability, ref: TraceRef) {
  return data.stories.find((story) => story.key === storyKeyOf(ref))
}

export function itemOf(data: ProjectTraceability, ref: TraceRef) {
  return storyOf(data, ref)?.items.find((item) => item.ref === ref)
}

/** Relações que tocam uma tela: diretas ou por elementos que pertencem a ela. */
export function relationsForScreen(data: ProjectTraceability, screenId: string) {
  const own = new Set(data.elements.filter((element) => element.screen === screenId).map((element) => element.id))
  return data.relations.filter((relation) => relation.screen === screenId || (relation.element && own.has(relation.element)))
}

/** HUs que têm relação documentada com a tela, na ordem do registro. */
export function storiesForScreen(data: ProjectTraceability, screenId: string) {
  const keys = new Set(relationsForScreen(data, screenId).map((relation) => storyKeyOf(relation.ref)))
  return data.stories.filter((story) => keys.has(story.key))
}

/** Telas em que uma HU aparece (para mostrar que é a mesma HU em vários lugares). */
export function screensForStory(data: ProjectTraceability, storyKey: string) {
  return data.screens.filter((screen) => relationsForScreen(data, screen.id).some((relation) => storyKeyOf(relation.ref) === storyKey))
}

/** Fluxos que passam pela tela. */
export function flowsForScreen(data: ProjectTraceability, screenId: string) {
  return data.flows.filter((flow) => flow.steps.some((step) => step.screen === screenId))
}

/**
 * Lacunas relevantes para a tela: ligadas a ela no registro, ligadas a um elemento dela, ou citadas
 * na documentação da tela ou numa etapa de fluxo que passa por ela. Cada lacuna aparece uma vez.
 */
export function gapsForScreen(data: ProjectTraceability, screenId: string) {
  const screen = data.screens.find((item) => item.id === screenId)
  const own = new Set(data.elements.filter((element) => element.screen === screenId).map((element) => element.id))
  const cited = new Set<string>()
  if (screen) for (const topic of [...screen.documentation.flatMap((section) => section.topics), ...Object.values(screen.behavior).flat()]) if (topic.gap) cited.add(topic.gap)
  for (const flow of data.flows) for (const step of flow.steps) if (step.screen === screenId && step.gap) cited.add(step.gap)
  return (data.gaps ?? []).filter((gap) => gap.screens?.includes(screenId) || gap.elements?.some((id) => own.has(id)) || cited.has(gap.id))
}

/** Itens de HU que valem para a tela, mas não têm elemento no protótipo (relações só com `screen`). */
export function itemsWithoutElement(data: ProjectTraceability, screenId: string) {
  return data.relations.filter((relation) => relation.screen === screenId && !relation.element)
}

/** Tópicos da tela que descrevem algo ainda não implementado no protótipo. */
export function notImplementedTopics(data: ProjectTraceability, screenId: string) {
  const screen = data.screens.find((item) => item.id === screenId)
  if (!screen) return []
  return [...screen.documentation.flatMap((section) => section.topics), ...Object.values(screen.behavior).flat()].filter((topic) => topic.nature === 'nao-implementado')
}

/** Agrupa, para uma HU numa tela, cada elemento com os itens que o fundamentam. */
export function storyTargetsOnScreen(data: ProjectTraceability, screenId: string, storyKey: string) {
  const relations = relationsForScreen(data, screenId).filter((relation) => storyKeyOf(relation.ref) === storyKey)
  const byElement = new Map<string, TraceRelation[]>()
  const screenLevel: TraceRelation[] = []
  for (const relation of relations) {
    if (!relation.element) { screenLevel.push(relation); continue }
    byElement.set(relation.element, [...(byElement.get(relation.element) ?? []), relation])
  }
  const targets = [...byElement.entries()].map(([id, rels]) => ({ element: data.elements.find((element) => element.id === id), relations: rels }))
    .filter((target): target is { element: TraceElement; relations: TraceRelation[] } => !!target.element)
  return { targets, screenLevel }
}
