import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type MensagemStatusProps = {
  autor?: string
  data?: string
  dateTime?: string
  acoes?: ReactNode
  children: ReactNode
  className?: string
}

/** Aviso de status com leitura de mensagem: remetente, conteúdo e envio. */
export function MensagemStatus({ autor, data, dateTime, acoes, children, className }: MensagemStatusProps) {
  return <article data-component="mensagem-status" className={cn('flex min-w-0 flex-wrap items-center gap-5 rounded-lg p-4', className)}>
    <div className="min-w-0 flex-1 space-y-2">
      {autor && <p className="text-sm font-semibold text-foreground">{autor}</p>}
      <div className="space-y-2 text-sm leading-relaxed text-foreground/80">{children}</div>
      {data && <time dateTime={dateTime} className="block text-xs tabular-nums text-muted-foreground">{data}</time>}
    </div>
    {acoes && <div className="flex min-w-44 shrink-0 flex-col gap-2 self-center">{acoes}</div>}
  </article>
}
