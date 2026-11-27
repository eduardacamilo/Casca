import { useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

// Texto (e-mail, telefone…) copiável ao clicar; a ação é explicada no hover/foco.
// `texto` é o que vai para a área de transferência; `children` é o que aparece (padrão: o próprio texto).
export function CopiaTexto({ texto, rotulo = 'Copiar', children, className }: { texto: string; rotulo?: string; children?: ReactNode; className?: string }) {
  const [copiado, setCopiado] = useState(false)
  if (!texto || texto === '—') return <>{children ?? texto}</>
  return (
    <Tooltip>
      <TooltipTrigger
        render={<button
          type="button"
          data-copiar
          aria-label={`${rotulo}: ${texto}`}
          className={cn('inline cursor-copy rounded text-left hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary', className)}
          onClick={(e) => {
            e.stopPropagation()
            void navigator.clipboard.writeText(texto).then(() => {
              setCopiado(true)
              setTimeout(() => setCopiado(false), 1200)
            }).catch(() => {})
          }}
        />}
      >
        {children ?? texto}
      </TooltipTrigger>
      <TooltipContent>{copiado ? 'Copiado!' : rotulo}</TooltipContent>
    </Tooltip>
  )
}
