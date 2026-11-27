import { useState } from 'react'
import { ChevronDown } from '@/components/icons'
import { cn } from '@/lib/utils'

// Acordeão simples (um item que abre e fecha), no mesmo visual da Auditoria. Reutilizável em qualquer tela.
export function Acordeao({ titulo, children, abertoInicial = false, className }: { titulo: React.ReactNode; children: React.ReactNode; abertoInicial?: boolean; className?: string }) {
  const [aberto, setAberto] = useState(abertoInicial)
  return (
    <div className={cn('rounded-lg border bg-card text-sm', className)}>
      <button type="button" aria-expanded={aberto} onClick={() => setAberto((v) => !v)} className="flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left font-medium">
        <span>{titulo}</span>
        <ChevronDown className={cn('size-4 shrink-0 text-muted-foreground transition-transform', !aberto && '-rotate-90')} />
      </button>
      {aberto && <div className="space-y-2 border-t px-3 py-3 text-muted-foreground">{children}</div>}
    </div>
  )
}
