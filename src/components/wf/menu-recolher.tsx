import { PanelLeftClose, PanelLeftOpen } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type MenuRecolherProps = {
  recolhido: boolean
  onAlternar: () => void
  className?: string
}

export function MenuRecolher({ recolhido, onAlternar, className }: MenuRecolherProps) {
  const rotulo = recolhido ? 'Expandir menu' : 'Recolher menu'

  return <Button
    type="button"
    variant="ghost"
    size="icon-sm"
    aria-label={rotulo}
    aria-expanded={!recolhido}
    tooltip={rotulo}
    onClick={onAlternar}
    className={cn('shrink-0 text-muted-foreground hover:text-foreground', className)}
  >
    {recolhido ? <PanelLeftOpen /> : <PanelLeftClose />}
  </Button>
}
