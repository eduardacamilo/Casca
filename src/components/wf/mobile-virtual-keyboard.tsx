import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowBigUp, ArrowBigUpDash, CornerDownLeft, Delete, Search } from '@/components/icons'
import { cn } from '@/lib/utils'

// Teclado virtual do modo Mobile (casca → Mobile). Simula o teclado do celular dentro da tela do aparelho:
// - abre (sobe da base) ao focar um campo de texto (input de texto, busca, e-mail, número… ou textarea);
// - as teclas inserem os caracteres no campo focado, sem tirar o foco dele (funciona com campos controlados do React);
// - Backspace, Shift (um toque: uma maiúscula; dois toques: caixa alta), 123/ABC, #+=, espaço e tecla de ação;
// - a tecla de ação é "Buscar" em campos de busca, quebra de linha em textarea e "Concluir" nos demais;
// - "Concluir" ou tocar fora do campo recolhe o teclado; ao abrir, a tela rola para o campo não ficar escondido.
// O teclado físico do computador continua funcionando normalmente.

type Campo = HTMLInputElement | HTMLTextAreaElement
type Layout = 'letras' | 'numeros' | 'simbolos'
type Shift = 'off' | 'on' | 'trava'

const TIPOS_TEXTO = new Set(['text', 'search', 'email', 'url', 'tel', 'password', 'number', ''])

function ehCampo(el: Element | null): el is Campo {
  if (el instanceof HTMLTextAreaElement) return !el.readOnly && !el.disabled
  if (el instanceof HTMLInputElement) return TIPOS_TEXTO.has(el.type) && !el.readOnly && !el.disabled
  return false
}

// Altera o valor como o navegador faria, para o onChange dos campos controlados do React receber a mudança.
function definirValor(el: Campo, valor: string) {
  const proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype
  Object.getOwnPropertyDescriptor(proto, 'value')?.set?.call(el, valor)
  el.dispatchEvent(new Event('input', { bubbles: true }))
}

function selecao(el: Campo): [number, number] {
  try {
    if (el.selectionStart != null) return [el.selectionStart, el.selectionEnd ?? el.selectionStart]
  } catch { /* type="number"/"email" não expõem seleção */ }
  return [el.value.length, el.value.length]
}

function posicionar(el: Campo, pos: number) {
  try { el.setSelectionRange(pos, pos) } catch { /* sem seleção nesse tipo de campo */ }
}

function inserir(el: Campo, texto: string) {
  const [ini, fim] = selecao(el)
  if (el.maxLength > 0 && el.value.length - (fim - ini) + texto.length > el.maxLength) return
  definirValor(el, el.value.slice(0, ini) + texto + el.value.slice(fim))
  posicionar(el, ini + texto.length)
}

function apagar(el: Campo) {
  const [ini, fim] = selecao(el)
  if (ini === fim && ini === 0) return
  const de = ini === fim ? ini - 1 : ini
  definirValor(el, el.value.slice(0, de) + el.value.slice(fim))
  posicionar(el, de)
}

// Contêiner com rolagem mais próximo (o conteúdo da tela, não a página inteira).
function rolavel(el: HTMLElement): HTMLElement | null {
  for (let p = el.parentElement; p; p = p.parentElement) {
    const { overflowY } = getComputedStyle(p)
    if ((overflowY === 'auto' || overflowY === 'scroll') && p.scrollHeight >= p.clientHeight) return p
  }
  return document.scrollingElement as HTMLElement | null
}

const LINHAS_LETRAS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm']
const LINHAS_NUMEROS = ['1234567890', '@#$_&-+()/', '*"\':;!?']
const LINHAS_SIMBOLOS = ['~`|•√π÷×¶∆', '£¢€¥^°={}\\', '%©®™✓[]']

