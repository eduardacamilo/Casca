import { useState } from 'react'
import { ChevronDown, History } from '@/components/icons'
import { auditoriaDe, type Auditoria } from '@/lib/db'
import { cn } from '@/lib/utils'

const dataHora = (iso?: string) => {
  const d = iso ? new Date(iso) : null
  return d && !Number.isNaN(d.getTime()) ? d.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }) : '—'
}

// Auditoria em acordeão (fechado por padrão): quem cadastrou e quem alterou por último, com data e hora.
// Vem do campo `auditoria` que o banco do protótipo grava em todo registro criado ou alterado.
//   <AuditoriaAcordeao registro={dr} />   ou   <AuditoriaAcordeao auditoria={{ criadoPor, criadoEm, alteradoPor, alteradoEm }} />
export function AuditoriaAcordeao({ registro, auditoria, className }: { registro?: unknown; auditoria?: Auditoria; className?: string }) {
  const [aberto, setAberto] = useState(false)
  const a = auditoria ?? auditoriaDe(registro)
  return (
    <div data-component="auditoria" className={cn('self-start rounded-lg border bg-card text-sm', className)}>
      <button type="button" aria-expanded={aberto} onClick={() => setAberto((v) => !v)} className="flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left font-medium">
        <span className="flex items-center gap-2"><History className="size-4 text-muted-foreground" /> Auditoria</span>
        <ChevronDown className={cn('size-4 text-muted-foreground transition-transform', !aberto && '-rotate-90')} />
      </button>
      {aberto && (
        <dl className="grid gap-3 border-t px-3 py-3 sm:grid-cols-2">
          <div>
            <dt className="text-xs text-muted-foreground">Cadastro</dt>
            <dd className="font-medium">{a?.criadoPor ?? '—'}</dd>
            <dd className="text-xs tabular-nums text-muted-foreground">{dataHora(a?.criadoEm)}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Última edição</dt>
            <dd className="font-medium">{a?.alteradoPor ?? 'Ainda não editado'}</dd>
            {a?.alteradoPor && <dd className="text-xs tabular-nums text-muted-foreground">{dataHora(a.alteradoEm)}</dd>}
          </div>
        </dl>
      )}
    </div>
  )
}
