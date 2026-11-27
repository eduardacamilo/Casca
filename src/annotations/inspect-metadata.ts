import type { InspectCard } from './types'

// Metadados derivados do próprio elemento, sem depender de preenchimento manual.
// Só descreve o que o HTML e os registros mostram: regra de negócio não é inferida.
export type ElementFacts = {
  tag: string
  type?: string
  role?: string
  required?: boolean
  disabled?: boolean
  maxLength?: number
  href?: string
  isContainer: boolean
  component?: { name: string; source?: string }
  screenSource?: string
  screenData?: string[]
}

const FIELD_TAGS = ['input', 'select', 'textarea']
const FIELD_TYPES: Record<string, string> = { password: 'Campo de senha', email: 'Campo de e-mail', number: 'Campo numérico', date: 'Campo de data', search: 'Campo de busca' }
const CONTAINER_NAMES: Record<string, string> = { form: 'Formulário', section: 'Seção', table: 'Tabela', tr: 'Linha da tabela', ul: 'Lista', ol: 'Lista', nav: 'Navegação', header: 'Cabeçalho', footer: 'Rodapé', main: 'Conteúdo principal', aside: 'Painel lateral', label: 'Campo' }

export const containerName = (tag: string) => CONTAINER_NAMES[tag] ?? 'Bloco'

function originOf({ tag, role, isContainer }: ElementFacts) {
  if (isContainer) return 'Agrupador da interface'
  if (FIELD_TAGS.includes(tag)) return 'Campo simulado em memória'
  if (tag === 'button' || tag === 'a' || role === 'button' || role === 'tab') return 'Ação simulada no protótipo'
  if (tag === 'img' || tag === 'svg') return 'Imagem do protótipo'
  return 'Texto fixo do protótipo'
}

function ruleOf({ tag, type, required, disabled, maxLength, href }: ElementFacts) {
  const rules = [
    FIELD_TAGS.includes(tag) && type ? FIELD_TYPES[type] : undefined,
    required ? 'Preenchimento obrigatório' : undefined,
    maxLength && maxLength > 0 ? `Máximo de ${maxLength} caracteres` : undefined,
    disabled ? 'Desativado' : undefined,
    tag === 'button' && type === 'submit' ? 'Envia o formulário' : undefined,
    tag === 'a' && href ? `Leva a ${href}` : undefined,
  ].filter(Boolean)
  return rules.length ? rules.join(' · ') : undefined
}

export function autoInspectCard(facts: ElementFacts): Pick<InspectCard, 'origin' | 'rule' | 'evidence'> {
  const data = facts.screenData?.length ? ` · dados: ${facts.screenData.join(', ')}` : ''
  const evidence = [facts.component?.name, facts.component?.source, facts.screenSource].filter((item): item is string => !!item)
  return { origin: originOf(facts) + data, rule: ruleOf(facts), evidence: [...new Set(evidence)] }
}
