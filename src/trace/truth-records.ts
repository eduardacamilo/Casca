import type { Pin, InspectCard } from '@/annotations/types'
import type { RequirementComment } from './requirement-comments'
import { loadAllInspectionMetadata, loadInspectionAdjustments } from './adjustments'
import { loadPatterns } from './pattern-catalog'
import { parseRequirements } from './requirements'
import type { Model, Node } from './model'

export type TruthStatus = 'observado' | 'inferido' | 'a validar' | 'proposta' | 'comentário'
export type TruthRecord = {
  id: string
  title: string
  category: string
  status: TruthStatus
  detail: string
  source: string
  evidence: string[]
  route?: string
  updatedAt?: string
}

const nodeStatus = (model: Model, node: Node): TruthStatus => {
  const edges = [...(model.out.get(node.id) ?? []), ...(model.in.get(node.id) ?? [])]
  if (edges.some((edge) => edge.status === 'indefinido')) return 'a validar'
  if (edges.some((edge) => edge.status === 'inferido')) return 'inferido'
  return 'observado'
}

export function buildTruthRecords({
  model,
  pins,
  requirementsSource,
  inspectCards,
  comments,
}: {
  model: Model
  pins: Pin[]
  requirementsSource: string
  inspectCards?: Record<string, InspectCard>
  comments: RequirementComment[]
}): TruthRecord[] {
  const records: TruthRecord[] = []

  for (const node of model.nodes.values()) {
    records.push({
      id: `grafo:${node.id}`,
      title: node.label,
      category: node.kind,
      status: nodeStatus(model, node),
      detail: node.descricao ?? node.sub ?? 'Elemento registrado na análise do projeto.',
      source: 'Análise do código e das fontes do projeto',
      evidence: node.evid.map((item) => item.ref),
      route: node.rota ?? node.telas?.[0],
    })
  }

  for (const edge of model.edges) {
    const from = model.nodes.get(edge.from), to = model.nodes.get(edge.to)
    if (!from || !to) continue
    records.push({
      id: `relacao:${edge.id}`,
      title: `${from.label} → ${to.label}`,
      category: `Relação · ${edge.rel}`,
      status: edge.status === 'confirmado' ? 'observado' : edge.status === 'inferido' ? 'inferido' : 'a validar',
      detail: edge.nota ?? `Relação registrada como “${edge.rel}”.`,
      source: 'Grafo de rastreabilidade',
      evidence: edge.evid.map((item) => item.ref),
      route: from.rota ?? to.rota,
    })
  }

  for (const gap of model.lacunas) records.push({
    id: `lacuna:${gap.id}`,
    title: gap.titulo,
    category: 'Ponto a validar',
    status: 'a validar',
    detail: gap.detalhe,
    source: 'Análise do projeto · lacuna identificada',
    evidence: gap.evid.map((item) => item.ref),
    route: gap.tela,
  })

  for (const pin of pins) records.push({
    id: `anotacao:${pin.id}`,
    title: pin.text,
    category: pin.kind === 'observacao' ? 'Anotação · observação' : `Anotação · ${pin.kind}`,
    status: pin.kind === 'observacao' ? 'a validar' : 'observado',
    detail: `Anotado por ${pin.author?.trim() || 'autor não informado'} no protótipo.`,
    source: `Anotações compartilhadas · ${pin.screen}`,
    evidence: [pin.selector],
    route: pin.screen,
    updatedAt: pin.createdAt,
  })

  for (const requirement of parseRequirements(requirementsSource)) records.push({
    id: `requisito-doc:${requirement.id}`,
    title: requirement.title,
    category: `Requisito · ${requirement.section}`,
    status: requirement.needsValidation ? 'a validar' : 'observado',
    detail: requirement.description,
    source: 'docs/fluxo.md',
    evidence: [`docs/fluxo.md · linha ${requirement.line}`],
  })

  for (const [element, card] of Object.entries(inspectCards ?? {})) {
    if (card.rule) records.push({
      id: `inspetor:${element}`,
      title: element,
      category: 'Inspetor · síntese de implementação',
      status: card.unknown?.length ? 'a validar' : 'observado',
      detail: card.rule,
      source: 'Cartão de inspeção da tela atual',
      evidence: [...(card.evidence ?? []), ...(card.unknown ?? []).map((item) => `Pendente: ${item}`)],
      route: card.screens?.[0]?.path,
    })
  }

  for (const item of loadAllInspectionMetadata()) records.push({
    id: `metadado:${item.screen}:${item.element}:${item.field}`,
    title: `${item.element} · ${item.field}`,
    category: 'Metadado informado no inspetor',
    status: 'observado',
    detail: item.value,
    source: `Metadado local · ${item.screen}`,
    evidence: [`Atualizado ${new Date(item.updatedAt).toLocaleString('pt-BR')}`],
    route: item.screen,
    updatedAt: item.updatedAt,
  })

  for (const adjustment of loadInspectionAdjustments()) records.push({
    id: `ajuste:${adjustment.id}`,
    title: `${adjustment.element} · comentário de inspeção`,
    category: 'Hipótese para revisão',
    status: 'a validar',
    detail: adjustment.comment,
    source: `Inspetor · ${adjustment.screen} · ${adjustment.status}`,
    evidence: [adjustment.origin, adjustment.rule].filter((value): value is string => !!value),
    route: adjustment.screen,
    updatedAt: adjustment.createdAt,
  })

  for (const pattern of loadPatterns()) records.push({
    id: `padrao:${pattern.id}`,
    title: pattern.name,
    category: 'Padrão do catálogo',
    status: pattern.status === 'confirmado' ? 'observado' : 'proposta',
    detail: pattern.value,
    source: pattern.source,
    evidence: pattern.uses.map((use) => `${use.label} · ${use.evidence}`),
    route: pattern.uses[0]?.route,
    updatedAt: pattern.history.at(-1)?.savedAt,
  })

  for (const comment of comments) records.push({
    id: `comentario:${comment.id}`,
    title: 'Comentário sobre requisito',
    category: 'Comentário de análise',
    status: 'comentário',
    detail: comment.text,
    source: `Comentário de ${comment.author} · requisito ${comment.requirementId}`,
    evidence: [],
    updatedAt: comment.createdAt,
  })

  return records.sort((a, b) => (b.updatedAt ?? '').localeCompare(a.updatedAt ?? '') || a.title.localeCompare(b.title, 'pt-BR'))
}
