import { useSyncExternalStore } from 'react'
import type { RegistroAceite } from '../../design-system/componentes/carteira-transporte'
import pagina from '../../design-system/ilustracoes/img/assinaturas/termo-pagina.png'

// Carteira de transporte público (Figma ↳ Estudante › Carteira de transporte púbico, nó 96862:13378): um curso com uma
// empresa, como no Figma. Compartilhar e remover mudam a situação e acrescentam uma linha ao histórico com a data e
// hora do momento (guardado enquanto o protótipo está aberto). Antes do primeiro compartilhar o histórico tem as 4
// primeiras linhas do Figma; o preview "compartilhado" usa as 5 (decisões do plano).
export const curso = 'Técnico em segurança do trabalho'
export const empresa = 'Auto Viação Chapecó'
/** Dados mostrados no diálogo de compartilhar (no Figma: {nome}, {nome do curso}, {Turno}). */
export const dadosCompartilhados = { nome: 'Talya Fernandes', curso, turno: 'Noturno' }
export const paginasTermo = [pagina, pagina]

const historicoFigma: RegistroAceite[] = [
  { quando: '10/03/2024 • 10:20', acao: 'Aceito' },
  { quando: '10/04/2024 • 11:20', acao: 'Aceite removido' },
  { quando: '10/05/2024 • 09:00', acao: 'Aceito' },
  { quando: '10/06/2024 • 17:00', acao: 'Aceite removido' },
  { quando: '10/07/2024 • 10:20', acao: 'Aceito' },
]
export const estadoCompartilhado = { compartilhado: true, historico: historicoFigma }

type Estado = { compartilhado: boolean; historico: RegistroAceite[] }
let estado: Estado = { compartilhado: false, historico: historicoFigma.slice(0, 4) }
const ouvintes = new Set<() => void>()

export function useCarteiraTransporte() {
  return useSyncExternalStore((o) => { ouvintes.add(o); return () => ouvintes.delete(o) }, () => estado)
}

function agora() {
  const d = new Date(); const z = (n: number) => String(n).padStart(2, '0')
  return `${z(d.getDate())}/${z(d.getMonth() + 1)}/${d.getFullYear()} • ${z(d.getHours())}:${z(d.getMinutes())}`
}

export function definirCompartilhamento(compartilhado: boolean) {
  estado = { compartilhado, historico: [...estado.historico, { quando: agora(), acao: compartilhado ? 'Aceito' : 'Aceite removido' }] }
  ouvintes.forEach((o) => o())
}
