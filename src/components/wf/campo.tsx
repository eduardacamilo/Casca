import * as React from 'react'
import { cn } from '@/lib/utils'
import { Req } from './required'

// Campo com rótulo dentro (estilo Airbnb, ver docs/padroes-frontend.md): o controle filho usa variant="inset".
// Sozinho tem contorno próprio; dentro de <CampoGrupo /> o contorno é do grupo. Rótulo longo: reticências + title.
export function Campo({ rotulo, obrigatorio, className, children, onFocus, ...props }: Omit<React.ComponentProps<'label'>, 'children'> & { rotulo: React.ReactNode; obrigatorio?: boolean; children: React.ReactNode }) {
  return (
    <label
      data-slot="campo"
      {...props}
      onFocus={(e) => { arredondarCantosNoGrupo(e.currentTarget); onFocus?.(e) }}
      className={cn('relative grid min-w-0 rounded-campo border border-ds-contorno bg-background focus-within:z-10 focus-within:shadow-[inset_0_0_0_2px_var(--color-ds-ink)]', className)}
    >
      <span title={typeof rotulo === 'string' ? rotulo : undefined} className="pointer-events-none absolute inset-x-3 top-1.25 z-10 truncate text-xs leading-4 text-muted-foreground">
        {rotulo}{obrigatorio && <Req />}
      </span>
      {children}
    </label>
  )
}

// Dentro de <CampoGrupo />, o campo só arredonda os cantos que coincidem com os do grupo,
// para o contorno de foco seguir o formato do grupo (ex.: Início arredonda à esquerda, Fim à direita).
function arredondarCantosNoGrupo(el: HTMLElement) {
  const grupo = el.parentElement
  if (grupo?.dataset.slot !== 'campo-grupo') return
  const c = el.getBoundingClientRect(), g = grupo.getBoundingClientRect(), perto = (a: number, b: number) => Math.abs(a - b) < 3
  const raio = (v: boolean, h: boolean) => (v && h ? 'calc(var(--radius-campo) - 1px)' : '0')
  el.style.borderRadius = [raio(perto(c.top, g.top + 1), perto(c.left, g.left + 1)), raio(perto(c.top, g.top + 1), perto(c.right, g.right - 1)), raio(perto(c.bottom, g.bottom - 1), perto(c.right, g.right - 1)), raio(perto(c.bottom, g.bottom - 1), perto(c.left, g.left + 1))].join(' ')
}

// Campos relacionados num só contorno, com divisórias de 1px (ex.: Início | Fim). Colunas via className (grid-cols-*).
export function CampoGrupo({ className, children, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="campo-grupo"
      {...props}
      className={cn('grid min-w-0 gap-px! overflow-hidden rounded-campo border border-ds-contorno bg-ds-divisoria *:data-[slot=campo]:rounded-none *:data-[slot=campo]:border-0', className)}
    >
      {children}
    </div>
  )
}
