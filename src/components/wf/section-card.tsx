import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { SectionHeading } from '@/components/ui/section-heading'

type SectionCardProps = Omit<React.ComponentProps<'section'>, 'title'> & {
  title: ReactNode
  actions?: ReactNode
  headingLevel?: 2 | 3
  variant?: 'default' | 'plain'
}

/** Seção de detalhe sobre o fundo da página, com título e conteúdo no mesmo card. */
export function SectionCard({ title, actions, children, headingLevel = 2, variant = 'default', className, ...props }: SectionCardProps) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3'

  return (
    <section
      data-slot="section-card"
      className={cn('rounded-[20px] bg-card p-5', variant === 'default' && 'border border-ds-linha', className)}
      {...props}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <SectionHeading as={Heading}>{title}</SectionHeading>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </div>
      {children}
    </section>
  )
}
