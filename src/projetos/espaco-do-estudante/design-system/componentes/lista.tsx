import type { ReactNode } from 'react'
import { ChevronRight } from '@/components/icons'
import { cn } from '@/lib/utils'

// Item de lista M3 do EducaUI (Figma Lists → List item: 0 / -2 / -4 Density).
// Altura mínima por número de linhas: 1 linha 56px, 2 linhas 72px, 3 linhas 88px+ (densidade -2 tira 8px; -4 tira 16px).
// Texto: linha superior 12/16 Medium, título 16/24 Regular (#15161F), apoio 14/20 (#444655). Padding 16px nas laterais.
// Início: ícone 24px (#444655), avatar 40px, imagem 56px, Checkbox, Radio ou Switch. Fim: ícone, controle, selo ou texto curto.
export type ItemListaProps = {
  titulo: ReactNode
  linhaSuperior?: ReactNode
  apoio?: ReactNode
  /** Texto curto à direita (Trailing supporting text), ex.: "100+" ou uma data. */
  textoFinal?: ReactNode
  inicio?: ReactNode
  fim?: ReactNode
  /** Seta à direita (Show arrow): o item leva a outra tela. */
  seta?: boolean
  divisoria?: boolean
  densidade?: 0 | -2 | -4
  /** Com onClick ou href, o item inteiro é clicável (camada de estado no hover e no toque). */
  onClick?: () => void
  href?: string
  selecionado?: boolean
  desativado?: boolean
  className?: string
}

const altura = { 1: 56, 2: 72, 3: 88 } as const

export function ItemLista({ titulo, linhaSuperior, apoio, textoFinal, inicio, fim, seta, divisoria, densidade = 0, onClick, href, selecionado, desativado, className }: ItemListaProps) {
  const linhas = (linhaSuperior && apoio ? 3 : linhaSuperior || apoio ? 2 : 1) as 1 | 2 | 3
  const minimo = altura[linhas] + densidade * 4
  const clicavel = !!(onClick || href) && !desativado
  const conteudo = <>
    {inicio && <span className={cn('flex shrink-0 text-[#444655] [&>svg]:size-6', linhas === 3 ? 'self-start pt-0.5' : 'items-center')}>{inicio}</span>}
    <span className="min-w-0 flex-1 text-left">
      {linhaSuperior && <span className="block truncate text-xs leading-4 font-medium text-[#444655]">{linhaSuperior}</span>}
      <span className="block truncate text-base leading-6 text-[#15161F]">{titulo}</span>
      {apoio && <span className={cn('block text-sm leading-5 text-[#444655]', linhas === 3 ? 'line-clamp-2' : 'truncate')}>{apoio}</span>}
    </span>
    {textoFinal && <span className="shrink-0 text-xs leading-4 font-medium text-[#444655]">{textoFinal}</span>}
    {fim && <span className="flex shrink-0 items-center text-[#444655] [&>svg]:size-6">{fim}</span>}
    {seta && <ChevronRight className="size-6 shrink-0 text-[#444655]" aria-hidden />}
  </>
  const classes = cn('relative flex w-full items-center gap-4 px-4', linhas === 3 ? 'py-3' : 'py-2',
    divisoria && 'border-b border-[#E1E7F8]',
    clicavel && 'cursor-pointer transition-colors hover:bg-[#15161F]/[0.08] active:bg-[#15161F]/[0.10] focus-visible:bg-[#15161F]/[0.10] focus-visible:outline-none',
    selecionado && 'bg-[var(--edu-p-100)]', desativado && 'opacity-40', className)
  const estilo = { minHeight: minimo }
  if (href && !desativado) return <a href={href} className={classes} style={estilo} aria-current={selecionado ? 'true' : undefined}>{conteudo}</a>
  if (onClick) return <button type="button" onClick={onClick} disabled={desativado} className={classes} style={estilo} aria-pressed={selecionado}>{conteudo}</button>
  return <div className={classes} style={estilo}>{conteudo}</div>
}

/** Lista de itens (ul), com divisórias opcionais entre os itens. */
export function Lista({ children, className, rotulo }: { children: ReactNode; className?: string; rotulo?: string }) {
  return <ul aria-label={rotulo} className={cn('flex flex-col bg-white', className)}>{children}</ul>
}
export function ItemDaLista(props: ItemListaProps) {
  return <li><ItemLista {...props} /></li>
}
