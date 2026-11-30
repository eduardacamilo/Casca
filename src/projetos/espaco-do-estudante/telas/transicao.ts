import { flushSync } from 'react-dom'
import { useNavigate, type NavigateOptions } from 'react-router-dom'
// Transições entre telas do app, como no protótipo do Figma (Move in / Move out, 300ms, Ease out):
//   'entrar' = a tela nova entra pela direita, por cima da atual (Home → teste, Refazer teste);
//   'sair'   = a tela atual sai pela direita e revela a anterior (Sair / Voltar).
// Como funciona: copia a tela atual ([data-component=tela-mobile]), troca a rota/etapa e, numa camada fixa recortada
// no retângulo da tela, anima as cópias com a Web Animations API (em 'entrar' a cópia da tela nova desliza por cima da
// antiga; em 'sair' a cópia da antiga desliza e revela a tela nova de verdade). A camada some ao fim dos 300ms.
// A barra de status da casca (z-index 70) fica por cima, parada. Com movimento reduzido, troca direto.
// (A View Transitions API foi testada e descartada: a transição era cancelada ao montar a Home.)
export type Transicao = 'entrar' | 'sair'
const DURACAO = 300
const EASE_OUT = 'cubic-bezier(0, 0, 0.58, 1)'
const seletorTela = '[data-component="tela-mobile"]'
function copiar(tela: HTMLElement) {
  const copia = tela.cloneNode(true) as HTMLElement
  copia.removeAttribute('data-component')
  Object.assign(copia.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', margin: '0' })
  return copia
}
/** Executa `atualizar` (troca de rota ou de etapa) com a animação de tela do Figma. */
export function comTransicao(tipo: Transicao | undefined, atualizar: () => void) {
  const antiga = document.querySelector<HTMLElement>(seletorTela)
  const reduzido = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  if (!tipo || !antiga || reduzido || typeof antiga.animate !== 'function') { atualizar(); return }
  const r = antiga.getBoundingClientRect()
  const rolagemAntiga = (antiga.firstElementChild as HTMLElement | null)?.scrollTop ?? 0
  const copiaAntiga = copiar(antiga)
  flushSync(atualizar)
  const nova = document.querySelector<HTMLElement>(seletorTela)
  const camada = document.createElement('div')
  camada.setAttribute('aria-hidden', 'true')
  Object.assign(camada.style, { position: 'fixed', left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px`, overflow: 'hidden', pointerEvents: 'none', zIndex: '60' })
  camada.appendChild(copiaAntiga)
  const copiaNova = tipo === 'entrar' && nova ? copiar(nova) : null
  if (copiaNova) camada.appendChild(copiaNova)
  document.body.appendChild(camada)
  const rolavelAntiga = copiaAntiga.firstElementChild as HTMLElement | null
  if (rolavelAntiga) rolavelAntiga.scrollTop = rolagemAntiga
  const opcoes: KeyframeAnimationOptions = { duration: DURACAO, easing: EASE_OUT, fill: 'both' }
  const animacao = copiaNova
    ? copiaNova.animate([{ transform: 'translateX(100%)' }, { transform: 'translateX(0)' }], opcoes)
    : copiaAntiga.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(100%)' }], opcoes)
  animacao.finished.catch(() => undefined).finally(() => camada.remove())
}
/** navigate() com a animação de tela do Figma. */
export function useNavegarComTransicao() {
  const navigate = useNavigate()
  return (para: string, tipo?: Transicao, opcoes?: NavigateOptions) => comTransicao(tipo, () => navigate(para, opcoes))
}
