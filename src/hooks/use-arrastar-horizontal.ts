import { useCallback } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'

// Deslizar para o lado com o mouse, como o dedo no celular: no navegador do computador, listas com rolagem horizontal
// (quadro de horário, notas, carrosséis, abas) não respondem a arrastar. Ligado na raiz da tela de celular
// (TelaMobile): ao arrastar sobre qualquer área com rolagem horizontal, ela desliza; ao soltar, o encaixe
// (scroll-snap) volta e o clique que viria do arraste é ignorado. Toque e caneta usam a rolagem nativa.
const rolaNaHorizontal = (el: HTMLElement) => {
  if (el.scrollWidth <= el.clientWidth + 1) return false
  const overflow = getComputedStyle(el).overflowX
  return overflow === 'auto' || overflow === 'scroll'
}

export function useArrastarHorizontal() {
  return useCallback((event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return
    const alvo = event.target as HTMLElement
    if (alvo.closest('input, textarea, select, [contenteditable="true"], [role="slider"], input[type="range"]')) return
    let el: HTMLElement | null = alvo
    while (el && el !== event.currentTarget && !rolaNaHorizontal(el)) el = el.parentElement
    if (!el || !rolaNaHorizontal(el)) return
    const caixa = el
    const inicioX = event.clientX
    const inicioScroll = caixa.scrollLeft
    const snap = caixa.style.scrollSnapType
    const comportamento = caixa.style.scrollBehavior
    let arrastou = false
    const mover = (e: PointerEvent) => {
      const dx = e.clientX - inicioX
      if (!arrastou && Math.abs(dx) < 6) return
      if (!arrastou) {
        arrastou = true
        caixa.style.scrollSnapType = 'none'
        caixa.style.scrollBehavior = 'auto'
        document.body.style.cursor = 'grabbing'
        document.body.style.userSelect = 'none'
      }
      caixa.scrollLeft = inicioScroll - dx
    }
    const soltar = () => {
      window.removeEventListener('pointermove', mover)
      window.removeEventListener('pointerup', soltar)
      window.removeEventListener('pointercancel', soltar)
      if (!arrastou) return
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
      caixa.style.scrollBehavior = 'smooth'
      caixa.style.scrollSnapType = snap
      window.setTimeout(() => { caixa.style.scrollBehavior = comportamento }, 400)
      // o clique que o navegador dispara ao soltar não deve abrir o cartão arrastado
      const bloquear = (e: MouseEvent) => { e.preventDefault(); e.stopPropagation() }
      window.addEventListener('click', bloquear, { capture: true, once: true })
      window.setTimeout(() => window.removeEventListener('click', bloquear, { capture: true }), 0)
    }
    window.addEventListener('pointermove', mover)
    window.addEventListener('pointerup', soltar)
    window.addEventListener('pointercancel', soltar)
  }, [])
}
