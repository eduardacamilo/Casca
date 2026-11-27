import { Check } from '@/components/icons'
import { cn } from '@/lib/utils'

// Indicador de etapas (pílulas numeradas) para modais de cadastro em etapas: a atual em destaque, as concluídas com visto.
// Só deixa pular para uma etapa à frente se as anteriores estiverem válidas (`ok`).
export function Etapas<N extends number>({ etapas, atual, ok, onIr, rotuloAria = 'Etapas' }: {
  etapas: [N, string][]; atual: N; ok: Record<N, boolean>; onIr: (n: N) => void; rotuloAria?: string
}) {
  return (
    <nav aria-label={rotuloAria} className="flex flex-wrap items-center gap-2 border-b px-6 py-3">
      {etapas.map(([n, rotulo], i) => (
        <span key={n} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden className="h-px w-6 bg-ds-divisoria" />}
          <button type="button" aria-current={atual === n ? 'step' : undefined} onClick={() => onIr(n)} className={cn('flex items-center gap-2 rounded-full py-1 pr-3 pl-1 text-sm', atual === n ? 'bg-ds-ink font-semibold text-white' : 'text-muted-foreground hover:bg-muted')}>
            <span className={cn('flex size-6 items-center justify-center rounded-full text-xs font-semibold', atual === n ? 'bg-white/20' : ok[n] && n < atual ? 'bg-emerald-100 text-emerald-800' : 'bg-muted')}>{n < atual && ok[n] ? <Check className="size-3.5" /> : n}</span>
            {rotulo}
          </button>
        </span>
      ))}
    </nav>
  )
}
