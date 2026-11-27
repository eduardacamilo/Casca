import { useMemo, useState } from 'react'
import { FileText, Search, X } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { projetoAtivo } from '@/projetos/registro'

const documentos = import.meta.glob<string>([
  '../../**/*.md',
  '!../../node_modules/**',
  '!../../.git/**',
  '!../../dist/**',
  '!../../build/**',
  '!../../coverage/**',
], { query: '?raw', import: 'default', eager: true })

const outroProjeto = (caminho: string) => /^src\/projetos\/[^/]+\//.test(caminho) && !caminho.startsWith(`src/projetos/${projetoAtivo.id}/`)
const arquivos = Object.entries(documentos)
  .filter(([origem]) => !outroProjeto(origem.replace(/^\.\.\/\.\.\//, '')))
  .map(([origem, conteudo]) => {
    const caminho = origem.replace(/^\.\.\/\.\.\//, '')
    return {
      caminho,
      nome: caminho.split('/').at(-1) ?? caminho,
      pasta: caminho.includes('/') ? caminho.slice(0, caminho.lastIndexOf('/')) : 'Raiz do projeto',
      conteudo,
    }
  })
  .sort((a, b) => a.caminho.localeCompare(b.caminho, 'pt-BR', { numeric: true }))

const normalizar = (texto: string) => texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('pt-BR')

export function ProjectMarkdownPanel({ onClose }: { onClose: () => void }) {
  const [busca, setBusca] = useState('')
  const [caminho, setCaminho] = useState(() => arquivos.find((arquivo) => arquivo.caminho === 'README.md')?.caminho ?? arquivos[0]?.caminho ?? '')
  const filtrados = useMemo(() => arquivos.filter((arquivo) => normalizar(arquivo.caminho).includes(normalizar(busca.trim()))), [busca])
  const pastas = [...new Set(filtrados.map((arquivo) => arquivo.pasta))]
  const atual = arquivos.find((arquivo) => arquivo.caminho === caminho)

  return <section className="flex min-h-0 flex-1 flex-col bg-background">
    <header className="flex items-center gap-3 border-b px-5 py-4">
      <div className="flex size-9 items-center justify-center rounded-lg bg-muted"><FileText className="size-5" /></div>
      <div className="min-w-0 flex-1"><h2 className="text-secao font-semibold">Arquivos Markdown</h2><p className="text-xs text-muted-foreground">{arquivos.length} arquivos do projeto · consulta somente leitura</p></div>
      <Button type="button" size="icon-sm" variant="ghost" aria-label="Fechar arquivos Markdown" tooltip="Fechar arquivos Markdown" onClick={onClose}><X /></Button>
    </header>
    <div className="flex min-h-0 flex-1">
      <aside className="flex w-72 shrink-0 flex-col border-r">
        <div className="relative m-3"><Search className="pointer-events-none absolute left-2.5 top-2.5 size-4 text-muted-foreground" /><Input aria-label="Buscar arquivo Markdown" placeholder="Buscar pelo nome ou caminho" value={busca} onChange={(event) => setBusca(event.target.value)} className="pl-8" /></div>
        <nav aria-label="Arquivos Markdown do projeto" className="min-h-0 flex-1 overflow-y-auto px-2 pb-4">
          {pastas.map((pasta) => <div key={pasta} className="mb-3">
            <h3 className="px-3 py-1 text-xs font-semibold text-muted-foreground">{pasta}</h3>
            {filtrados.filter((arquivo) => arquivo.pasta === pasta).map((arquivo) => <button key={arquivo.caminho} type="button" aria-current={caminho === arquivo.caminho ? 'page' : undefined} title={arquivo.caminho} onClick={() => setCaminho(arquivo.caminho)} className={cn('block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-muted', caminho === arquivo.caminho && 'bg-primary/10 font-semibold text-primary')}>{arquivo.nome}</button>)}
          </div>)}
          {filtrados.length === 0 && <p className="px-3 py-2 text-sm text-muted-foreground">Nenhum arquivo encontrado.</p>}
        </nav>
      </aside>
      {atual ? <article key={atual.caminho} className="min-w-0 flex-1 overflow-y-auto px-7 py-6">
        <div className="mx-auto max-w-4xl"><div className="border-b pb-4"><h3 className="text-lg font-semibold">{atual.nome}</h3><p className="mt-1 text-xs text-muted-foreground">{atual.caminho}</p></div><pre className="mt-5 whitespace-pre-wrap break-words font-mono text-xs leading-6 text-foreground">{atual.conteudo}</pre></div>
      </article> : <div className="flex flex-1 items-center justify-center text-sm text-muted-foreground">Nenhum arquivo Markdown no projeto.</div>}
    </div>
  </section>
}
