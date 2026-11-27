import { useEffect, useRef, type ReactNode } from 'react'
import { ArrowLeft, X } from '@/components/icons'
import { cn } from '@/lib/utils'

// Busca aberta do EducaUI (Figma Search → Search_View full-screen e Search_View_Modal): fundo Surface Container High
// #EAEFF3, voltar à esquerda, campo 16/24, limpar à direita e divisória Outline #757687; os resultados vêm abaixo
// (use ItemLista). Em tela cheia ocupa a tela (72px de cabeçalho); no modo "modal" é um painel com raio 28px.
export function BuscaAberta({ valor, onChange, onFechar, placeholder = 'Buscar', modo = 'tela-cheia', children, vazio, className }: {
  valor: string
  onChange: (valor: string) => void
  onFechar: () => void
  placeholder?: string
  modo?: 'tela-cheia' | 'modal'
  /** Resultados (ex.: <Lista>…</Lista>). */
  children?: ReactNode
  /** Conteúdo quando não há resultados (ex.: EmptyState com a ilustração vazio-busca). */
  vazio?: ReactNode
  className?: string
}) {
  const campo = useRef<HTMLInputElement>(null)
  useEffect(() => { campo.current?.focus() }, [])
  const cheia = modo === 'tela-cheia'
  return <div role="search" className={cn('flex flex-col overflow-hidden bg-[#EAEFF3]', cheia ? 'min-h-full w-full' : 'w-full rounded-[28px]', className)}>
    <div className={cn('flex items-center gap-1 px-1', cheia ? 'h-[72px]' : 'h-14')}>
      <button type="button" aria-label="Voltar" title="Voltar" onClick={onFechar} className="grid size-10 shrink-0 place-items-center rounded-full text-[#15161F] hover:bg-[#15161F]/[0.08] [&_svg]:size-6"><ArrowLeft aria-hidden /></button>
      <input ref={campo} type="search" value={valor} onChange={(event) => onChange(event.target.value)} onKeyDown={(event) => event.key === 'Escape' && onFechar()} placeholder={placeholder} aria-label={placeholder}
        className="h-12 min-w-0 flex-1 bg-transparent text-base leading-6 text-[#15161F] outline-none placeholder:text-[#444655] [&::-webkit-search-cancel-button]:hidden" />
      {valor && <button type="button" aria-label="Limpar busca" title="Limpar" onClick={() => { onChange(''); campo.current?.focus() }} className="grid size-10 shrink-0 place-items-center rounded-full text-[#444655] hover:bg-[#15161F]/[0.08] [&_svg]:size-6"><X aria-hidden /></button>}
    </div>
    <div className="h-px bg-[#757687]" />
    <div className={cn('bg-[#EAEFF3]', cheia && 'flex-1')}>{children ?? vazio}</div>
  </div>
}
