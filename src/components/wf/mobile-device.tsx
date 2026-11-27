import { useEffect, useState } from 'react'
import { MobileVirtualKeyboard } from './mobile-virtual-keyboard'
import { aparelhoReal } from '@/journey/phone-entry'

// Comportamento de aparelho do modo Mobile (casca → Mobile, tela de 360 x 800). Montado só nesse modo (src/main.tsx).
// Tudo fica dentro do iframe do protótipo, que é a tela do celular: scroll, modais, folhas, teclado e alertas
// não saem dela. Áreas seguras: --safe-top (barra de status) e --safe-bottom (indicador de início), em index.css.
// - Barra de status do sistema (hora atual, câmera, sinal 5G, wi-fi, bateria): a ÚNICA parte da casca no topo, igual em
//   qualquer projeto. Fixa, com fundo SÓLIDO na cor do topo da tela e sem receber toque. useCorBarraStatus lê a cor do
//   topo e define --cor-barra-status e html[data-barra-status] ("clara" = texto #FFF; "escura" = texto #000).
//   O conteúdo começa abaixo dela (--safe-top) e, ao rolar, passa por baixo do fundo opaco.
// - Indicador de início, na base.
// - Teclado virtual (MobileVirtualKeyboard).
// - Folhas inferiores (modais e sheets de baixo): arrastar pela alça para baixo fecha a folha.
function useArrastarParaFechar() {
  useEffect(() => {
    let folha: HTMLElement | null = null
    let inicioY = 0
    let dy = 0
    const aoPressionar = (e: PointerEvent) => {
      const alvo = (e.target as HTMLElement).closest<HTMLElement>('[data-slot="dialog-content"], [data-slot="sheet-content"][data-side="bottom"]')
      if (!alvo) return
      // só pela faixa da alça (topo da folha), para não atrapalhar a rolagem e os campos
      if (e.clientY - alvo.getBoundingClientRect().top > 32) return
      folha = alvo
      inicioY = e.clientY
      dy = 0
      folha.style.setProperty('transition', 'none', 'important')
    }
    const aoMover = (e: PointerEvent) => {
      if (!folha) return
      dy = Math.max(0, e.clientY - inicioY)
      folha.style.setProperty('translate', `0 ${dy}px`, 'important')
    }
    const aoSoltar = () => {
      if (!folha) return
      const f = folha
      folha = null
      f.style.setProperty('transition', 'translate 200ms ease-out', 'important')
      if (dy > 100) {
        f.style.setProperty('translate', '0 100%', 'important')
        // Esc fecha o modal/sheet do Base UI (mesmo caminho do teclado)
        setTimeout(() => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', bubbles: true })), 120)
      } else {
        f.style.setProperty('translate', '0 0', 'important')
      }
      setTimeout(() => { f.style.removeProperty('translate'); f.style.removeProperty('transition') }, 260)
    }
    document.addEventListener('pointerdown', aoPressionar)
    document.addEventListener('pointermove', aoMover)
    document.addEventListener('pointerup', aoSoltar)
    document.addEventListener('pointercancel', aoSoltar)
    return () => {
      document.removeEventListener('pointerdown', aoPressionar)
      document.removeEventListener('pointermove', aoMover)
      document.removeEventListener('pointerup', aoSoltar)
      document.removeEventListener('pointercancel', aoSoltar)
    }
  }, [])
}

// Relógio da barra de status: hora atual (HH:MM), atualizada a cada 15 s.
function useHora() {
  const formatar = () => new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
  const [hora, setHora] = useState(formatar)
  useEffect(() => { const id = setInterval(() => setHora(formatar()), 15000); return () => clearInterval(id) }, [])
  return hora
}

// Ícones da barra de status, desenhados como os nativos (cor = currentColor).
function IconeSinal() {
  return (
    <svg viewBox="0 0 18 12" className="h-3 w-[18px]" fill="currentColor" aria-hidden="true">
      <rect x="0" y="8" width="3" height="4" rx="0.8" /><rect x="5" y="5.5" width="3" height="6.5" rx="0.8" />
      <rect x="10" y="3" width="3" height="9" rx="0.8" /><rect x="15" y="0" width="3" height="12" rx="0.8" />
    </svg>
  )
}
function IconeWifi() {
  return (
    <svg viewBox="0 0 16 12" className="h-3 w-4" fill="currentColor" aria-hidden="true">
      <path d="M8 2.3c2.4 0 4.6.9 6.2 2.5l1.3-1.4A10.6 10.6 0 0 0 8 .3 10.6 10.6 0 0 0 .5 3.4l1.3 1.4A8.7 8.7 0 0 1 8 2.3Z" />
      <path d="M8 5.8c1.5 0 2.8.6 3.8 1.5l1.3-1.4A7.5 7.5 0 0 0 8 3.8a7.5 7.5 0 0 0-5.1 2.1l1.3 1.4c1-.9 2.3-1.5 3.8-1.5Z" />
      <path d="M8 9.2c.6 0 1.1.2 1.5.6L8 11.4 6.5 9.8c.4-.4.9-.6 1.5-.6Z" />
    </svg>
  )
}
function IconeBateria({ nivel }: { nivel: number }) {
  return (
    <svg viewBox="0 0 27 13" className="h-[13px] w-[27px]" aria-hidden="true">
      <rect x="0.5" y="0.5" width="23" height="12" rx="3.5" fill="none" stroke="currentColor" strokeOpacity="0.4" />
      <rect x="2" y="2" width={20 * nivel} height="9" rx="2" fill="currentColor" />
      <path d="M25 4.5v4a2 2 0 0 0 0-4Z" fill="currentColor" fillOpacity="0.4" />
    </svg>
  )
}

// ---- Fundo sólido e contraste automático da barra de status ----
type Rgb = [number, number, number]
type Rgba = [number, number, number, number]
function lerCor(valor: string): Rgba | null {
  const m = valor.match(/rgba?\(([^)]+)\)/)
  if (!m) return null
  const [r, g, b, a = '1'] = m[1].split(/[\s,/]+/).filter(Boolean)
  return [Number(r), Number(g), Number(b), Number(a)]
}
function corDoElemento(el: Element): Rgba | null {
  const estilo = getComputedStyle(el)
  // degradê: usa a primeira cor dele como camada opaca
  const degrade = estilo.backgroundImage.includes('gradient') ? lerCor(estilo.backgroundImage) : null
  const cor = degrade ? ([degrade[0], degrade[1], degrade[2], 1] as Rgba) : lerCor(estilo.backgroundColor)
  return cor && cor[3] > 0.02 ? cor : null
}
// Compõe as camadas (de cima para baixo) sobre uma base, até achar uma opaca.
function compor(elementos: Element[], base: Rgb): Rgb {
  const camadas: Rgba[] = []
  for (const el of elementos) {
    const cor = corDoElemento(el)
    if (!cor) continue
    camadas.push(cor)
    if (cor[3] >= 0.98) break
  }
  let r = base
  for (let i = camadas.length - 1; i >= 0; i--) {
    const [cr, cg, cb, a] = camadas[i]
    r = [cr * a + r[0] * (1 - a), cg * a + r[1] * (1 - a), cb * a + r[2] * (1 - a)]
  }
  return r
}
// Luminância relativa (WCAG): texto preto quando dá mais contraste que branco.
function ehClaro([r, g, b]: Rgb) {
  const canal = (c: number) => { const v = c / 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 }
  const l = 0.2126 * canal(r) + 0.7152 * canal(g) + 0.0722 * canal(b)
  return (l + 0.05) / 0.05 >= 1.05 / (l + 0.05)
}
const ehSobreposicao = (el: Element) => el.matches('[data-slot$="-overlay"]')
// A página está rolada no ponto? (algum contêiner acima do elemento, ou o documento, fora do início)
function rolado(el: Element | undefined) {
  if ((document.scrollingElement?.scrollTop ?? 0) > 1) return true
  for (let p = el?.parentElement; p; p = p.parentElement) if (p.scrollTop > 1) return true
  return false
}

