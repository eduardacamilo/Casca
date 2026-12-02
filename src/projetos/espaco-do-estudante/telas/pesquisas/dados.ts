import { useSyncExternalStore } from 'react'
import type { OpcaoMatricula, SituacaoPesquisa } from '../../design-system/componentes/pesquisas'

// Pesquisas e Feedback (Figma ↳ Estudante › Pesquisas de satisfação, nó 96862:7338). Pesquisas do Figma, com os textos
// corrigidos (decisões do plano): "Saída", datas válidas, "{data} a {data}" virou período plausível. Cada pesquisa de
// curso fica ligada à matrícula do curso; o Feedback sobre Serviços aparece em qualquer matrícula.
export type GrupoPesquisa = 'entrada' | 'saida' | 'servicos'
export type Pesquisa = { id: string; grupo: GrupoPesquisa; titulo: string; periodo: string; situacao: SituacaoPesquisa; matricula?: string; respostas?: number }

export const titulosGrupos: Record<GrupoPesquisa, string> = { entrada: 'Pesquisa de Entrada', saida: 'Pesquisa de Saída', servicos: 'Feedback sobre Serviços' }

export const matriculas: OpcaoMatricula[] = [
  { id: 'todas', curso: 'Todas as matrículas' },
  { id: 'psicologia', numero: '1141766', curso: 'Psicologia - Graduação' },
  { id: 'administracao', numero: '123123', curso: 'Administração de empresas - Graduação' },
]

export const pesquisas: Pesquisa[] = [
  { id: 'entrada-psicologia', grupo: 'entrada', titulo: 'Psicologia - Graduação', periodo: '10/05/2025 a 30/08/2025', situacao: 'Aguardando', matricula: 'psicologia' },
  { id: 'saida-administracao', grupo: 'saida', titulo: 'Administração de empresas - Graduação', periodo: '10/06/2025 a 30/08/2025', situacao: 'Em andamento', matricula: 'administracao' },
  { id: 'satisfacao-senai', grupo: 'servicos', titulo: 'Pesquisa de satisfação SENAI', periodo: '01/07/2025 a 30/09/2025', situacao: 'Aguardando' },
  { id: 'satisfacao-sesi', grupo: 'servicos', titulo: 'Pesquisa de satisfação SESI', periodo: '08/02/2025 a 28/02/2025', situacao: 'Concluído', respostas: 2 },
]

// Perguntas (quadros 7340 / 7383 e 7429). A Pesquisa de Saída usa os passos da SENAI (decisão do plano). Texto corrigido:
// "Qual seu nível"; "Qual a sua nacionalidade?" ganhou opções coerentes. O campo "Detalhe sua resposta" é opcional; as
// outras perguntas são obrigatórias para avançar.
export type Pergunta = { id: string; tipo: 'emojis' | 'opcoes' | 'texto'; texto: string; opcoes?: string[]; detalhe?: boolean }
export type Passo = { titulo: string; subtitulo?: string; guia?: string; perguntas: Pergunta[] }

const reunioes: Pergunta = { id: 'reunioes', tipo: 'opcoes', texto: 'Seus pais/responsáveis costumam participar das reuniões?', opcoes: ['Sim', 'Não. O horário é incompatível', 'Não. Consideram desnecessária a participação', 'Não. Não foram avisados', 'Não. Outro motivo'] }
const melhorias: Pergunta = { id: 'melhorias', tipo: 'opcoes', texto: 'Você considera que houve melhorias em relação última aplicação da pesquisa de satisfação.', opcoes: ['Sim', 'Não'] }
const melhoriasTexto: Pergunta = { id: 'melhorias-texto', tipo: 'texto', texto: 'Você considera que houve melhorias em relação última aplicação da pesquisa de satisfação.' }

const passosServicos = (titulo: string): Passo[] => [
  { titulo, subtitulo: 'Atendimento SESI SENAI', guia: 'Qual seu nível de satisfação em relação...', perguntas: [
    { id: 'recepcao', tipo: 'emojis', texto: '... ao atendimento da recepção/setor atendimento?' },
    { id: 'secretaria', tipo: 'emojis', texto: '... ao atendimento da secretaria escola?' },
    { id: 'biblioteca', tipo: 'emojis', texto: '... ao atendimento da biblioteca?' },
  ] },
  { titulo, subtitulo: 'Complementar', perguntas: [
    { id: 'qualidade', tipo: 'opcoes', texto: 'Como você classifica a qualidade desse curso?', opcoes: ['Abaixo do esperado', 'Dentro do esperado', 'Acima do esperado'], detalhe: true },
    { id: 'enem', tipo: 'opcoes', texto: 'Você se sente preparado para o ENEM / Vestibulares?', opcoes: ['Pouco preparado', 'Preparado', 'Muito preparado'] },
    reunioes, melhorias, melhoriasTexto,
  ] },
]

export const questionarios: Record<string, Passo[]> = {
  'satisfacao-senai': passosServicos('Atendimento e infraestrutura'),
  'saida-administracao': passosServicos('Atendimento e infraestrutura'),
  'entrada-psicologia': [{ titulo: 'Psicologia - Graduação', subtitulo: 'Perguntas complementares', perguntas: [
    { id: 'idade', tipo: 'opcoes', texto: 'Qual sua idade', opcoes: ['Abaixo de 18 anos', '18 a 20 anos', '21 a 24 anos'] },
    { id: 'nacionalidade', tipo: 'opcoes', texto: 'Qual a sua nacionalidade?', opcoes: ['Brasileira', 'Brasileira naturalizada', 'Estrangeira'] },
    reunioes, melhorias, melhoriasTexto,
  ] }],
}

/** Título do topo: o nome da pesquisa de serviço, ou o grupo nas pesquisas de curso ("Pesquisa de Entrada"). */
export const tituloTopo = (p: Pesquisa) => (p.grupo === 'servicos' ? p.titulo : titulosGrupos[p.grupo])
export const respondida = (q: Pergunta, respostas: Record<string, string>) => !!respostas[q.id]?.trim()

// Situação guardada enquanto o protótipo está aberto: respostas em rascunho deixam a pesquisa "Em andamento" e o envio
// a deixa "Concluído" (fase 2).
type Estado = Record<string, { respostas: Record<string, string>; enviada?: boolean }>
let estado: Estado = {}
const ouvintes = new Set<() => void>()
const avisar = () => ouvintes.forEach((o) => o())
export function useEstadoPesquisas() {
  return useSyncExternalStore((o) => { ouvintes.add(o); return () => ouvintes.delete(o) }, () => estado)
}
export function situacaoAtual(p: Pesquisa, e: Estado): SituacaoPesquisa {
  const s = e[p.id]
  if (s?.enviada) return 'Concluído'
  if (s && Object.keys(s.respostas).length) return 'Em andamento'
  return p.situacao
}
export function responder(pesquisa: string, pergunta: string, valor: string) {
  const atual = estado[pesquisa] ?? { respostas: {} }
  estado = { ...estado, [pesquisa]: { ...atual, respostas: { ...atual.respostas, [pergunta]: valor } } }
  avisar()
}
export function enviarPesquisa(pesquisa: string) {
  estado = { ...estado, [pesquisa]: { respostas: estado[pesquisa]?.respostas ?? {}, enviada: true } }
  avisar()
}
