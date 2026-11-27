import { useState } from 'react'
import { Check, Info, Monitor, X } from '@/components/icons'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'
import { profiles } from './profiles'
import { documento as documentoDoProjeto } from '@/projetos/documentos'
// Atores do projeto ativo (src/projetos/<id>/docs) ou o exemplo da casca.
const documento = documentoDoProjeto('atores-e-permissoes.md')

type Funcionalidade = { nome: string; consultar: boolean; criar: boolean; alterar: boolean; excluir: boolean; inativar: boolean; rota?: string }
type Ator = { nome: string; acoes: string[]; limites: string[]; funcionalidades: Funcionalidade[] }

// O Markdown versionado é a fonte das ações e permissões exibidas nesta tela.
const atores: Ator[] = documento.split(/^## /m).slice(1).map((bloco) => {
  const [nome, ...linhas] = bloco.trim().split('\n')
  const acoes: string[] = []
  const limites: string[] = []
  const funcionalidades: Funcionalidade[] = []
  let lendoAcoes = false
  let lendoLimites = false
  let lendoMatriz = false
  for (const linha of linhas) {
    if (linha.startsWith('### ')) {
      lendoAcoes = linha === '### Ações previstas'
      lendoLimites = linha === '### Escopo e limites'
      lendoMatriz = linha === '### Matriz de funcionalidades'
    }
    else if (linha.startsWith('- ') && lendoAcoes) acoes.push(linha.slice(2))
    else if (linha.startsWith('- ') && lendoLimites) limites.push(linha.slice(2))
    else if (lendoMatriz && linha.startsWith('|')) {
      const [funcionalidade, consultar, criar, alterar, excluir, inativar, prototipo] = linha.split('|').slice(1, 8).map((valor) => valor.trim())
      if (funcionalidade && funcionalidade !== 'Funcionalidade' && !funcionalidade.startsWith('---')) {
        funcionalidades.push({ nome: funcionalidade, consultar: consultar === '✓', criar: criar === '✓', alterar: alterar === '✓', excluir: excluir === '✓', inativar: inativar === '✓', rota: prototipo?.startsWith('/') ? prototipo : undefined })
      }
    }
  }
  return { nome, acoes, limites, funcionalidades }
}).filter((ator) => profiles.some((perfil) => perfil.name === ator.nome))