// A barra de status tem fundo SÓLIDO na cor do topo da tela (lida logo abaixo dela, junto à borda, quando a tela está
// no início) e texto em contraste. Ao rolar, mantém essa cor: o conteúdo passa por baixo do fundo opaco sem aparecer.
// Com modal aberto, escurece junto com a tela (o fundo escurecido do modal é composto por cima).
function useCorBarraStatus() {
  useEffect(() => {
    const html = document.documentElement
    let quadro = 0
    let corTopo: Rgb | null = null
    let ultima = ''
    const medir = () => {
      quadro = 0
      const altura = parseFloat(getComputedStyle(html).getPropertyValue('--safe-top')) || 44
      const pilha = document.elementsFromPoint(4, altura + 1).filter((el) => !el.closest('[data-mobile-status-bar], [data-mobile-keyboard]'))
      const sobreposicoes = pilha.filter(ehSobreposicao)
      const pagina = pilha.filter((el) => !ehSobreposicao(el) && !sobreposicoes.some((o) => o.contains(el)))
      // abaixo de um modal aberto, a "página" é o próprio modal/sheet: só a página de verdade conta como topo
      const daPagina = pagina.filter((el) => !el.closest('[data-slot="dialog-content"], [data-slot="sheet-content"], [data-slot="dropdown-menu-content"], [data-slot="select-content"], [data-slot="popover-content"], [data-sonner-toaster]'))
      if (!rolado(daPagina[0]) || !corTopo) corTopo = compor(daPagina, [255, 255, 255])
      const cor = sobreposicoes.length ? compor(sobreposicoes, corTopo) : corTopo
      const chave = cor.map(Math.round).join(',')
      if (chave === ultima) return
      ultima = chave
      html.style.setProperty('--cor-barra-status', `rgb(${chave})`)
      html.dataset.barraStatus = ehClaro(cor) ? 'escura' : 'clara'
    }
    const agendar = () => { if (!quadro) quadro = requestAnimationFrame(medir) }
    // nova tela: lê o topo de novo, mesmo que a tela anterior estivesse rolada
    const novaTela = () => { corTopo = null; agendar() }
    agendar()
    addEventListener('scroll', agendar, true) // capture: pega a rolagem de qualquer contêiner
    addEventListener('resize', agendar)
    addEventListener('hashchange', novaTela)
    const observador = new MutationObserver(agendar)
    observador.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'style', 'data-open', 'data-closed'] })
    const tema = new MutationObserver(novaTela)
    tema.observe(html, { attributes: true, attributeFilter: ['class'] }) // tema claro/escuro
    const temporizador = setInterval(agendar, 800) // animações e transições que não disparam eventos
    return () => {
      cancelAnimationFrame(quadro)
      removeEventListener('scroll', agendar, true)
      removeEventListener('resize', agendar)
      removeEventListener('hashchange', novaTela)
      observador.disconnect()
      tema.disconnect()
      clearInterval(temporizador)
      html.style.removeProperty('--cor-barra-status')
      delete html.dataset.barraStatus
    }
  }, [])
}

