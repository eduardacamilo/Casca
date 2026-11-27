import { ArrowRight, CircleCheck, CircleDashed, FlaskConical, MousePointerClick } from '@/components/icons'
import { availabilityLabel, type Step, type StepAvailability } from '@/journeys'
import { cn } from '@/lib/utils'

// Detalhe da etapa atual no painel de Jornadas da casca (trazido da Casca do Optimiz.ai): o que a tela mostra,
// o que dá para fazer, o que acontece depois e se a etapa já funciona no protótipo. Genérico: lê só os tipos de src/journeys.ts.

const availabilityStyle: Record<StepAvailability, { icon: typeof CircleCheck; className: string }> = {
  implementado: { icon: CircleCheck, className: 'border-emerald-400/40 bg-emerald-400/10 text-emerald-300' },
  simulado: { icon: FlaskConical, className: 'border-sky-400/40 bg-sky-400/10 text-sky-300' },
  previsto: { icon: CircleDashed, className: 'border-amber-400/50 bg-amber-400/10 text-amber-300' },
}

export function AvailabilityBadge({ value }: { value?: StepAvailability }) {
  if (!value) return null
  const { icon: Icon, className } = availabilityStyle[value]
  return <span className={cn('inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium', className)}><Icon className="size-3" />{availabilityLabel[value]}</span>
}

export function StepDetail({ step, index, total }: { step: Step; index: number; total: number }) {
  return (
    <section aria-label={`Etapa ${index + 1}: ${step.title}`} className="space-y-2 rounded-lg border border-white/10 bg-white/5 p-2.5 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-1.5">
        <span className="text-[10px] font-semibold tracking-wide text-muted-foreground uppercase">Etapa {index + 1} de {total}</span>
        <AvailabilityBadge value={step.availability} />
      </div>
      <h4 className="text-sm font-semibold leading-snug">{step.title}</h4>
      {step.note && <p className="leading-relaxed text-foreground/85">{step.note}</p>}
      {step.action && <p className="flex gap-1.5 leading-relaxed"><MousePointerClick className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" /><span><span className="font-medium">O que fazer: </span>{step.action}</span></p>}
      {step.result && <p className="flex gap-1.5 leading-relaxed"><ArrowRight className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" /><span><span className="font-medium">O que acontece: </span>{step.result}</span></p>}
      {step.gap && <p className="text-[10px] text-muted-foreground">Parte desta etapa ainda está em definição (lacuna {step.gap}).</p>}
    </section>
  )
}
