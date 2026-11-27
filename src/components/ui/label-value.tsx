import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type LabelValueProps = {
  label: ReactNode
  value: ReactNode
  className?: string
}

/** Par de informação com rótulo discreto e valor em destaque neutro. */
export function LabelValue({ label, value, className }: LabelValueProps) {
  return (
    <div className={cn('min-w-0', className)}>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-sm font-medium text-foreground">{value}</p>
    </div>
  )
}
