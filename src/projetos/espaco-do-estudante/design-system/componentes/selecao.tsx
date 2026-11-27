import type { ReactNode } from 'react'
import { Check } from '@/components/icons'
import { cn } from '@/lib/utils'

// Seleção do EducaUI:
//   BotaoSegmentado = Buttons → Button_Segmented_IconGroup / Button_Item_Segmented_Icon: 2 a 5 segmentos em pílula,
//                     contorno Outline Variant, selecionado na cor principal a 16% com check; 48px (padrão) ou 40px (small).
//   Deslizante / DeslizanteIntervalo = Sliders → Continuous, Discrete e Range Selection: trilho de 16px (ativo Secondary
//                     #F86EAB, inativo #F9E0F1), alça de 24px e pontos de passo na cor principal. Usa <input type="range">
//                     por baixo, para teclado e leitor de tela.

export type Segmento = { id: string; rotulo: string; icone?: ReactNode }

export function BotaoSegmentado({ segmentos, valor, onChange, multiplo, pequeno, rotulo, className }: {
  segmentos: Segmento[]
  /** Um id (escolha única) ou vários (multiplo). */
  valor: string | string[]
  onChange: (valor: string | string[]) => void
  multiplo?: boolean
  pequeno?: boolean
  rotulo?: string
  className?: string
}) {
  const selecionados = Array.isArray(valor) ? valor : [valor]
  const alternar = (id: string) => {
    if (!multiplo) return onChange(id)
    onChange(selecionados.includes(id) ? selecionados.filter((x) => x !== id) : [...selecionados, id])
  }
  return <div role={multiplo ? 'group' : 'radiogroup'} aria-label={rotulo} className={cn('inline-flex w-full', className)}>
    {segmentos.map((s) => {
      const ativo = selecionados.includes(s.id)
      return <button key={s.id} type="button" role={multiplo ? undefined : 'radio'} aria-checked={multiplo ? undefined : ativo} aria-pressed={multiplo ? ativo : undefined} onClick={() => alternar(s.id)}
        className={cn('-ml-px flex min-w-0 flex-1 items-center justify-center gap-2 border border-[#E1E7F8] px-3 text-sm leading-5 font-medium text-[#15161F] transition-colors first:ml-0 first:rounded-l-full last:rounded-r-full hover:bg-[#15161F]/[0.04] [&_svg]:size-[18px]',
          pequeno ? 'h-10' : 'h-12', ativo && 'bg-[color-mix(in_srgb,var(--edu-p-600)_16%,transparent)] text-[var(--edu-p-1000)] hover:bg-[color-mix(in_srgb,var(--edu-p-600)_20%,transparent)]')}>
        {ativo ? <Check aria-hidden /> : s.icone}<span className="truncate">{s.rotulo}</span>
      </button>
    })}
  </div>
}

const pct = (v: number, min: number, max: number) => ((v - min) / (max - min)) * 100
const entrada = 'absolute inset-0 h-6 w-full cursor-pointer opacity-0 disabled:cursor-not-allowed'

function Pontos({ min, max, passo }: { min: number; max: number; passo: number }) {
  const n = Math.round((max - min) / passo)
  if (n > 20) return null
  return <>{Array.from({ length: n + 1 }, (_, i) => <span key={i} aria-hidden className="absolute top-1/2 size-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--edu-p-600)]" style={{ left: `calc(12px + (100% - 24px) * ${i / n})` }} />)}</>
}

function Alca({ posicao, desativado }: { posicao: number; desativado?: boolean }) {
  return <span aria-hidden className={cn('pointer-events-none absolute top-1/2 size-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F86EAB] shadow-sm ring-4 ring-transparent transition-[box-shadow] peer-focus-visible:ring-[#F86EAB]/30', desativado && 'bg-[#ABAAB4]')} style={{ left: `calc(12px + (100% - 24px) * ${posicao / 100})` }} />
}

export function Deslizante({ valor, onChange, min = 0, max = 100, passo = 1, pontos, rotulo, desativado, mostrarValor }: {
  valor: number
  onChange: (valor: number) => void
  min?: number
  max?: number
  passo?: number
  /** Mostra os pontos de cada passo (Discrete). */
  pontos?: boolean
  rotulo: string
  desativado?: boolean
  mostrarValor?: boolean
}) {
  const p = pct(valor, min, max)
  return <div className={cn('flex items-center gap-3', desativado && 'opacity-40')}>
    <div className="relative h-6 flex-1">
      <span aria-hidden className="absolute inset-x-0 top-1/2 h-4 -translate-y-1/2 rounded-full bg-[#F9E0F1]" />
      <span aria-hidden className="absolute top-1/2 left-0 h-4 -translate-y-1/2 rounded-full bg-[#F86EAB]" style={{ width: `calc(12px + (100% - 24px) * ${p / 100})` }} />
      {pontos && <Pontos min={min} max={max} passo={passo} />}
      <input type="range" aria-label={rotulo} min={min} max={max} step={passo} value={valor} disabled={desativado} onChange={(event) => onChange(Number(event.target.value))} className={cn('peer', entrada)} />
      <Alca posicao={p} desativado={desativado} />
    </div>
    {mostrarValor && <span className="w-10 text-right text-sm text-[#444655] tabular-nums">{valor}</span>}
  </div>
}

export function DeslizanteIntervalo({ valor, onChange, min = 0, max = 100, passo = 1, rotulo, desativado }: {
  valor: [number, number]
  onChange: (valor: [number, number]) => void
  min?: number
  max?: number
  passo?: number
  rotulo: string
  desativado?: boolean
}) {
  const [a, b] = valor
  const pa = pct(a, min, max), pb = pct(b, min, max)
  return <div className={cn('relative h-6', desativado && 'opacity-40')}>
    <span aria-hidden className="absolute inset-x-0 top-1/2 h-4 -translate-y-1/2 rounded-full bg-[#F9E0F1]" />
    <span aria-hidden className="absolute top-1/2 h-4 -translate-y-1/2 rounded-full bg-[#F86EAB]" style={{ left: `calc(12px + (100% - 24px) * ${pa / 100})`, width: `calc((100% - 24px) * ${(pb - pa) / 100})` }} />
    {/* Dois controles sobrepostos: cada um só recebe o ponteiro na própria alça (ver regra [&::-webkit-slider-thumb]). */}
    <input type="range" aria-label={`${rotulo}: mínimo`} min={min} max={max} step={passo} value={a} disabled={desativado} onChange={(event) => onChange([Math.min(Number(event.target.value), b), b])}
      className={cn('peer pointer-events-none [&::-moz-range-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:pointer-events-auto', entrada)} />
    <Alca posicao={pa} desativado={desativado} />
    <input type="range" aria-label={`${rotulo}: máximo`} min={min} max={max} step={passo} value={b} disabled={desativado} onChange={(event) => onChange([a, Math.max(Number(event.target.value), a)])}
      className={cn('peer pointer-events-none [&::-moz-range-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:pointer-events-auto', entrada)} />
    <Alca posicao={pb} desativado={desativado} />
  </div>
}
