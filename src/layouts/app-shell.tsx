import { perfilPode } from '@/journey/profiles'
import { definirAutor } from '@/lib/db'
import { useState } from 'react'
import type React from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  useSidebar,
} from '@/components/ui/sidebar'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { screens } from '@/screens'
import { ChevronDown, Moon, Sun, Menu } from '@/components/icons'
import { useTheme } from 'next-themes'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { BuscaRapida } from '@/components/wf/busca-rapida'
import { MenuRecolher } from '@/components/wf/menu-recolher'
import { LogoWordmark } from '@/components/wf/logo-wordmark'
import { CarregandoTela, useCarregandoTela } from '@/components/wf/carregando'
import { BarreiraErro } from '@/components/wf/erro'
import { useProfile } from '@/journey/profile'
import { profileOf } from '@/journey/profiles'
import { cn } from '@/lib/utils'
import { secaoDe, secoes, subgrupoDe, subgrupos, tituloTela } from '@/lib/menu'
import { useIsMobile } from '@/hooks/use-mobile'

// Modo mobile: barra de abas fixa na base, com as primeiras telas do menu e "Menu" (abre a gaveta com o menu completo).
// Usa as mesmas telas de src/screens.ts; não é um menu próprio.
function BarraAbasMobile({ itens, ativo }: { itens: typeof screens; ativo?: string }) {
  const { openMobile, setOpenMobile } = useSidebar()
  const abas = itens.slice(0, 4)
  const classe = 'flex min-h-11 min-w-0 flex-1 flex-col items-center justify-center gap-1 px-1 text-[11px] leading-4 font-medium'
  return (
    <nav aria-label="Navegação principal" className="fixed inset-x-0 bottom-0 z-40 flex border-t border-outline-variant bg-background/80 pb-[var(--safe-bottom)] backdrop-blur-[25px]">
      {abas.map((s) => {
        const Icone = s.icon
        const atual = s.path === ativo && !openMobile
        return (
          <Link key={s.path} to={s.path} onClick={() => setOpenMobile(false)} aria-current={atual ? 'page' : undefined} className={cn(classe, 'h-14', atual ? 'text-primary' : 'text-muted-foreground')}>
            <Icone className="size-6 shrink-0" /><span className="w-full truncate text-center">{s.title}</span>
          </Link>
        )
      })}
      <button type="button" onClick={() => setOpenMobile(!openMobile)} aria-expanded={openMobile} className={cn(classe, 'h-14', openMobile ? 'text-primary' : 'text-muted-foreground')}>
        <Menu className="size-6 shrink-0" /><span>Menu</span>
      </button>
    </nav>
  )
}

