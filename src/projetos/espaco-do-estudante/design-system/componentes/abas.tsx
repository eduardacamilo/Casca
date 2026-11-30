import { useRef, type KeyboardEvent } from 'react'
import { cn } from '@/lib/utils'

// Abas em pílula do EducaUI (Figma Nav/Tabs → Tab_Nav): filtros e seções no topo das telas do app.
// Inativa: branca com contorno Outline Variant e rótulo na cor principal forte. Ativa: "basico" (Primary Fixed com
// rótulo forte) ou "destaque" (Primary Container com rótulo branco). md 36px (14/20), sm 28px (12/16); rótulo Bold na ativa e Regular nas inativas.
// "aviso" mostra o ponto vermelho de notificação (Badge 6px). Para abas M3 com linha inferior, use Tabs da casca.
export type AbaPilula = { id: string; rotulo: string; aviso?: boolean }

export function AbasPilula({ abas, valor, onChange, tipo = 'basico', tamanho = 'md', rotulo, className }: {
  abas: AbaPilula[]
  valor: string
  onChange: (id: string) => void
  tipo?: 'basico' | 'destaque'
  tamanho?: 'md' | 'sm'
  /** Nome do grupo de abas para leitores de tela. */
  rotulo?: string
  className?: string
}) {
  const lista = useRef<HTMLDivElement>(null)
  const teclado = (event: KeyboardEvent) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    const i = abas.findIndex((aba) => aba.id === valor)
    const proxima = abas[(i + (event.key === 'ArrowRight' ? 1 : -1) + abas.length) % abas.length]
    onChange(proxima.id)
    lista.current?.querySelector<HTMLButtonElement>(`[data-aba="${CSS.escape(proxima.id)}"]`)?.focus()
  }
  return <div ref={lista} role="tablist" aria-label={rotulo} onKeyDown={teclado} className={cn('flex gap-2 overflow-x-auto [scrollbar-width:none]', className)}>
    {abas.map((aba) => {
      const ativa = aba.id === valor
      return <button key={aba.id} type="button" role="tab" data-aba={aba.id} aria-selected={ativa} tabIndex={ativa ? 0 : -1} onClick={() => onChange(aba.id)}
        className={cn('inline-flex shrink-0 items-center gap-1 rounded-full border tracking-[0.3px] whitespace-nowrap transition-colors active:scale-95', ativa ? 'font-bold' : 'font-normal',
          tamanho === 'md' ? 'h-9 px-4 text-sm leading-5' : 'h-7 px-3 text-xs leading-4',
          ativa && tipo === 'destaque' ? 'border-transparent bg-[var(--edu-p-700)] text-white'
            : ativa ? 'border-transparent bg-[var(--edu-p-100)] text-[var(--edu-p-800)]'
            : 'border-[#E1E7F8] bg-white text-[var(--edu-p-800)] hover:bg-[#F2F4F6]')}>
        {aba.rotulo}
        {aba.aviso && <span className="size-1.5 rounded-full bg-[#D41F1F]" aria-label="com novidades" />}
      </button>
    })}
  </div>
}
