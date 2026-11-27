export type MacroAlignmentStatus = 'Conflito' | 'Ausente' | 'Parcial'

export type MacroAlignmentItem = {
  id: string
  jornada: string
  title: string
  status: MacroAlignmentStatus
  macro: string
  projeto: string
  evidencia: string[]
  processNodes?: string[]
  route?: string
  journey?: { id: string; step: number }
}

// Exemplo genérico de comparação entre uma visão macro (documento de referência externo) e o que está
// representado no protótipo. Substitua pelos itens reais do seu processo; o mecanismo (lista, status,
// evidências, revisão registrada) continua igual. Ver src/trace/explorer.tsx (view "aderencia-macro").
export const macroAlignmentItems: MacroAlignmentItem[] = [
  {
    id: 'exemplo-conflito',
    jornada: 'Exemplo de página genérica',
    title: 'Exemplo: divergência entre o documento macro e o protótipo',
    status: 'Conflito',
    macro: 'Texto de exemplo: o que o documento de referência descreve para esta etapa.',
    projeto: 'Texto de exemplo: o que está de fato implementado no protótipo para esta etapa.',
    evidencia: ['Documento macro de exemplo · seção 1', 'src/pages/produtos.tsx'],
    route: '/produtos',
    journey: { id: 'exemplo-generico', step: 0 },
  },
  {
    id: 'exemplo-ausente',
    jornada: 'Exemplo de página genérica',
    title: 'Exemplo: item previsto no documento mas sem tela correspondente',
    status: 'Ausente',
    macro: 'Texto de exemplo: uma etapa prevista no documento macro.',
    projeto: 'Texto de exemplo: nenhuma tela ou fluxo do protótipo cobre esta etapa ainda.',
    evidencia: ['Documento macro de exemplo · seção 2', 'src/screens.ts'],
  },
  {
    id: 'exemplo-parcial',
    jornada: 'Exemplo de página genérica',
    title: 'Exemplo: item parcialmente coberto',
    status: 'Parcial',
    macro: 'Texto de exemplo: o alcance completo esperado pelo documento macro.',
    projeto: 'Texto de exemplo: o protótipo cobre parte do comportamento descrito.',
    evidencia: ['Documento macro de exemplo · seção 3', 'src/pages/produtos.tsx'],
    route: '/produtos',
    journey: { id: 'exemplo-generico', step: 1 },
  },
]
