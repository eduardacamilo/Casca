import type { ReactNode } from 'react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'

type MensagemBalaoProps = {
  autor: string
  data?: string
  lado?: 'recebida' | 'enviada'
  titulo?: ReactNode
  children: ReactNode
  acoes?: ReactNode
  className?: string
}

/** Mensagem de uma pessoa, com identificação e ações separadas do texto. */
export function MensagemBalao({ autor, data, lado = 'recebida', titulo, children, acoes, className }: MensagemBalaoProps) {
  const enviada = lado === 'enviada'
  const partes = autor.trim().split(/\s+/).filter(Boolean)
  const iniciais = [partes[0]?.[0], partes.length > 1 ? partes.at(-1)?.[0] : undefined].join('').toLocaleUpperCase('pt-BR')

  return <article data-component="mensagem-balao" data-lado={lado} className={cn('flex min-w-0 items-start gap-3 text-foreground', enviada && 'flex-row-reverse', className)}>
    <Avatar aria-hidden="true" className="mt-0.5"><AvatarFallback className="bg-muted text-xs font-semibold text-muted-foreground">{iniciais || '?'}</AvatarFallback></Avatar>
    <div className={cn('flex min-w-0 max-w-[min(100%,48rem)] flex-1 flex-col gap-2', enviada ? 'items-end' : 'items-start')}>
      <header className={cn('flex flex-wrap items-baseline gap-x-2 gap-y-1 text-xs', enviada && 'justify-end text-right')}>
        <span className="break-words font-semibold">{autor}</span>
        {data && <span className="text-muted-foreground">{data}</span>}
      </header>
      <div className={cn('relative max-w-full rounded-2xl px-4 py-3 text-sm leading-relaxed before:absolute before:top-3 before:size-3 before:rotate-45 before:content-[\'\']', enviada ? 'rounded-tr-sm bg-accent before:-right-1 before:bg-accent' : 'rounded-tl-sm bg-ds-superficie before:-left-1 before:bg-ds-superficie')}>
        {titulo && <div className="relative mb-1 break-words font-semibold">{titulo}</div>}
        <div className="relative whitespace-pre-wrap break-words [overflow-wrap:anywhere]">{children}</div>
      </div>
      {acoes && <div className="flex w-full flex-wrap items-center justify-end gap-2 pt-1">{acoes}</div>}
    </div>
  </article>
}
