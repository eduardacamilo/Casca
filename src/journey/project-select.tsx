import { Check, ChevronDown, Layers } from '@/components/icons'
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'
import { opcoesProjeto, projetoAtivo, trocarProjeto } from '@/projetos/registro'

// Seletor do projeto carregado na casca (src/projetos/registro.ts). Trocar recarrega a casca do início.
export function ProjectSelect({ className }: { className?: string }) {
  return <DropdownMenu>
    <DropdownMenuTrigger render={<button type="button" className={cn('flex h-[28px] shrink-0 items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3 text-sm font-semibold whitespace-nowrap text-white hover:bg-white/10', className)} aria-label={`Projeto: ${projetoAtivo.nome}. Trocar projeto`} />}>
      <Layers className="size-4 opacity-70" aria-hidden />
      <span className="font-normal opacity-80">Projeto:</span> {projetoAtivo.nome} <ChevronDown className="size-3.5 opacity-80" aria-hidden />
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
