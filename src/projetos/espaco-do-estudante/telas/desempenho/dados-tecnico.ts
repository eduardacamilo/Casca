import type { EsquemaEtiqueta, TipoRegistro } from '../../design-system/componentes/desempenho-conteudo'
// Dados fictícios do cenário Técnico (Figma ↳ Estudante › Desempenho: boletim 1/2, notas, frequência, Plano de Ensino).
export const lorem = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque at pulvinar justo. Nulla facilisi. Integer varius massa a tincidunt vehicula.'
export const loremLongo = `${lorem} ${lorem}`
export type Disciplina = { id: string; nome: string; situacao: string; esquema: EsquemaEtiqueta; professor: string }
export const disciplinas: Disciplina[] = [
  { id: 'mundo-do-trabalho', nome: 'Mundo do Trabalho', situacao: 'Cursando', esquema: 'info', professor: 'Carlos Roberto da Silva Filho' },
  { id: 'fundamentos-de-sistemas', nome: 'Fundamentos de Sistemas', situacao: 'Concluído', esquema: 'positivo', professor: 'Tatiani Mara Martello' },
  { id: 'sistemas-operacionais', nome: 'Sistemas Operacionais', situacao: 'Concluído', esquema: 'positivo', professor: 'Rubens Neri Portella Filho' },
  { id: 'engenharia-de-software', nome: 'Engenharia de Software', situacao: 'Concluído', esquema: 'positivo', professor: 'Luis Fernando Schwartz' },
]
// Modal sheet - Detalhamento disciplina (10198): critérios e valores (Tag md: Brand com valor, Neutral com "-")
export const criterios = [
  { rotulo: 'Média parcial', valor: '5,00' },
  { rotulo: 'Quantidade de faltas', valor: '-' },
  { rotulo: 'Média de unidade curricular sem exame', valor: '5,00' },
  { rotulo: 'Exame', valor: '8,60' },
  { rotulo: 'Média final', valor: '6,44' },
]
// Boletim (Especificações Boletim, 11273): índices do semestre
export const indices = [{ rotulo: 'Índice de Aproveitamento Semestral (IA)', valor: '9,20' }, { rotulo: 'Índice Acadêmico Acumulado (IAA)', valor: '8,86' }]
// Modal sheet - notas (10214): avaliações de Mundo do Trabalho
export const avaliacoes: { titulo: string; professor: string; data: string; nota: string; esquema: EsquemaEtiqueta; observacao?: string }[] = [
  { titulo: 'RP - Desafio de raciocínio Lógico Blockly', professor: 'Carlos Roberto da Silva Filho', data: '14/09/2024', nota: 'A', esquema: 'positivo', observacao: lorem },
  { titulo: 'RP - Avaliação dissertativa', professor: 'Tatiani Mara Martello', data: '03/09/2024', nota: 'A', esquema: 'positivo' },
  { titulo: 'RP - Avaliação ', professor: 'Tatiani Mara Martello', data: '05/09/2024', nota: '-', esquema: 'neutro' },
  { titulo: 'Mascote, Valores e Crenças - Fama, Brasão e Curtigrama', professor: 'Rubens Neri Portella Filho', data: '27/08/2024', nota: 'B', esquema: 'info', observacao: lorem },
  { titulo: 'RP - Portfólio (1° trimestre)', professor: 'Tatiani Mara Martello', data: '18/08/2024', nota: 'Falta', esquema: 'perigo' },
  { titulo: 'Código de Convivência cidadã', professor: 'Rubens Neri Portella Filho', data: '10/08/2024', nota: 'C', esquema: 'aviso', observacao: lorem },
  { titulo: 'Profissões do futuro e extintas (ABNT)', professor: 'Carlos Roberto da Silva Filho', data: '28/07/2024', nota: 'D', esquema: 'perigo', observacao: lorem },
]
// Notas (10123): "Fundamentos de Sistemas" sem registros (linha desativada)
export const semNotas = new Set(['fundamentos-de-sistemas'])
// Frequência (10136 / 10176 filtrada por Mundo do Trabalho)
export type Registro = { id: string; dia: string; semana: string; uc: string; horario: string; tipo: TipoRegistro; prova?: boolean; mes: string }
export const registros: Registro[] = [
  { id: 'r1', dia: '1', semana: 'Qua', uc: 'Mundo do Trabalho', horario: '09h30 - 10h30', tipo: 'Falta', prova: true, mes: 'Janeiro/2025' },
  { id: 'r2', dia: '1', semana: 'Seg', uc: 'Fundamentos de Sistemas', horario: '09h30 - 10h30', tipo: 'Falta', mes: 'Janeiro/2025' },
  { id: 'r3', dia: '2', semana: 'Ter', uc: 'Sistemas Operacionais', horario: '09h30 - 10h30', tipo: 'Presença', mes: 'Janeiro/2025' },
  { id: 'r4', dia: '2', semana: 'Ter', uc: 'Sistemas Operacionais', horario: '09h30 - 10h30', tipo: 'Presença', mes: 'Fevereiro/2025' },
]
export const registrosMundo: Registro[] = [
  { id: 'm1', dia: '3', semana: 'Qua', uc: 'Mundo do Trabalho', horario: '09h30 - 10h30', tipo: 'Presença', mes: 'Janeiro/2025' },
  { id: 'm2', dia: '2', semana: 'Ter', uc: 'Mundo do Trabalho', horario: '09h30 - 10h30', tipo: 'Presença', mes: 'Janeiro/2025' },
  { id: 'm3', dia: '1', semana: 'Seg', uc: 'Mundo do Trabalho', horario: '09h30 - 10h30', tipo: 'Falta', prova: true, mes: 'Janeiro/2025' },
]
export const mesesFiltro = ['Todos', 'Janeiro/2025', 'Fevereiro/2025', 'Março/2025', 'Abril/2025', 'Maio/2025', 'Junho/2025', 'Julho/2025']
// Frequência - UC (65562): faltas registradas de Mundo do Trabalho em outubro, em páginas (no Figma todas são Falta)
export const faltasUc = ['21', '16', '2', '30', '28', '23', '14', '8', '2'].map((dia, i) => ({ id: `f${i}`, dia, tipo: 'Falta' as TipoRegistro }))
// Plano de Ensino (10704): itens da UC e páginas de detalhe
export const itensPlano = [
  { id: 'competencias', titulo: 'Competências Gerais do Curso' },
  { id: 'funcoes', titulo: 'Funções' },
  { id: 'objetivos', titulo: 'Objetivos Gerais da Unidade Curricular' },
] as const
