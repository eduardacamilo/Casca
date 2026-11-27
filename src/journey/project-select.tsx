import { Check, ChevronDown, Layers } from '@/components/icons'
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'
import { opcoesProjeto, projetoAtivo, trocarProjeto } from '@/projetos/registro'

// Seletor do projeto carregado na casca (src/projetos/registro.ts), no painel lateral. Trocar recarrega a casca do início.
export function ProjectSelect({ className }: { className?: string }) {
  return <DropdownMenu>
    <DropdownMenuTrigger render={<button type="button" className={cn('flex w-full min-w-0 items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm font-medium text-white hover:bg-white/10', className)} aria-label={`Projeto: ${projetoAtivo.nome}. Trocar projeto`} title="Trocar projeto" />}>
      <Layers className="size-4 shrink-0 opacity-70" aria-hidden />
      <span className="min-w-0 flex-1 truncate">{projetoAtivo.nome}</span>
      <ChevronDown className="size-3.5 shrink-0 opacity-70" aria-hidden />
    </DropdownMenuTrigger>
    <DropdownMenuContent align="start" className="dark w-72">
      <DropdownMenuGroup>
        <DropdownMenuLabel className="text-xs text-muted-foreground">Projeto carregado na casca</DropdownMenuLabel>
        {opcoesProjeto.map((projeto) => <DropdownMenuItem key={projeto.id} onClick={() => trocarProjeto(projeto.id)} className="items-start">
          <Check className={cn('mt-0.5 size-4 shrink-0', projeto.id !== projetoAtivo.id && 'invisible')} aria-hidden />
          <span className="min-w-0">
            <span className="block font-medium">{projeto.nome}</span>
            {projeto.descricao && <span className="block text-xs text-muted-foreground">{projeto.descricao}</span>}
          </span>
        </DropdownMenuItem>)}
      </DropdownMenuGroup>
    </DropdownMenuContent>
  </DropdownMenu>
}
