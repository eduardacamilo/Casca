import type { LucideIcon } from '@/components/icons'
import { cn } from '@/lib/utils'

// Tons do Design System EducaUI para o ícone (caixa arredondada colorida ao lado do número).
const tons = {
  orange: 'bg-[#E1E7F8] text-[#1932D4]',
  blue: 'bg-[#D6EDFF] text-[#107CD1]',
  green: 'bg-[#D0FFD2] text-[#27862C]',
  red: 'bg-[#FFEBEB] text-[#D41F1F]',
  amber: 'bg-[#FFE8CD] text-[#BB6401]',
  gray: 'bg-[#EDEFF1] text-[#444655]',
}

export function StatCard({ label, value, hint, icon: Icon, tom = 'orange', compacto, quebra }: { label: string; value: string; hint?: string; icon?: LucideIcon; tom?: keyof typeof tons; compacto?: boolean; quebra?: boolean }) {
  return (
    <div data-component="stat-card" className="flex items-center gap-3 rounded-lg border bg-card p-3">
      {Icon && (
        <div className={cn('flex shrink-0 items-center justify-center rounded-lg', 'size-9', tons[tom])}>
          <Icon className="size-4.5" />
        </div>
      )}
      <div className="min-w-0">
        <div className={cn('text-xs text-muted-foreground', !compacto && !quebra && 'truncate')}>{label}</div>
        {/* compacto: para espaços estreitos (ex.: sheets), sem cortar valores longos */}
        <div className={cn('font-bold tabular-nums', compacto ? 'text-lg leading-tight break-words' : 'truncate text-xl leading-tight')}>{value}</div>
        {hint && <div className={cn('text-xs text-muted-foreground', !compacto && !quebra && 'truncate')}>{hint}</div>}
      </div>
    </div>
  )
}
