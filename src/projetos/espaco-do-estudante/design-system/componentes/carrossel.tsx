import { Children, useRef, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

// Carrossel do EducaUI (Figma Carousel e Dots_Slide): itens com raio 28px, espaço de 8px, rolagem horizontal com encaixe.
//   layout "multiplo" (Multi-browse/Uncontained): vários itens à vista, o último cortado na borda.
//   layout "destaque" (Hero / Center-aligned hero): um item grande e a ponta do próximo.
// PontosSlide: indicador de página com pontos de 6px (Secondary #F86EAB ativo, #F9E0F1 inativos; escuro: branco e #8B8B97).

export function PontosSlide({ total, atual, escuro, onSelect }: { total: number; atual: number; escuro?: boolean; onSelect?: (i: number) => void }) {
  return <div role="tablist" aria-label="Páginas" className="flex items-center justify-center gap-1">
    {Array.from({ length: total }, (_, i) => <button key={i} type="button" role="tab" aria-selected={i === atual} aria-label={`Página ${i + 1} de ${total}`} onClick={() => onSelect?.(i)}
      className={cn('size-1.5 rounded-full transition-colors', i === atual ? (escuro ? 'bg-white' : 'bg-[#F86EAB]') : (escuro ? 'bg-[#8B8B97]' : 'bg-[#F9E0F1]'))} />)}
  </div>
}

export function Carrossel({ children, layout = 'multiplo', larguraItem, altura = 205, pontos, rotulo = 'Carrossel', className }: {
  children: ReactNode
  layout?: 'multiplo' | 'destaque'
  /** Largura de cada item em px (padrão: 184 no múltiplo; 85% da largura no destaque). */
  larguraItem?: number
  altura?: number
  /** Mostra os pontos de página abaixo. */
  pontos?: boolean
  rotulo?: string
  className?: string
}) {
  const trilho = useRef<HTMLDivElement>(null)
  const itens = Children.toArray(children)
  const [atual, setAtual] = useState(0)
  const largura = larguraItem ? `${larguraItem}px` : layout === 'destaque' ? '85%' : '184px'
  const aoRolar = () => {
    const el = trilho.current
    if (!el) return
    const filho = el.children[0] as HTMLElement | undefined
    const passo = (filho?.offsetWidth ?? 1) + 8
    setAtual(Math.min(itens.length - 1, Math.round(el.scrollLeft / passo)))
  }
  const irPara = (i: number) => {
    const el = trilho.current
    const alvo = el?.children[i] as HTMLElement | undefined
    if (el && alvo) el.scrollTo({ left: alvo.offsetLeft - el.offsetLeft - 16, behavior: 'smooth' })
  }
  return <div role="region" aria-roledescription="carrossel" aria-label={rotulo} className={cn('space-y-3', className)}>
    <div ref={trilho} onScroll={aoRolar} className="flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 py-2 [scrollbar-width:none]">
      {itens.map((item, i) => <div key={i} role="group" aria-roledescription="item" aria-label={`${i + 1} de ${itens.length}`} className="shrink-0 snap-start overflow-hidden rounded-[28px] bg-[#E1E3E5]" style={{ width: largura, height: altura }}>{item}</div>)}
    </div>
    {pontos && itens.length > 1 && <PontosSlide total={itens.length} atual={atual} onSelect={irPara} />}
  </div>
}
