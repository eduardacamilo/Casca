import type { AbaPrimaria, CursoCabecalho, CursoResumo } from '../../design-system/componentes/desempenho'
// Dados fictícios do Desempenho (Figma ↳ Estudante › seção Desempenho, nó 96862:10089). Cada cenário é um curso com
// as suas abas; os quadros do Figma de cada aba estão em `figma` (usados enquanto a aba não é prototipada).
// Plano completo e fases: docs/plano-desempenho.md.
export type IdCenario = 'tecnico' | 'ensino-medio' | 'jovem-aprendiz' | 'graduacao' | 'indice' | 'competencia'
export type Cenario = {
  id: IdCenario
  resumo?: CursoResumo // cartão na lista (só os 4 cenários com cartão no Figma)
  cabecalho: CursoCabecalho
  abas: (AbaPrimaria & { figma: string; fase: number })[]
  periodos: { titulo: string; itens: string[] }
}
const situacao = 'Matriculado'
// Ensino médio: a 4ª aba muda conforme o programa do estudante (estado de preview da tela)
export const programasEnsinoMedio = [
  { id: 'ra', rotulo: 'RA', figma: 'Desempenho - RA (10497)', fase: 5 },
  { id: 'pei', rotulo: 'PEI', figma: 'Desempenho - PEI 1 (10506)', fase: 5 },
  { id: 'regime', rotulo: 'Regime Domiciliar', figma: 'Desempenho - Regime Domiciliar (10793)', fase: 6 },
  { id: 'acompanhamento', rotulo: 'Acompanhamento', figma: 'Desempenho - Acompanhamento pedagógico (10817)', fase: 6 },
] as const
export type ProgramaEnsinoMedio = (typeof programasEnsinoMedio)[number]['id']
const abasBase = (boletim: string, notas: string, frequencia: string, fase: number) => [
  { id: 'boletim', rotulo: 'Boletim', figma: boletim, fase },
  { id: 'notas', rotulo: 'Notas', figma: notas, fase },
  { id: 'frequencia', rotulo: 'Frequência', figma: frequencia, fase },
]
export const cenarios: Record<IdCenario, Cenario> = {
  tecnico: {
    id: 'tecnico',
    resumo: { situacao, curso: 'Técnico em Desenvolvimento de Sistemas', modalidade: 'Ensino médio integrado', matricula: '123123' },
    cabecalho: { situacao, curso: 'Técnico em Desenvolvimento de Sistemas', turma: 'Turma - T TDES 2024/1 M1', tipo: 'Ensino Técnico Integrado', matricula: 'Matrícula 1809590' },
    abas: [...abasBase('Desempenho - boletim 1 (10108)', 'Desempenho - notas (10123)', 'Desempenho - frequencia (10136)', 2), { id: 'plano', rotulo: 'Plano de Ensino', figma: 'Desempenho - Plano de Ensino (10693)', fase: 2 }],
    periodos: { titulo: 'Período', itens: ['1º Trimestre', '2º Trimestre'] },
  },
  'ensino-medio': {
    id: 'ensino-medio',
    resumo: { situacao, curso: 'Ensino médio', modalidade: 'Ensino médio integrado', matricula: '123123' },
    cabecalho: { situacao, curso: 'Ensino Médio Integrado', turma: 'Turma - EM EMDS 2024/1 M2', tipo: 'Técnico em Desenvolvimento de Sistemas', matricula: 'Matrícula 1775527' },
    abas: abasBase('Desempenho - boletim 1 (10108)', 'Desempenho - notas (10123)', 'Desempenho - frequencia (10136)', 2),
    periodos: { titulo: 'Período', itens: ['1º período', '2º período'] },
  },
  'jovem-aprendiz': {
    id: 'jovem-aprendiz',
    resumo: { situacao, curso: 'Assistente em Processos de Gestão e Controle de Materiais', modalidade: 'Aprendizagem Industrial', matricula: '2016092' },
    cabecalho: { situacao, curso: 'Assistente em Processos de Gestão e Controle de Materiais', turma: 'Turma - AI AIAC 2024/2 V1', tipo: 'Aprendizagem Industrial', matricula: 'Matrícula 2016092' },
    abas: [...abasBase('Desempenho - boletin (10437)', 'Desempenho - notas (10123)', 'Desempenho - frequencia (10136)', 4), { id: 'jovem-aprendiz', rotulo: 'Jovem Aprendiz', figma: 'Desempenho - boletin (10453)', fase: 4 }],
    periodos: { titulo: 'Período', itens: ['1º Trimestre', '2º Trimestre'] },
  },
  graduacao: {
    id: 'graduacao',
    resumo: { situacao, curso: 'Superior de Tecnologia em Análise e Desenvolvimento de Sistemas', modalidade: 'Graduação', matricula: '1141766' },
    cabecalho: { situacao, curso: 'Superior de Tecnologia em Análise e Desenvolvimento de Sistemas', turma: 'Turma - ST SADS 2009/2 N1', tipo: 'Graduação', matricula: 'Matrícula 1141766' },
    abas: [...abasBase('Desempenho - boletin (10280)', 'Desempenho - notas (10295)', 'Desempenho - frequencia (10308)', 3), { id: 'aac', rotulo: 'AAC/TCC/Estágio', figma: 'Desempenho - AAC/TCC/Estágio (10383)', fase: 3 }],
    periodos: { titulo: 'Semestre', itens: ['1º Semestre', '2º Semestre', '3º Semestre', '4º Semestre', '5º Semestre', '6º Semestre'] },
  },
  // Sem cartão na lista do Figma: abertos pelo estado de preview da lista (ver dados.ts do projeto)
  indice: {
    id: 'indice',
    cabecalho: { situacao, curso: 'Engenharia Mecânica', turma: 'Turma - GR ENGM 2021/1 N1', tipo: 'Graduação', matricula: 'Matrícula 1775527' },
    abas: [...abasBase('Desempenho - boletim 1 (10108)', 'Desempenho - notas (11187, aluno conceito)', 'Desempenho - frequencia (10136)', 7), { id: 'indice', rotulo: 'Índice Acadêmico', figma: 'Desempenho - Índice Acadêmico (11217)', fase: 7 }],
    periodos: { titulo: 'Período', itens: ['1º período', '2º período'] },
  },
  competencia: {
    id: 'competencia',
    cabecalho: { situacao, curso: 'Técnico em Desenvolvimento de Sistemas', turma: 'Turma - T TDES 2024/1 M1', tipo: 'Ensino Técnico Integrado', matricula: 'Matrícula 1809590' },
    abas: [
      { id: 'boletim', rotulo: 'Boletim', figma: 'Desempenho - boletim 3 (92977)', fase: 8 },
      { id: 'niveis', rotulo: 'Nível de desempenho', figma: 'Desempenho - Nivel de desempenho (96807)', fase: 8 },
      { id: 'frequencia', rotulo: 'Frequência', figma: 'Desempenho - frequencia (10136)', fase: 8 },
      { id: 'registros', rotulo: 'Registros Pedagógicos', figma: 'Desempenho - Registros Pedagógicos (98687)', fase: 8 },
    ],
    periodos: { titulo: 'Período', itens: ['1º Trimestre', '2º Trimestre'] },
  },
}
export const cenariosComCartao: IdCenario[] = ['tecnico', 'ensino-medio', 'jovem-aprendiz', 'graduacao']
export const situacoes = ['Matriculado', 'Concluinte', 'Evadido', 'Trancado', 'Não Concluinte']
/** Abas do cenário, com a 4ª aba do ensino médio conforme o programa. */
export function abasDoCenario(c: Cenario, programa: ProgramaEnsinoMedio = 'ra') {
  if (c.id !== 'ensino-medio') return c.abas
  const p = programasEnsinoMedio.find((x) => x.id === programa) ?? programasEnsinoMedio[0]
  return [...c.abas, { id: p.id, rotulo: p.rotulo, figma: p.figma, fase: p.fase }]
}
