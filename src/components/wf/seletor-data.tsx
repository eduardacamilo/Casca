import { useState } from 'react'
import { CalendarDays, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from '@/components/ui/popover'
import { cn } from '@/lib/utils'

const diasSemana = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb']
const formatoMes = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' })
const formatoDia = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'full' })
const iso = (data: Date) => `${data.getFullYear()}-${String(data.getMonth() + 1).padStart(2, '0')}-${String(data.getDate()).padStart(2, '0')}`
const dataLocal = (valor?: string) => {
  const partes = valor?.match(/^(\d{4})-(\d{2})-(\d{2})$/)
  return partes ? new Date(Number(partes[1]), Number(partes[2]) - 1, Number(partes[3])) : new Date()
}
const mesInicial = (value?: string, min?: string, max?: string) => {
  const base = value || iso(new Date())
  return dataLocal(min && base < min ? min : max && base > max ? max : base)
}

export function SeletorData({ value, min, max, disabled, label, onSelect, open: abertoFora, onOpenChange }: {
  value?: string
  min?: string
  max?: string
  disabled?: boolean
  label?: string
  onSelect: (valor: string) => void
  open?: boolean // controlado de fora (o campo abre o calendário ao ser clicado)
  onOpenChange?: (aberto: boolean) => void
}) {
  const [abertoInterno, setAbertoInterno] = useState(false)
  const open = abertoFora ?? abertoInterno
  const setOpen = (aberto: boolean) => { setAbertoInterno(aberto); onOpenChange?.(aberto) }
  const [mes, setMes] = useState(() => mesInicial(value, min, max))
  const primeiro = new Date(mes.getFullYear(), mes.getMonth(), 1)
  const deslocamento = primeiro.getDay()
  const hoje = iso(new Date())
  const dias = Array.from({ length: 42 }, (_, index) => new Date(mes.getFullYear(), mes.getMonth(), index - deslocamento + 1))
  const podeIr = (meses: number) => {
    const destino = new Date(mes.getFullYear(), mes.getMonth() + meses, 1)
    const fim = iso(new Date(destino.getFullYear(), destino.getMonth() + 1, 0))
    return (!min || fim >= min) && (!max || iso(destino) <= max)
  }
  const navegar = (meses: number) => setMes((atual) => new Date(atual.getFullYear(), atual.getMonth() + meses, 1))
  return <Popover open={open} onOpenChange={(aberto) => {
    if (aberto) setMes(mesInicial(value, min, max))
    setOpen(aberto)
  }}>
    <PopoverTrigger render={<button type="button" disabled={disabled} aria-label={`Abrir calendário${label ? ` de ${label}` : ''}`} title="Escolher data" className="absolute inset-y-0 right-0 flex w-9 items-center justify-center text-muted-foreground hover:text-foreground focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-ds-ink disabled:cursor-not-allowed disabled:opacity-50"><CalendarDays className="size-4" /></button>} />
    <PopoverContent align="end" className="max-h-[var(--available-height)] w-[22.5rem] gap-0 overflow-y-auto rounded-[1rem] border border-outline-variant bg-background p-3 text-foreground shadow-xl">
      <PopoverTitle className="sr-only">Escolher data</PopoverTitle>
      <div className="flex items-center justify-between gap-0.5">
        <Button type="button" size="icon-xs" variant="ghost" aria-label="Ano anterior" disabled={!podeIr(-12)} onClick={() => navegar(-12)}><ChevronsLeft /></Button>
        <Button type="button" size="icon-xs" variant="ghost" aria-label="Mês anterior" disabled={!podeIr(-1)} onClick={() => navegar(-1)}><ChevronLeft /></Button>
        <strong className="min-w-0 flex-1 text-center text-sm font-semibold capitalize">{formatoMes.format(primeiro)}</strong>
        <Button type="button" size="icon-xs" variant="ghost" aria-label="Próximo mês" disabled={!podeIr(1)} onClick={() => navegar(1)}><ChevronRight /></Button>
        <Button type="button" size="icon-xs" variant="ghost" aria-label="Próximo ano" disabled={!podeIr(12)} onClick={() => navegar(12)}><ChevronsRight /></Button>
      </div>
      <div className="mt-3 grid grid-cols-7 gap-1 text-center" aria-hidden="true">{diasSemana.map((dia, index) => <span key={index} className="py-1 text-[11px] font-medium text-muted-foreground">{dia}</span>)}</div>
      <div className="grid grid-cols-7 gap-1" role="group" aria-label={`Calendário de ${formatoMes.format(primeiro)}`}>
        {dias.map((data) => {
          const valor = iso(data)
          const selecionado = valor === value
          const fora = data.getMonth() !== mes.getMonth()
          const indisponivel = (!!min && valor < min) || (!!max && valor > max)
          return <button key={valor} type="button" aria-label={formatoDia.format(data)} aria-pressed={selecionado} aria-current={valor === hoje ? 'date' : undefined} disabled={indisponivel} className={cn('flex size-10 items-center justify-center justify-self-center rounded-full text-sm transition-colors hover:bg-ds-superficie focus-visible:outline-2 focus-visible:outline-ds-ink disabled:cursor-not-allowed disabled:opacity-30', fora && 'text-muted-foreground/60', valor === hoje && !selecionado && 'ring-1 ring-inset ring-ds-ink', selecionado && 'bg-ds-ink font-semibold text-white hover:bg-ds-ink')} onClick={() => { onSelect(valor); setOpen(false) }}>{data.getDate()}</button>
        })}
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-ds-divisoria pt-2">
        <span className="text-xs text-muted-foreground">Selecione o dia</span>
        <Button type="button" size="xs" variant="outline" disabled={(!!min && hoje < min) || (!!max && hoje > max)} onClick={() => { onSelect(hoje); setOpen(false) }}>Hoje</Button>
      </div>
    </PopoverContent>
  </Popover>
}
