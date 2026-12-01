import type { EventoStatus } from '../../design-system/componentes/pendencias'
import type { Documento } from './dados'
// Histórico de status de cada documento (mais recente primeiro), conforme a situação (Doc Pendente 2 77182: reprovado;
// 3.1 77446: em análise; 77379: concluído). O envio pelo app acrescenta "Documento enviado" e "Em análise".
export const justificativa = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque at pulvinar justo. Nulla facilisi. Integer varius massa a tincidunt vehicula.'
export const tiposDocumento = ['RG estudante', 'CPF estudante', 'CNH estudante', 'Passaporte/RNE estudante']
const ev = (id: string, titulo: string, quando: string, autor: string, extra: Partial<EventoStatus> = {}): EventoStatus => ({ id, titulo, quando, autor, tipo: 'ok', ...extra })
const solicitado = ev('s', 'Documento solicitado', '18/09/26 às 13:00', 'Secretaria')
const enviado = (id: string, quando: string, data: string) => ev(id, 'Documento enviado', quando, 'Estudante', { detalhe: { titulo: 'RG estudante', data, arquivo: 'RG Frente' } })
const reprovado = (id: string, atual?: boolean) => ev(id, 'Documento reprovado', '25/09/26 ás 18:30', 'Secretaria', { tipo: 'reprovado', atual, detalhe: { titulo: 'Documento reprovado', data: '25/09/2026', justificativa, arquivo: 'Doc reprovado' } })
const historicos = new Map<string, EventoStatus[]>()
export function historicoDe(curso: string, d: Documento): EventoStatus[] {
  const chave = `${curso}/${d.id}`
  if (!historicos.has(chave)) historicos.set(chave,
    d.situacao === 'Aprovado' ? [ev('c', 'Concluído', '27/09/26 às 08:10', 'Secretaria'), ev('m', 'Mudança de Tipo', '26/09/26 às 09:40', 'Secretaria', { detalhe: { titulo: 'Mudança de Tipo de documento', data: '26/09/2026', novoTipo: 'CNH estudante', justificativa, arquivo: 'Doc enviado' } }), enviado('e', '26/09/26 às 09:40', '26/09/2026'), ev('a', 'Em análise', '19/09/2024 às 08:20', 'Secretaria'), solicitado]
    : d.situacao === 'Em análise' ? [ev('a2', 'Em análise', '27/09/26 às 08:10', 'Secretaria'), enviado('e2', '26/09/26 às 09:40', '26/09/2026'), reprovado('r'), ev('a1', 'Em análise', '20/09/26 às 09:40', 'Secretaria'), enviado('e1', '20/09/26 às 09:40', '20/09/2026'), solicitado]
    : d.reprovacoes ? [reprovado('r', true), enviado('e1', '20/09/26 às 09:40', '20/09/2026'), solicitado]
    : [solicitado])
  return historicos.get(chave)!
}
/** Envio pelo app: o documento passa a "Em análise" e o histórico ganha o envio e a análise. */
export function enviarDocumento(curso: string, d: Documento, tipo: string, arquivo: string) {
  const agora = new Date()
  const dd = (n: number) => String(n).padStart(2, '0')
  const quando = `${dd(agora.getDate())}/${dd(agora.getMonth() + 1)}/${String(agora.getFullYear()).slice(2)} às ${dd(agora.getHours())}:${dd(agora.getMinutes())}`
  const data = agora.toLocaleDateString('pt-BR')
  const h = historicoDe(curso, d).map((e) => ({ ...e, atual: false }))
  historicos.set(`${curso}/${d.id}`, [ev(`a${h.length}`, 'Em análise', quando, 'Secretaria'), ev(`e${h.length}`, 'Documento enviado', quando, 'Estudante', { detalhe: { titulo: tipo, data, arquivo } }), ...h])
  d.situacao = 'Em análise'
  d.reprovacoes = 0
}
