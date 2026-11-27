import * as React from 'react'
import { Collapsible as CollapsiblePrimitive } from '@base-ui/react/collapsible'
import { ChevronDown } from '@/components/icons'
import { cn } from '@/lib/utils'
import { SectionHeading } from '@/components/ui/section-heading'
import { Button, buttonVariants } from '@/components/ui/button'

type CollapsibleCardProps = {
  title: React.ReactNode
  children: React.ReactNode
  actions?: React.ReactNode
  triggerPlacement?: 'header' | 'actions'
  defaultOpen?: boolean
  forceOpen?: boolean
  className?: string
}

/** Painel recolhível do design system para agrupar conteúdo relacionado. */
export function CollapsibleCard({ title, children, actions, triggerPlacement = 'header', defaultOpen = false, forceOpen = false, className }: CollapsibleCardProps) {
  const [open, setOpen] = React.useState(defaultOpen)
  const expanded = forceOpen || open
  const toggleLabel = expanded ? 'Recolher detalhes' : 'Expandir detalhes'
  return (
    <CollapsiblePrimitive.Root open={expanded} onOpenChange={setOpen} className={cn('group/collapsible-card overflow-hidden rounded-xl border bg-card', className)}>
      <div className="flex flex-wrap items-center bg-muted/30">
        {triggerPlacement === 'actions' ? <>
          <div className="min-w-48 flex-1 p-5"><SectionHeading as="span">{title}</SectionHeading></div>
          <div className="ml-auto flex flex-wrap items-center justify-end gap-2 px-5 py-3">
            {actions}
            <CollapsiblePrimitive.Trigger data-slot="collapsible-card-trigger" render={<Button type="button" size="icon-sm" variant="outline" aria-label={toggleLabel} tooltip={toggleLabel} />}>
              <ChevronDown aria-hidden="true" className={cn('size-4 transition-transform', expanded && 'rotate-180')} />
            </CollapsiblePrimitive.Trigger>
          </div>
        </> : <>
          <CollapsiblePrimitive.Trigger
            data-slot="collapsible-card-trigger"
            className={cn('group flex min-w-0 cursor-pointer list-none items-center justify-between gap-3 p-5 text-left outline-none transition-colors hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset', actions ? 'min-w-48 flex-1' : 'w-full')}
          >
            <SectionHeading as="span">{title}</SectionHeading>
            <span aria-hidden="true" className={cn(buttonVariants({ variant: 'outline', size: 'icon-sm' }), 'pointer-events-none shrink-0')}>
              <ChevronDown className="size-4 transition-transform group-data-panel-open:rotate-180" />
            </span>
          </CollapsiblePrimitive.Trigger>
          {actions && <div className="flex flex-wrap items-center justify-end gap-2 px-5 py-3">{actions}</div>}
        </>}
      </div>
      <CollapsiblePrimitive.Panel
        data-slot="collapsible-card-panel"
        className="h-[var(--collapsible-panel-height)] overflow-hidden border-t transition-[height] duration-150 ease-out data-ending-style:h-0 data-starting-style:h-0 [&[hidden]:not([hidden='until-found'])]:hidden"
      >
        {children}
      </CollapsiblePrimitive.Panel>
    </CollapsiblePrimitive.Root>
  )
}
