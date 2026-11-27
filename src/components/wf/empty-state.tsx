import type { ReactNode } from 'react'
import { Inbox, type LucideIcon } from '@/components/icons'
import { cn } from '@/lib/utils'
// Estado vazio. `ilustracao` substitui o ícone por uma ilustração do Design System do projeto
// (ex.: <Ilustracao nome="vazio-arquivo" /> no Espaço do Estudante); `semBorda` tira o contorno tracejado.
export function EmptyState({
  icon: Icon = Inbox,
  ilustracao,
  title,
  description,
  action,
  semBorda,
}: {
  icon?: LucideIcon
  ilustracao?: ReactNode
  title: string
  description?: React.ReactNode
  action?: ReactNode
  semBorda?: boolean
}) {
  return (
    <div data-component="empty-state" className={cn('flex flex-col items-center justify-center gap-3 rounded-lg p-10 text-center', !semBorda && 'border border-dashed')}>
      {ilustracao ?? <Icon className="size-8 text-muted-foreground" />}
      <div>
        <p className="font-medium">{title}</p>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </div>
      {action}
    </div>
  )
}