export function AppShell() {
  const { pathname } = useLocation()
  const carregando = useCarregandoTela()
  // Menu e avatar seguem o perfil ativo na casca (fora dela, mostra tudo).
  const perfil = useProfile()
  const isMobile = useIsMobile()
  const { resolvedTheme, setTheme } = useTheme() // tema claro/escuro (lembrado no navegador)
  const [menuAberto, setMenuAberto] = useState(true)
  const menuCompacto = !menuAberto && !isMobile
  const noMenu = screens.filter((s) => !s.hidden && (!perfil || perfilPode(s.profiles, perfil)))
  const perfilInfo = profileOf(perfil)
  const user = perfilInfo.user ?? { nome: 'Visitante', email: 'visitante@example.com' }
  definirAutor(user.nome, { email: user.email, perfil, dr: '' }) // auditoria: quem cria/altera registros
  // Só um item ativo: o de caminho mais longo (ex.: /portfolio/aprovacoes não marca também /portfolio)
  const casa = (path: string) => pathname === path || pathname.startsWith(path + '/')
  const ativo = noMenu.filter((s) => casa(s.path)).sort((a, b) => b.path.length - a.path.length)[0]?.path
  // Grupos do menu: Painel solto (sem rótulo) e um por organizador; com mais de um setor, o rótulo leva o setor.
  const setores = secoes
    .map((sec) => ({ sec, itens: noMenu.filter((s) => secaoDe(s.path, perfil) === sec) }))
    .filter((x) => x.itens.length)
  const grupos = setores.flatMap(({ sec, itens }) =>
    ['', ...(subgrupos[sec] ?? []).map(([n]) => n)]
      .map((n) => ({ n, lista: itens.filter((s) => subgrupoDe(sec, s.path) === n) }))
      .filter((g) => g.lista.length)
      .map((g) => ({ key: `${sec}-${g.n}`, sec, rotulo: g.n, lista: g.lista })),
  )
  // Cada grupo começa fechado e mantém sua abertura ao navegar entre as telas.
  const [gruposAbertos, setGruposAbertos] = useState<Set<string>>(() => new Set())
  const alternarGrupo = (key: string) => setGruposAbertos((atuais) => {
    const proximos = new Set(atuais)
    if (proximos.has(key)) proximos.delete(key)
    else proximos.add(key)
    return proximos
  })
  const iniciais = user.nome.split(' ').map((p) => p[0]).slice(0, 2).join('')

  return (
    <SidebarProvider open={menuAberto} onOpenChange={setMenuAberto} style={{ '--sidebar-width': '16.2rem' } as React.CSSProperties}>
      <Sidebar variant="floating" collapsible="icon">
        <SidebarHeader className={cn('flex-row items-center pt-0.5 pb-4', menuCompacto ? 'justify-center px-0' : 'justify-between pr-2 pl-3')}>
          {!menuCompacto && <LogoWordmark />}
          <MenuRecolher recolhido={menuCompacto} onAlternar={() => setMenuAberto((aberto) => !aberto)} className="hidden md:inline-flex" />
        </SidebarHeader>
        <div className={cn('mx-2 mb-3', menuCompacto && 'mx-1 flex justify-center')}>
          <BuscaRapida telas={noMenu.map((s) => s.path)} compacto={menuCompacto} />
        </div>
        <SidebarContent>
          {grupos.map(({ key, sec, rotulo, lista }, idx) => {
            const aberto = menuCompacto || !rotulo || gruposAbertos.has(key)
            // Com mais de um setor: o setor vira um título e os grupos mostram só o próprio nome (sem repetir o setor)
            const tituloSetor = setores.length > 1 && !menuCompacto && (idx === 0 || grupos[idx - 1].sec !== sec) ? sec : null
            return (
              <div key={key}>
              {tituloSetor && <div className="px-1 pt-3 pb-0.5 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">{tituloSetor}</div>}
              <SidebarGroup className="py-1">
                {rotulo && !menuCompacto && (
                  <SidebarGroupLabel render={<button type="button" aria-expanded={aberto} onClick={() => alternarGrupo(key)} className="h-auto min-h-8 w-full cursor-pointer justify-between gap-2 py-1.5 pl-1 text-left text-sm font-semibold hover:text-sidebar-foreground" />}>
                    <span className="min-w-0 flex-1 text-left">{rotulo}</span>
                    <ChevronDown className={cn('size-4 shrink-0 transition-transform', !aberto && '-rotate-90')} />
                  </SidebarGroupLabel>
                )}
                {aberto && (
                  <SidebarGroupContent>
                    {/* Itens de uma área ligados ao rótulo (pai) por linhas em árvore */}
                    <SidebarMenu className={menuCompacto ? 'w-full' : rotulo ? 'menu-arvore' : '-ml-2 w-[calc(100%+0.5rem)]'}>
                      {lista.map((s) => (
                        <SidebarMenuItem key={s.path}>
                          <SidebarMenuButton isActive={s.path === ativo} tooltip={tituloTela(s.path, s.title, perfil)} aria-label={tituloTela(s.path, s.title, perfil)} render={<Link to={s.path} />}>
                            <s.icon />
                            <span>{tituloTela(s.path, s.title, perfil)}</span>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenu>
                  </SidebarGroupContent>
                )}
              </SidebarGroup>
              </div>
            )
          })}
        </SidebarContent>
      </Sidebar>
      <SidebarInset className="min-w-0 md:border-l md:border-ds-divisoria">
        {/* Some quando não há breadcrumb nem botão de reabrir o menu */}
        {/* Barra superior da casca (breadcrumb e conta), só no desktop. No modo mobile a casca não tem cabeçalho de app:
            o topo é do próprio projeto (PageHeader), abaixo da barra de status do aparelho. */}
        {!isMobile && <header className="flex h-[4.5rem] items-center gap-2 px-4 md:px-6">
          {/* PageHeader renderiza o breadcrumb aqui via portal */}
          <div id="topbar-slot" className="min-w-0 flex-1" />
          {/* Nome e perfil ao lado esquerdo do avatar */}
          <DropdownMenu>
            <DropdownMenuTrigger render={<button type="button" aria-label={`Conta de ${user.nome}`} className="-mr-1 flex max-w-[min(18rem,55vw)] shrink-0 items-center gap-3 rounded-full py-1.5 pr-1.5 pl-5 text-right transition-colors hover:bg-[#E9ECEE] aria-expanded:bg-[#E9ECEE] focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none" />}>
              <span className="min-w-0 leading-tight">
                <span className="block truncate text-sm font-medium">{user.nome}</span>
                <Badge variant="outline" className="mt-0.5 max-w-full px-1.5 py-0 text-[10px] font-normal leading-4" style={{ color: perfilInfo.color, borderColor: `${perfilInfo.color}66`, backgroundColor: `${perfilInfo.color}1A` }}>
                  <span className="truncate">{perfilInfo.caixa ?? perfil ?? 'Perfil'}</span>
                </Badge>
              </span>
              <Avatar className="size-9">
                {/* Foto opcional: public/avatars/<e-mail>.jpg; sem arquivo, mostra as iniciais (círculo azul do DS). */}
                <AvatarImage src={`${import.meta.env.BASE_URL}avatars/${user.email}.jpg`} alt="" />
                <AvatarFallback className="bg-[#1670FA] font-semibold text-white">{iniciais}</AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" sideOffset={8} className="w-72 rounded-2xl p-3">
              <div className="flex items-center gap-3 rounded-xl bg-muted/60 p-3">
                <Avatar className="size-12 shrink-0">
                  <AvatarImage src={`${import.meta.env.BASE_URL}avatars/${user.email}.jpg`} alt="" />
                  <AvatarFallback className="bg-[#1670FA] font-semibold text-white">{iniciais}</AvatarFallback>
                </Avatar>
                <div className="min-w-0 leading-tight">
                  <p className="truncate text-sm font-semibold">{user.nome}</p>
                  <p className="truncate text-xs text-muted-foreground">{user.email}</p>
                  <span className="mt-1.5 flex flex-wrap items-center gap-1">{perfil && <Badge variant="outline" className="max-w-full"><span className="truncate">{perfilInfo.caixa ?? perfil}</span></Badge>}</span>
                </div>
              </div>
              <DropdownMenuItem className="mt-1 gap-3 px-3 py-2.5 [&_svg]:text-sidebar-foreground" onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}>{resolvedTheme === 'dark' ? <Sun /> : <Moon />} {resolvedTheme === 'dark' ? 'Tema claro' : 'Tema escuro'}</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>}
        <div className="w-full min-w-0 space-y-3 p-2 md:p-3">
          {/* Skeleton de carregamento ao entrar numa tela; a página já monta por baixo (estado preservado) */}
          {carregando && <CarregandoTela />}
          <div data-screen-content className={carregando ? 'hidden' : 'space-y-6'}><BarreiraErro chave={pathname}><Outlet /></BarreiraErro></div>
        </div>
      </SidebarInset>
      {isMobile && <BarraAbasMobile itens={noMenu} ativo={ativo} />}
    </SidebarProvider>
  )
}