export function MobileDevice() {
  useArrastarParaFechar()
  useCorBarraStatus()
  const hora = useHora()
  // Celular de verdade: o aparelho já tem barra de status, indicador de início e teclado.
  if (aparelhoReal) return null
  return (
    <>
      {/* Barra de status do sistema (44px): a única parte da casca no topo, igual em qualquer projeto. Fixa, fundo sólido e opaco
          na cor do topo da tela (--cor-barra-status) e sem receber toque. Hora à esquerda, câmera no centro, sinal, wi-fi e
          bateria à direita; texto #FFF sobre topo escuro e #000 sobre topo claro. */}
      <div data-mobile-status-bar aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[70] grid h-[var(--safe-top)] w-full grid-cols-[1fr_auto_1fr] items-center px-6 opacity-100">
        <span className="text-[15px] leading-none font-semibold tracking-tight tabular-nums">{hora}</span>
        <span className="h-[26px] w-[92px] rounded-full bg-black" />
        <span className="flex items-center justify-end gap-1.5">
          <span className="flex items-center gap-0.5"><IconeSinal /><span className="text-[11px] leading-none font-bold">5G</span></span>
          <IconeWifi />
          <IconeBateria nivel={0.8} />
        </span>
      </div>
      <MobileVirtualKeyboard />
      <div data-mobile-home-indicator aria-hidden="true" className="pointer-events-none fixed inset-x-0 bottom-0 z-[70] flex h-[var(--safe-bottom)] items-center justify-center">
        <span className="h-1 w-[108px] rounded-full" />
      </div>
    </>
  )
}
