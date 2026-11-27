import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useListScreenState } from '@/journey/list-state-catalog'
import { useScreenState } from '@/journey/screen-state-catalog'

export function ScreenStateSelect({ path, profile, onSelect, contentClassName }: { path: string; profile?: string; onSelect: (path: string) => void; contentClassName?: string }) {
  const detail = useScreenState(path, profile)
  const list = useListScreenState(path, profile)
  const state = detail ?? list
  if (!state || state.options.length < 2) return null

  const selected = state.options.find((option) => option.value === state.value)
  return <div className="min-w-0 shrink-0">
    <Select value={state.value} onValueChange={(value) => {
      const option = state.options.find((item) => item.value === value)
      if (option && option.path !== path) onSelect(option.path)
    }}>
      <SelectTrigger size="sm" aria-label={`Selecionar estado de ${state.entity}`} title={list && !detail ? `Filtra a lista por estado de ${state.entity}` : `Abre outro exemplo de ${state.entity} sem alterar os dados`} className="w-48 max-w-[28vw] sm:w-56">
        <SelectValue>{() => selected?.label ?? state.value}</SelectValue>
      </SelectTrigger>
      <SelectContent align="end" className={contentClassName}>{state.options.map((option) => <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>)}</SelectContent>
    </Select>
  </div>
}
