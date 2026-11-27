import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export const sectionHeadingClassName = 'text-secao font-semibold text-foreground'

/** Mesma tipografia para títulos de cards abertos e recolhíveis. */
export function SectionHeading({ as: Heading = 'h2', className, ...props }: HTMLAttributes<HTMLElement> & { as?: 'h2' | 'h3' | 'span' }) {
  return <Heading data-slot="section-heading" className={cn(sectionHeadingClassName, className)} {...props} />
}
