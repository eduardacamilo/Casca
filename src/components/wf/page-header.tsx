import { Fragment, useEffect, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Link, useLocation } from 'react-router-dom'
import { ArrowLeft } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { useProfile } from '@/journey/profile'
import { secaoDe } from '@/lib/menu'
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb'

// Toda tela tem breadcrumb: seção do perfil › tela. Telas internas passam `breadcrumb`
// com ancestrais navegáveis; agrupadores visuais do menu não são níveis da navegação.
// breadcrumb: padrão para telas internas. Itens com `to` viram link; o último é a página atual.
//   <PageHeader title="Gestão da proposta" breadcrumb={[{ label: 'Gestão de Contrato', to: '/produtos' }, { label: 'PC-MG-001/2026' }]} />
export type Crumb = { label: string; to?: string }

export function PageHeader({
  title,
  description,
  metadata,
  actions,
  breadcrumb,
  tituloOculto,
  voltarPara,
}: {
  title: React.ReactNode
  description?: string
  metadata?: ReactNode
  actions?: ReactNode
  breadcrumb?: Crumb[]
  tituloOculto?: boolean // só o breadcrumb (sem o título na tela)
  voltarPara?: Crumb // destino da seta de voltar, quando não é o último link do breadcrumb
}) {
  // O breadcrumb vai para a barra superior do AppShell (#topbar-slot).
  const [slot, setSlot] = useState<HTMLElement | null>(null)
  useEffect(() => setSlot(document.getElementById('topbar-slot')), [])
  // Voltar: último item do breadcrumb que tem link.
  const voltar = voltarPara ?? breadcrumb?.filter((c) => c.to).at(-1)
  const { pathname } = useLocation()
  const perfil = useProfile()
  const sec = secaoDe(pathname, perfil)
  // Meu perfil não é de nenhuma seção do menu.
  const area: Crumb[] = pathname.startsWith('/meu-perfil') ? [] : [{ label: sec }]
  // Sem repetir rótulos seguidos quando a seção e a tela têm o mesmo nome.
  const crumbs: Crumb[] = [...area, ...(breadcrumb ?? (typeof title === 'string' ? [{ label: title }] : []))]
    .filter((c, i, xs) => i === 0 || c.label !== xs[i - 1].label || !!c.to)
  const portal = crumbs.length > 0 && slot && createPortal(
        <Breadcrumb>
          <BreadcrumbList>
            {crumbs.map((c, i) => (
              <Fragment key={i}>
                {i > 0 && <BreadcrumbSeparator />}
                <BreadcrumbItem>
                  {c.to ? <BreadcrumbLink className="text-muted-foreground" render={<Link to={c.to} />}>{c.label}</BreadcrumbLink> : <BreadcrumbPage className="text-muted-foreground">{c.label}</BreadcrumbPage>}
                </BreadcrumbItem>
              </Fragment>
            ))}
          </BreadcrumbList>
        </Breadcrumb>,
        slot,
      )
  // Título oculto: só o breadcrumb (nada ocupa espaço na tela)
  if (tituloOculto) return <>{portal}</>
  return (
    <div data-component="page-header" className="space-y-2">
      {portal}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex min-w-0 flex-1 items-start gap-2">
          {voltar && (
            <Button variant="outline" size="icon" className="mt-0.5" aria-label={`Voltar para ${voltar.label}`} render={<Link to={voltar.to!} />}>
              <ArrowLeft />
            </Button>
          )}
          <div className="min-w-0">
          <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          {description && <p className="text-sm text-muted-foreground">{description}</p>}
          {metadata && <div className="mt-2 flex flex-wrap items-center gap-2">{metadata}</div>}
          </div>
        </div>
        {actions && <div className="flex shrink-0 gap-2 self-start">{actions}</div>}
      </div>
    </div>
  )
}