const tiposAcao = ['consultar', 'criar', 'alterar', 'excluir', 'inativar'] as const
const regrasDasAcoes = new Map(
  (documento.split(/^## Regras condicionais das ações$/m)[1] ?? '')
    .split('\n')
    .filter((linha) => linha.startsWith('|'))
    .map((linha) => linha.split('|').slice(1, 4).map((valor) => valor.trim()))
    .filter(([funcionalidade, acao, regra]) => funcionalidade !== 'Funcionalidade' && !funcionalidade.startsWith('---') && !!acao && !!regra)
    .map(([funcionalidade, acao, regra]) => [`${funcionalidade.toLocaleLowerCase('pt-BR')}|${acao.toLocaleLowerCase('pt-BR')}`, regra] as const),
)
const regraDaAcao = (funcionalidade: string, acao: string) => {
  const nome = funcionalidade.toLocaleLowerCase('pt-BR')
  return regrasDasAcoes.get(`${nome}|${acao}`)
    ?? regrasDasAcoes.get(`${nome.replace(/ \([^)]*\)$/, '')}|${acao}`)
}
const corTextoDaTag = (cor: string) => {
  const canais = [1, 3, 5].map((inicio) => parseInt(cor.slice(inicio, inicio + 2), 16) / 255)
  const [vermelho, verde, azul] = canais.map((canal) => canal <= 0.04045 ? canal / 12.92 : ((canal + 0.055) / 1.055) ** 2.4)
  const luminancia = 0.2126 * vermelho + 0.7152 * verde + 0.0722 * azul
  return luminancia > 0.179 ? '#111827' : '#ffffff'
}

function SinalPermissao({ prevista, regra, acao, funcionalidade }: { prevista: boolean; regra?: string; acao: string; funcionalidade: string }) {
  return <span className="relative inline-flex size-6 items-center justify-center">
    <span className={cn('inline-flex size-6 items-center justify-center rounded-full', prevista ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400' : 'text-destructive')} title={prevista ? 'Ação oferecida na interface' : 'Ação não oferecida na interface'}>
      {prevista ? <Check aria-hidden="true" className="size-4" /> : <X aria-hidden="true" className="size-4" />}
      <span className="sr-only">{prevista ? 'Oferecida na interface' : 'Não oferecida na interface'}</span>
    </span>
    {prevista && regra && <Tooltip>
      <TooltipTrigger render={<button type="button" className="absolute -top-1.5 -right-1.5 z-10 inline-flex size-4 items-center justify-center rounded-full bg-emerald-500 text-black shadow-sm hover:bg-emerald-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600" aria-label={`Regra para ${acao} ${funcionalidade}`} />}>
        <Info aria-hidden="true" className="size-3" />
      </TooltipTrigger>
      <TooltipContent className="max-w-72 whitespace-normal text-left leading-relaxed">{regra}</TooltipContent>
    </Tooltip>}
  </span>
}

export function ActorPermissionsPanel() {
  const [selecionado, setSelecionado] = useState('DN')
  const [previa, setPrevia] = useState<{ nome: string; rota: string; perfil: string } | null>(null)
  const ator = atores.find((item) => item.nome === selecionado) ?? atores[0]
  const perfil = profiles.find((item) => item.name === ator?.nome)

  return <>
  <section className="flex min-h-0 flex-1 flex-col bg-background">
    <header className="flex items-center gap-3 border-b px-5 py-4">
      <h2 className="min-w-0 flex-1 text-secao font-semibold">Atores e Permissões</h2>
    </header>
    <div className="flex min-h-0 flex-1">
      <aside className="flex w-72 shrink-0 flex-col border-r">
        <nav aria-label="Atores" className="min-h-0 flex-1 overflow-y-auto px-2 py-4">
          {atores.map((item) => {
            const def = profiles.find((entry) => entry.name === item.nome)
            return <button key={item.nome} type="button" aria-current={ator.nome === item.nome ? 'page' : undefined} onClick={() => setSelecionado(item.nome)} className={cn('mb-1 flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm hover:bg-muted', ator.nome === item.nome && 'bg-primary/10 font-semibold text-primary')}>
              <span className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: def?.color }} /><span className="min-w-0 flex-1">{item.nome}</span>
            </button>
          })}
        </nav>
      </aside>
      <article className="min-w-0 flex-1 overflow-y-auto px-7 py-6">
        <div className="mx-auto max-w-5xl space-y-6">
          <div className="border-b pb-4">
            <div className="flex flex-wrap items-center gap-2">
              {perfil?.caixa && <Badge variant="secondary" style={{ backgroundColor: perfil.color, color: corTextoDaTag(perfil.color) }}>{perfil.grupo}</Badge>}
              <h3 className="text-xl font-semibold">{perfil?.caixa ?? ator.nome}</h3>
              {perfil?.escolas && <Badge variant="outline">{perfil.escolas.length} escola{perfil.escolas.length === 1 ? '' : 's'} vinculada{perfil.escolas.length === 1 ? '' : 's'}</Badge>}
            </div>
            {perfil?.escolas && <p className="mt-2 text-sm text-muted-foreground">Escolas vinculadas: {perfil.escolas.join(', ')}.</p>}
          </div>
          <section className="overflow-hidden rounded-xl border bg-card">
            <div className="border-b px-5 py-4"><h4 className="font-semibold">Ações no protótipo</h4><p className="mt-1 text-sm text-muted-foreground">A matriz mostra os controles da interface. O ícone de informação revela as condições da ação.</p></div>
            <div className="overflow-x-auto"><table data-linhas className="w-full min-w-[820px] text-sm"><thead className="bg-muted/30"><tr className="border-b"><th scope="col" className="px-5 py-3 text-left font-semibold">Funcionalidade</th>{tiposAcao.map((acao) => <th key={acao} scope="col" className="w-24 px-3 py-3 text-center font-semibold capitalize">{acao}</th>)}<th scope="col" className="w-28 px-3 py-3 text-center font-semibold">Protótipo</th></tr></thead><tbody>{ator.funcionalidades.map((item) => <tr key={item.nome} className="border-b last:border-b-0"><th scope="row" className="px-5 py-3 text-left font-medium">{item.nome}</th>{tiposAcao.map((acao) => <td key={acao} className="px-3 py-3 text-center"><SinalPermissao prevista={item[acao]} regra={regraDaAcao(item.nome, acao)} acao={acao} funcionalidade={item.nome} /></td>)}<td className="px-3 py-3 text-center">{item.rota ? <Button type="button" variant="outline" size="sm" className="h-8 gap-1.5" onClick={() => setPrevia({ nome: item.nome, rota: item.rota!, perfil: ator.nome })} aria-label={`Abrir protótipo de ${item.nome}`}><Monitor aria-hidden="true" /> Abrir</Button> : <span className="text-muted-foreground">—</span>}</td></tr>)}</tbody></table></div>
          </section>
          <section className="rounded-xl border bg-card p-5"><h4 className="font-semibold">Detalhes das ações</h4><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed">{ator.acoes.map((acao) => <li key={acao}>{acao}</li>)}</ul></section>
          {!!ator.limites.length && <section className="rounded-xl border bg-card p-5"><h4 className="font-semibold">Condições e observações</h4><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed">{ator.limites.map((limite) => <li key={limite}>{limite}</li>)}</ul></section>}
        </div>
      </article>
    </div>
  </section>
  <Dialog open={previa !== null} onOpenChange={(aberto) => { if (!aberto) setPrevia(null) }}>
    <DialogContent className="flex h-[88dvh] w-[min(96vw,1440px)] max-w-none flex-col gap-0 overflow-hidden p-0 sm:max-w-none">
      <div className="shrink-0 border-b px-5 py-4 pr-14"><DialogTitle className="text-sm font-semibold">{previa?.nome}</DialogTitle></div>
      {previa && <iframe key={`${previa.perfil}:${previa.rota}`} src={`./?frame=1&perfil=${encodeURIComponent(previa.perfil)}#${previa.rota}`} title={`Protótipo de ${previa.nome} para ${previa.perfil}`} className="min-h-0 flex-1 border-0 bg-background" />}
    </DialogContent>
  </Dialog>
  </>
}