function Tecla({ children, onToque, className, rotulo, ativa }: { children: ReactNode; onToque: () => void; className?: string; rotulo?: string; ativa?: boolean }) {
  return (
    <button
      type="button"
      tabIndex={-1}
      aria-label={rotulo}
      aria-pressed={ativa}
      // pointerdown com preventDefault: o campo continua focado enquanto se digita
      onPointerDown={(e) => e.preventDefault()}
      onMouseDown={(e) => e.preventDefault()}
      onClick={onToque}
      className={cn(
        'flex h-[42px] min-w-0 flex-1 select-none items-center justify-center rounded-md bg-white text-[18px] text-[#202124] shadow-[0_1px_0_rgb(0_0_0/0.25)] transition-[transform,background-color] duration-75 active:scale-95 active:bg-[#d2d5da] dark:bg-[#4a4c50] dark:text-[#e8eaed] dark:active:bg-[#5f6368]',
        className,
      )}
    >
      {children}
    </button>
  )
}

export function MobileVirtualKeyboard() {
  const [campo, setCampo] = useState<Campo | null>(null)
  const [layout, setLayout] = useState<Layout>('letras')
  const [shift, setShift] = useState<Shift>('off')
  const teclado = useRef<HTMLDivElement>(null)
  const ultimoShift = useRef(0)
  const espacoExtra = useRef<{ el: HTMLElement; anterior: string } | null>(null)

  // Abre ao focar um campo de texto; recolhe quando o foco sai para fora de um campo.
  useEffect(() => {
    const aoFocar = (e: FocusEvent) => {
      if (!ehCampo(e.target as Element)) return
      const el = e.target as Campo
      setCampo(el)
      setLayout(el instanceof HTMLInputElement && (el.type === 'number' || el.type === 'tel' || el.inputMode === 'numeric' || el.inputMode === 'decimal') ? 'numeros' : 'letras')
      setShift(el.value ? 'off' : 'on') // começa com maiúscula, como no celular
    }
    const aoSair = () => setTimeout(() => { if (!ehCampo(document.activeElement)) setCampo(null) }, 0)
    document.addEventListener('focusin', aoFocar)
    document.addEventListener('focusout', aoSair)
    return () => { document.removeEventListener('focusin', aoFocar); document.removeEventListener('focusout', aoSair) }
  }, [])

  // Ao abrir: dá espaço no fim da área rolável e rola até o campo, para ele ficar acima do teclado.
  useEffect(() => {
    const restaurar = () => {
      if (espacoExtra.current) { espacoExtra.current.el.style.paddingBottom = espacoExtra.current.anterior; espacoExtra.current = null }
    }
    if (!campo) { restaurar(); return }
    const t = setTimeout(() => {
      const altura = teclado.current?.offsetHeight ?? 260
      const area = rolavel(campo)
      if (area && espacoExtra.current?.el !== area) {
        restaurar()
        espacoExtra.current = { el: area, anterior: area.style.paddingBottom }
        area.style.paddingBottom = `${altura}px`
      }
      const r = campo.getBoundingClientRect()
      const limite = innerHeight - altura - 16
      if (r.bottom > limite) area?.scrollBy({ top: r.bottom - limite, behavior: 'smooth' })
      // não deixa o campo atrás da barra de status (a única parte fixa da tela)
      const topo = document.querySelector('[data-mobile-status-bar]')?.getBoundingClientRect().bottom ?? 0
      if (r.top < topo + 8) area?.scrollBy({ top: r.top - topo - 8, behavior: 'smooth' })
    }, 60)
    return () => clearTimeout(t)
  }, [campo])

  const tocarShift = () => {
    const agora = Date.now()
    if (shift === 'on' && agora - ultimoShift.current < 400) setShift('trava')
    else setShift(shift === 'off' ? 'on' : 'off')
    ultimoShift.current = agora
  }

  const digitar = useCallback((c: string) => {
    if (!campo) return
    inserir(campo, layout === 'letras' && shift !== 'off' ? c.toUpperCase() : c)
    if (shift === 'on') setShift('off')
  }, [campo, layout, shift])

  const ehBusca = campo instanceof HTMLInputElement && (campo.type === 'search' || campo.enterKeyHint === 'search')
  const ehTextarea = campo instanceof HTMLTextAreaElement
  const acao = () => {
    if (!campo) return
    if (ehTextarea) { inserir(campo, '\n'); return }
    campo.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', bubbles: true }))
    if (ehBusca && campo.form) campo.form.requestSubmit()
    campo.blur() // Concluir / Buscar recolhe o teclado
  }

  const linhas = layout === 'letras' ? LINHAS_LETRAS : layout === 'numeros' ? LINHAS_NUMEROS : LINHAS_SIMBOLOS
  const maiuscula = layout === 'letras' && shift !== 'off'
  const aberto = !!campo

  return (
    <div
      ref={teclado}
      data-mobile-keyboard
      aria-hidden={!aberto}
      role="group"
      aria-label="Teclado virtual"
      className={cn(
        'fixed inset-x-0 bottom-0 z-[60] select-none bg-[#e8eaed] px-1 pt-2 pb-[calc(0.5rem+var(--safe-bottom,0px))] shadow-[0_-1px_0_rgb(0_0_0/0.08)] transition-transform duration-250 ease-out dark:bg-[#202124]',
        aberto ? 'translate-y-0' : 'pointer-events-none translate-y-full',
      )}
    >
      <div className="flex flex-col gap-2.5">
        {/* linha 1 e 2 */}
        {[0, 1].map((i) => (
          <div key={i} className={cn('flex gap-1.5', layout === 'letras' && i === 1 && 'px-[5%]')}>
            {[...linhas[i]].map((c) => <Tecla key={c} onToque={() => digitar(c)}>{maiuscula ? c.toUpperCase() : c}</Tecla>)}
          </div>
        ))}
        {/* linha 3: shift / #+= · teclas · apagar */}
        <div className="flex gap-1.5">
          {layout === 'letras'
            ? <Tecla rotulo="Maiúsculas" ativa={shift !== 'off'} onToque={tocarShift} className={cn('flex-[1.5] bg-[#c4c7cc] dark:bg-[#3c4043]', shift !== 'off' && 'bg-white dark:bg-[#8ab4f8] dark:text-[#202124]')}>{shift === 'trava' ? <ArrowBigUpDash className="size-5" /> : <ArrowBigUp className={cn('size-5', shift === 'on' && 'fill-current')} />}</Tecla>
            : <Tecla rotulo={layout === 'numeros' ? 'Mais símbolos' : 'Números'} onToque={() => setLayout(layout === 'numeros' ? 'simbolos' : 'numeros')} className="flex-[1.5] bg-[#c4c7cc] text-[14px] dark:bg-[#3c4043]">{layout === 'numeros' ? '=\\<' : '?123'}</Tecla>}
          {[...linhas[2]].map((c) => <Tecla key={c} onToque={() => digitar(c)}>{maiuscula ? c.toUpperCase() : c}</Tecla>)}
          <Tecla rotulo="Apagar" onToque={() => campo && apagar(campo)} className="flex-[1.5] bg-[#c4c7cc] dark:bg-[#3c4043]"><Delete className="size-5" /></Tecla>
        </div>
        {/* linha 4: 123/ABC · vírgula · espaço · ponto · ação */}
        <div className="flex gap-1.5">
          <Tecla rotulo={layout === 'letras' ? 'Números e símbolos' : 'Letras'} onToque={() => setLayout(layout === 'letras' ? 'numeros' : 'letras')} className="flex-[1.5] bg-[#c4c7cc] text-[14px] font-medium dark:bg-[#3c4043]">{layout === 'letras' ? '?123' : 'ABC'}</Tecla>
          <Tecla onToque={() => digitar(',')}>,</Tecla>
          <Tecla rotulo="Espaço" onToque={() => digitar(' ')} className="flex-[5] text-[13px] text-[#5f6368] dark:text-[#9aa0a6]">Português</Tecla>
          <Tecla onToque={() => digitar('.')}>.</Tecla>
          <Tecla rotulo={ehTextarea ? 'Nova linha' : ehBusca ? 'Buscar' : 'Concluir'} onToque={acao} className="flex-[1.5] bg-primary text-[14px] font-medium text-primary-foreground active:bg-primary/80 dark:bg-[#8ab4f8] dark:text-[#202124]">
            {ehTextarea ? <CornerDownLeft className="size-5" /> : ehBusca ? <Search className="size-5" /> : 'Concluir'}
          </Tecla>
        </div>
      </div>
    </div>
  )
}
