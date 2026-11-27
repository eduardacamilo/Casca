import { storageKey } from '@/lib/storage-key'
export type PatternStatus = 'confirmado' | 'proposta'

export type PatternVersion = {
  version: number
  value: string
  status: PatternStatus
  savedAt: string
}

export type PatternRecord = {
  id: string
  name: string
  value: string
  before: string
  after: string
  status: PatternStatus
  source: string
  componentId?: string
  uses: { id: string; label: string; route: string; evidence: string }[]
  exceptions: string[]
  history: PatternVersion[]
}

export const PATTERNS_KEY = 'protoshell-pattern-catalog-v1'

// Exemplo genérico de padrão de interface catalogado. Substitua pelos padrões reais do seu projeto;
// o mecanismo (histórico de versões, usos e exceções) continua igual.
export const seedPatterns: PatternRecord[] = [
  {
    id: 'padrao:exemplo:cartao-selecionavel',
    name: 'Cartão selecionável com coluna de detalhes',
    value: 'Lista de cartões à esquerda (borda border-ds-ink quando selecionado) e coluna de detalhes à direita (bg-ds-superficie, Card variant="elevated").',
    before: 'Lista e detalhes em telas separadas.',
    after: 'Lista e detalhes lado a lado, sem navegação entre rotas.',
    status: 'confirmado',
    source: 'AGENTS.md · “Exemplo de Página Genérica” e src/pages/produtos.tsx.',
    uses: [{ id: 'uso:produtos:cartao', label: 'Exemplo de Página Genérica · cartões de itens', route: '/produtos', evidence: 'CartaoItem em src/pages/produtos.tsx' }],
    exceptions: [],
    history: [{ version: 1, value: 'Lista de cartões à esquerda e coluna de detalhes à direita.', status: 'confirmado', savedAt: 'Registro inicial' }],
  },
]

export function loadPatterns(): PatternRecord[] {
  try {
    const raw = localStorage.getItem(storageKey(PATTERNS_KEY))
    if (!raw) return seedPatterns
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed as PatternRecord[] : seedPatterns
  } catch {
    return seedPatterns
  }
}

export function savePattern(pattern: PatternRecord): boolean {
  try {
    const current = loadPatterns()
    const next = current.map((item) => item.id === pattern.id ? pattern : item)
    localStorage.setItem(storageKey(PATTERNS_KEY), JSON.stringify(next))
    return true
  } catch {
    return false
  }
}
