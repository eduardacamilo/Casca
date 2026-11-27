import { useMemo, useState } from 'react'
import { BookOpen, Check, Copy, Download, Search, X } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { caminhoDocumento, documento } from '@/projetos/documentos'
// Documentos do projeto ativo (src/projetos/<id>/docs) ou, sem eles, os exemplos da casca (docs/).
const core = documento('guia-das-fontes.md')
const nucleo = documento('nucleo-sistema.md')
const mapa = documento('mapa-de-processos.md')
const fluxo = documento('fluxo.md')
const atores = documento('atores-e-permissoes.md')

type Fonte = 'core' | 'fluxo' | 'nucleo' | 'mapa' | 'atores'
type Secao = { titulo: string; conteudo: string; nivel: number }
const fontes: Record<Fonte, { titulo: string; arquivo: string; texto: string; descricao: string }> = {
  core: { titulo: 'Guia das fontes', arquivo: caminhoDocumento('guia-das-fontes.md'), texto: core, descricao: 'Papel de cada documento e prioridade entre as fontes.' },
  fluxo: { titulo: 'Fluxos e regras', arquivo: caminhoDocumento('fluxo.md'), texto: fluxo, descricao: 'Regras detalhadas, pendências e histórico de decisões.' },
  nucleo: { titulo: 'Núcleo do sistema', arquivo: caminhoDocumento('nucleo-sistema.md'), texto: nucleo, descricao: 'Panorama de participantes, entidades, relações e divergências.' },
  mapa: { titulo: 'Mapa de processos', arquivo: caminhoDocumento('mapa-de-processos.md'), texto: mapa, descricao: 'Fases, decisões e ramos principais do processo.' },
  atores: { titulo: 'Atores e permissões', arquivo: caminhoDocumento('atores-e-permissoes.md'), texto: atores, descricao: 'Ações, escopos e limites conhecidos de cada ator.' },
}
const normalizar = (texto: string) => texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('pt-BR')
const secoes = (texto: string): Secao[] => {
  const partes = texto.split(/^(?=#{1,3} )/m).filter(Boolean)
  return partes.map((conteudo) => {
    const titulo = conteudo.match(/^(#{1,3}) (.+)/)
    return { titulo: titulo?.[2] ?? 'Introdução', nivel: titulo?.[1].length ?? 1, conteudo }
  })
}
const pacote = `# Pacote de leitura das fontes do protótipo\n\n## Fonte: docs/guia-das-fontes.md\n\n${core}\n\n---\n\n## Fonte: docs/fluxo.md\n\n${fluxo}\n\n---\n\n## Fonte: docs/nucleo-sistema.md\n\n${nucleo}\n\n---\n\n## Fonte: docs/mapa-de-processos.md\n\n${mapa}\n\n---\n\n## Fonte: docs/atores-e-permissoes.md\n\n${atores}`

function Bloco({ conteudo }: { conteudo: string }) {
  const linhas = conteudo.trim().split('\n')
  let codigo = false
  return <div className="space-y-1 text-sm leading-relaxed">
    {linhas.map((linha, indice) => {
      const texto = linha.trim()
      if (texto.startsWith('```')) { codigo = !codigo; return null }
      if (codigo) return <pre key={indice} className="overflow-x-auto bg-muted/50 px-3 font-mono text-xs">{linha}</pre>
      if (!texto) return <div key={indice} className="h-2" />
      const cabecalho = texto.match(/^(#{1,3}) (.+)/)
      if (cabecalho) {
        const classe = cabecalho[1].length === 1 ? 'text-xl' : cabecalho[1].length === 2 ? 'mt-5 text-lg' : 'mt-4 text-base'
        return <h3 key={indice} className={cn('font-semibold text-foreground', classe)}>{cabecalho[2]}</h3>
      }
      if (texto.startsWith('|')) return <pre key={indice} className="overflow-x-auto whitespace-pre font-mono text-xs text-foreground">{linha}</pre>
      if (/^[-*] /.test(texto)) return <p key={indice} className="pl-4 before:mr-2 before:content-['•']">{texto.slice(2)}</p>
      if (/^\d+\. /.test(texto)) return <p key={indice} className="pl-4">{texto}</p>
      if (texto.startsWith('>')) return <blockquote key={indice} className="border-l-2 border-primary pl-3 text-muted-foreground">{texto.slice(1).trim()}</blockquote>
      return <p key={indice} className="whitespace-pre-wrap">{linha}</p>
    })}
  </div>
}

export function SystemCorePanel({ onClose }: { onClose: () => void }) {
  const [fonte, setFonte] = useState<Fonte>('core')
  const [busca, setBusca] = useState('')
  const [selecionada, setSelecionada] = useState(0)
  const [copiado, setCopiado] = useState(false)
  const itens = useMemo(() => secoes(fontes[fonte].texto), [fonte])
  const filtrados = useMemo(() => itens.map((item, indice) => ({ ...item, indice })).filter((item) => normalizar(`${item.titulo} ${item.conteudo}`).includes(normalizar(busca.trim()))), [itens, busca])
  const atual = itens[selecionada] ?? itens[0]
  const trocarFonte = (proxima: Fonte) => { setFonte(proxima); setSelecionada(0); setBusca('') }
  const copiar = async () => {
    try { await navigator.clipboard.writeText(pacote); setCopiado(true); window.setTimeout(() => setCopiado(false), 2000) } catch { setCopiado(false) }
  }
  const baixar = () => {
    const url = URL.createObjectURL(new Blob([pacote], { type: 'text/markdown;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'fontes-do-prototipo.md'
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  return <section className="flex min-h-0 flex-1 flex-col bg-background">
    <header className="flex flex-wrap items-center gap-3 border-b px-5 py-4">
      <div className="flex size-9 items-center justify-center rounded-lg bg-muted"><BookOpen className="size-5" /></div>
      <div className="min-w-0 flex-1"><h2 className="text-secao font-semibold">Guia das fontes</h2><p className="text-xs text-muted-foreground">Documentos do protótipo e prioridade de consulta · somente leitura.</p></div>
      <Button type="button" size="sm" variant="outline" onClick={copiar}>{copiado ? <Check /> : <Copy />}{copiado ? 'Copiado' : 'Copiar para IA'}</Button>
      <Button type="button" size="sm" variant="outline" onClick={baixar}><Download /> Baixar Markdown</Button>
      <Button type="button" size="icon-sm" variant="ghost" aria-label="Fechar guia das fontes" tooltip="Fechar guia das fontes" onClick={onClose}><X /></Button>
    </header>
    <div className="border-b bg-muted/20 px-5 py-3 text-xs text-muted-foreground">Comece pela ordem das fontes. Para uma regra específica, consulte o fluxo e seu histórico de decisões. Pendências e hipóteses não são regras aprovadas.</div>
    <nav aria-label="Fontes prioritárias" className="flex shrink-0 gap-2 overflow-x-auto border-b px-5 py-3">
      {(Object.keys(fontes) as Fonte[]).map((chave) => <button key={chave} type="button" aria-current={fonte === chave ? 'page' : undefined} onClick={() => trocarFonte(chave)} className={cn('shrink-0 rounded-lg border px-3 py-2 text-sm hover:bg-muted', fonte === chave ? 'border-primary bg-primary/10 font-semibold text-primary' : 'border-border')}>{fontes[chave].titulo}</button>)}
    </nav>
    <div className="flex min-h-0 flex-1">
      <aside className="flex w-64 shrink-0 flex-col border-r">
        <div className="relative m-3"><Search className="pointer-events-none absolute left-2.5 top-2.5 size-4 text-muted-foreground" /><Input aria-label="Buscar nas fontes do sistema" placeholder="Buscar seção ou regra" value={busca} onChange={(event) => setBusca(event.target.value)} className="pl-8" /></div>
        <nav aria-label="Seções do documento" className="min-h-0 flex-1 overflow-y-auto px-2 pb-3">{filtrados.map((item) => <button key={`${fonte}-${item.indice}`} type="button" aria-current={selecionada === item.indice ? 'page' : undefined} onClick={() => setSelecionada(item.indice)} className={cn('block w-full rounded-md px-2 py-2 text-left text-xs hover:bg-muted', item.nivel === 3 && 'pl-5', selecionada === item.indice && 'bg-muted font-semibold')}>{item.titulo}</button>)}{filtrados.length === 0 && <p className="p-2 text-xs text-muted-foreground">Nenhuma seção encontrada.</p>}</nav>
      </aside>
      <article className="min-w-0 flex-1 overflow-y-auto px-7 py-6"><div className="mx-auto max-w-4xl space-y-5"><div className="border-b pb-3"><p className="text-xs font-medium text-primary">{fontes[fonte].arquivo}</p><p className="mt-1 text-sm text-muted-foreground">{fontes[fonte].descricao}</p></div>{atual && <Bloco conteudo={atual.conteudo} />}</div></article>
    </div>
  </section>
}
