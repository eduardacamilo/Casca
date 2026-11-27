import { useState } from 'react'
import { Check, ChevronDown, Search } from '@/components/icons'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { cn } from '@/lib/utils'

export type OpcaoMulti = { valor: string; rotulo: string }

// Seleção múltipla com busca (padrão do sistema: todo select tem busca). Lista vazia = "todas" (sem filtro).
// Usar dentro de <Campo rotulo="…"> com variant inset, como os demais selects.
export function MultiSelect({ opcoes, valor, onChange, todas, rotuloPlural, className, ariaLabel }: {
  opcoes: OpcaoMulti[]; valor: string[]; onChange: (v: string[]) => void; todas: string; rotuloPlural: string; className?: string; ariaLabel?: string
}) {
  const [busca, setBusca] = useState('')
  const visiveis = opcoes.filter((o) => o.rotulo.toLowerCase().includes(busca.trim().toLowerCase()))
  const todosVisiveis = visiveis.length > 0 && visiveis.every((o) => valor.includes(o.valor))
  const resumo = valor.length === 0 ? todas : valor.length === 1 ? opcoes.find((o) => o.valor === valor[0])?.rotulo ?? valor[0] : `${valor.length} ${rotuloPlural}`
  const alternar = (v: string) => onChange(valor.includes(v) ? valor.filter((x) => x !== v) : [...valor, v])
  return (
    <Popover onOpenChange={(a) => !a && setBusca('')}>
      <PopoverTrigger render={<button type="button" aria-label={ariaLabel ?? todas} className={cn('flex h-12 w-full items-center justify-between gap-2 px-3 pt-[1.125rem] pb-0.5 text-left text-sm', className)} />}>
        <span className={cn('truncate', valor.length === 0 && 'text-muted-foreground')}>{resumo}</span>
        <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
      </PopoverTrigger>
      <PopoverContent align="start" className="w-72 gap-2 p-2">
        <label className="relative block">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input autoFocus aria-label="Buscar" placeholder="Buscar…" className="pl-8" value={busca} onChange={(e) => setBusca(e.target.value)} />
        </label>
        <ul className="max-h-64 overflow-y-auto">
          {visiveis.length > 1 && (
            <li><button type="button" onClick={() => onChange(todosVisiveis ? valor.filter((v) => !visiveis.some((o) => o.valor === v)) : [...new Set([...valor, ...visiveis.map((o) => o.valor)])])} className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm font-medium hover:bg-muted">
              <Checkbox checked={todosVisiveis} tabIndex={-1} aria-hidden /> Selecionar todos ({visiveis.length})
            </button></li>
          )}
          {visiveis.map((o) => (
            <li key={o.valor}><button type="button" aria-pressed={valor.includes(o.valor)} onClick={() => alternar(o.valor)} className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted">
              <Checkbox checked={valor.includes(o.valor)} tabIndex={-1} aria-hidden /> <span className="min-w-0 flex-1 truncate">{o.rotulo}</span>
              {valor.includes(o.valor) && <Check className="size-3.5 text-muted-foreground" />}
            </button></li>
          ))}
          {!visiveis.length && <li className="px-2 py-3 text-center text-sm text-muted-foreground">Nada encontrado.</li>}
        </ul>
        {valor.length > 0 && <button type="button" onClick={() => onChange([])} className="rounded-md px-2 py-1.5 text-left text-xs font-medium text-primary hover:bg-muted">Limpar seleção</button>}
      </PopoverContent>
    </Popover>
  )
}
