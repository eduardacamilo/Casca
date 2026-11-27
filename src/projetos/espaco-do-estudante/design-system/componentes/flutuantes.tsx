import type { ReactElement, ReactNode } from 'react'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { cn } from '@/lib/utils'

// Elementos flutuantes do EducaUI:
//   Fab   = Buttons → FAB_Small (Small 40, Medium 56, Large 96) e FAB_Small_Label (Extended, 56px, raio 16):
//           primária (cor principal), secundária #E6136E, terciária #C85134 ou superfície (branca com ícone na cor principal).
//   DicaRica = Tooltips → Tooltip (EducaUI: Primary Container, raio 8, título e descrição brancos, com seta) e
//           Rich Tooltip (M3: Surface Container #EDEFF1, raio 12, subtítulo 14/20 Medium, texto e ação).

const coresFab = {
  primaria: 'bg-primary text-white',
  secundaria: 'bg-[#E6136E] text-white',
  terciaria: 'bg-[#C85134] text-white',
  superficie: 'bg-[#F8FAFC] text-primary',
} as const
const tamanhosFab = { pequeno: 'size-10 rounded-xl [&_svg]:size-6', medio: 'size-14 rounded-2xl [&_svg]:size-6', grande: 'size-24 rounded-[28px] [&_svg]:size-9' } as const

export function Fab({ icone, rotulo, onClick, hierarquia = 'primaria', tamanho = 'medio', estendido, className }: {
  icone: ReactNode
  /** Rótulo: aparece no Extended FAB e vira aria-label no FAB só de ícone. */
  rotulo: string
  onClick?: () => void
  hierarquia?: keyof typeof coresFab
  tamanho?: keyof typeof tamanhosFab
  /** Extended FAB: ícone + rótulo (56px, raio 16). */
  estendido?: boolean
  className?: string
}) {
  const sombra = 'shadow-[0_1px_3px_0_rgb(0_0_0/0.3),0_4px_8px_3px_rgb(0_0_0/0.15)] hover:shadow-[0_2px_3px_0_rgb(0_0_0/0.3),0_6px_10px_4px_rgb(0_0_0/0.15)]'
  if (estendido) return <button type="button" onClick={onClick} className={cn('inline-flex h-14 items-center gap-3 rounded-2xl pr-5 pl-4 text-sm leading-5 font-medium transition-[box-shadow,transform] active:scale-95 [&_svg]:size-6', coresFab[hierarquia], sombra, className)}>{icone}{rotulo}</button>
  return <button type="button" aria-label={rotulo} title={rotulo} onClick={onClick} className={cn('grid place-items-center transition-[box-shadow,transform] active:scale-95', coresFab[hierarquia], tamanhosFab[tamanho], sombra, className)}>{icone}</button>
}

export function DicaRica({ children, titulo, descricao, acao, estilo = 'destaque', lado = 'bottom' }: {
  /** Elemento que abre a dica ao clicar ou tocar (ex.: um botão de ícone de informação). */
  children: ReactElement
  titulo?: string
  descricao: ReactNode
  acao?: ReactNode
  /** destaque: azul do EducaUI (Primary Container); superficie: Rich Tooltip do M3. */
  estilo?: 'destaque' | 'superficie'
  lado?: 'top' | 'bottom' | 'left' | 'right'
}) {
  const destaque = estilo === 'destaque'
  return <Popover>
    <PopoverTrigger render={children} />
    <PopoverContent side={lado} sideOffset={8} className={cn('w-80 max-w-[calc(100vw-32px)] gap-1 border-0 p-3 ring-0', destaque ? 'rounded-lg bg-[var(--edu-p-700)] text-white shadow-[0_1px_3px_1px_rgb(0_0_0/0.15)]' : 'rounded-xl bg-[#EDEFF1] px-4 pt-3 pb-2 text-[#444655] shadow-[0_1px_2px_rgb(0_0_0/0.3),0_2px_6px_2px_rgb(0_0_0/0.15)]')}>
      {titulo && <p className={cn('text-sm leading-5', destaque ? 'font-normal' : 'font-medium')}>{titulo}</p>}
      <div className="text-sm leading-5">{descricao}</div>
      {acao && <div className="-ml-2 pt-2">{acao}</div>}
    </PopoverContent>
  </Popover>
}
