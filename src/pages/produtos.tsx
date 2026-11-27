import { useState } from 'react'
import { Check, Plus, Trash2 } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Campo, CampoGrupo, EmptyState, PageHeader, useConfirmar } from '@/components/wf'
import { cn } from '@/lib/utils'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { statusItemExemplo, useItensExemplo, type ItemExemplo, type StatusItemExemplo } from '@/lib/mock'

// Exemplo de Página Genérica do ProtoShell.
// Mostra como plugar uma nova tela na casca, usando os dados fictícios de src/lib/mock.ts:
//   1. Crie o arquivo em src/pages (este arquivo serve de modelo).
//   2. Registre a rota e o item de menu em src/screens.ts.
//   3. (Opcional) adicione a tela a um fluxo guiado em src/journeys.ts.
//   4. Dados: useCollection (src/lib/db.ts), semeados em src/lib/mock.ts.
// Padrão visual (ver AGENTS.md e docs/padroes-frontend.md): CampoGrupo/Campo com rótulo dentro e
// controles variant="inset"; cards selecionáveis com borda border-ds-ink; coluna de detalhes
// bg-ds-superficie com Card variant="elevated"; Button size="lg" no rodapé do formulário.

function CartaoItem({ item, ativo, onSelecionar }: { item: ItemExemplo; ativo: boolean; onSelecionar: () => void }) {
  return (
    <button
      type="button"
      onClick={onSelecionar}
      aria-pressed={ativo}
      className={cn(
        'rounded-2xl border-2 bg-card p-4 text-left transition-colors',
        ativo ? 'border-ds-ink' : 'border-transparent hover:border-ds-divisoria',
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="font-medium">{item.nome}</span>
        {ativo && <Check className="size-4 shrink-0 text-ds-ink" aria-hidden="true" />}
      </div>
      <p className="mt-1 text-sm text-muted-foreground">{item.categoria} · {item.responsavel}</p>
      <Badge variant="secondary" className="mt-2">{item.status}</Badge>
    </button>
  )
}

// Formulário com chave no item selecionado: o estado local reinicia a cada troca de seleção.
function DetalhesItem({ item, onSalvar, onExcluir }: { item: ItemExemplo; onSalvar: (dados: Partial<ItemExemplo>) => void; onExcluir: () => void }) {
  const [nome, setNome] = useState(item.nome)
  const [categoria, setCategoria] = useState(item.categoria)
  const [responsavel, setResponsavel] = useState(item.responsavel)
  const [status, setStatus] = useState<StatusItemExemplo>(item.status)
  const [descricao, setDescricao] = useState(item.descricao ?? '')

  return (
    <Card data-ref="produtos.detalhes" variant="elevated" className="gap-5 p-6">
      <div>
        <h3 className="text-secao font-semibold">Detalhes do item</h3>
        <p className="text-sm text-muted-foreground">Formulário de exemplo — edite e clique em Salvar.</p>
      </div>
      <CampoGrupo className="grid-cols-2">
        <Campo rotulo="Nome" obrigatorio><Input variant="inset" value={nome} onChange={(e) => setNome(e.target.value)} /></Campo>
        <Campo rotulo="Categoria"><Input variant="inset" value={categoria} onChange={(e) => setCategoria(e.target.value)} /></Campo>
      </CampoGrupo>
      <CampoGrupo className="grid-cols-2">
        <Campo rotulo="Responsável"><Input variant="inset" value={responsavel} onChange={(e) => setResponsavel(e.target.value)} /></Campo>
        <Campo rotulo="Status">
          <Select value={status} onValueChange={(value) => value && setStatus(value as StatusItemExemplo)}>
            <SelectTrigger variant="inset"><SelectValue>{status}</SelectValue></SelectTrigger>
            <SelectContent>{statusItemExemplo.map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}</SelectContent>
          </Select>
        </Campo>
      </CampoGrupo>
      <Campo rotulo="Descrição"><Textarea variant="inset" value={descricao} onChange={(e) => setDescricao(e.target.value)} className="min-h-24" /></Campo>
      <div className="flex items-center justify-between gap-3">
        <Button data-ref="produtos.excluir" type="button" variant="destructive-outline" onClick={onExcluir}><Trash2 /> Excluir</Button>
        <Button type="button" size="lg" onClick={() => onSalvar({ nome, categoria, responsavel, status, descricao: descricao || undefined })}>Salvar alterações</Button>
      </div>
    </Card>
  )
}

export default function Produtos() {
  const { all: todosItens, add, update, remove } = useItensExemplo()
  // Estado de preview escolhido na casca (screenStates em src/screens.ts): "vazio" mostra a tela sem itens, sem apagar os dados.
  const itens = useScreenStatus() === 'vazio' ? [] : todosItens
  const { confirmar, dialogo } = useConfirmar()
  const [selecionadoId, setSelecionadoId] = useState<string | null>(null)
  const ativoId = selecionadoId ?? itens[0]?.id ?? null
  const selecionado = itens.find((item) => item.id === ativoId) ?? null

  const novoItem = () => {
    const criado = add({ nome: 'Novo item', categoria: 'Categoria 1', responsavel: 'Pessoa Exemplo A', status: 'Rascunho', criadoEm: new Date().toISOString() })
    setSelecionadoId(criado.id)
  }

  const excluirSelecionado = () => {
    if (!selecionado) return
    confirmar({
      titulo: `Excluir “${selecionado.nome}”?`,
      onConfirmar: () => { remove(selecionado.id); setSelecionadoId(null) },
    })
  }

  return (
    <>
      <PageHeader title="Exemplo de Página Genérica" actions={<Button data-ref="produtos.novo-item" onClick={novoItem}><Plus /> Novo item</Button>} />
      <div className="rounded-xl border border-dashed p-4 text-sm text-muted-foreground">
        <p><strong className="text-foreground">Esta tela é um modelo, não um produto real.</strong> Ela mostra como plugar uma nova tela no ProtoShell:</p>
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          <li>Crie o arquivo em <code>src/pages</code> — este arquivo (<code>src/pages/produtos.tsx</code>) serve de ponto de partida.</li>
          <li>Registre a rota e o item de menu em <code>src/screens.ts</code>.</li>
          <li>Se fizer parte de um fluxo guiado, adicione as etapas em <code>src/journeys.ts</code>.</li>
          <li>Dados fictícios via <code>useCollection</code> (<code>src/lib/db.ts</code>), semeados em <code>src/lib/mock.ts</code>.</li>
        </ol>
      </div>
      {itens.length ? (
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(22rem,1.2fr)]">
          <div data-ref="produtos.lista" className="grid content-start gap-3">
            {itens.map((item) => <CartaoItem key={item.id} item={item} ativo={item.id === ativoId} onSelecionar={() => setSelecionadoId(item.id)} />)}
          </div>
          <div className="rounded-2xl bg-ds-superficie p-5">
            {selecionado
              ? <DetalhesItem key={selecionado.id} item={selecionado} onSalvar={(dados) => update(selecionado.id, dados)} onExcluir={excluirSelecionado} />
              : <p className="text-sm text-muted-foreground">Selecione um item à esquerda para ver os detalhes.</p>}
          </div>
        </div>
      ) : (
        <div data-ref="produtos.vazio"><EmptyState title="Nenhum item" description="Crie um item de exemplo para ver o formulário de detalhes." action={<Button onClick={novoItem}><Plus /> Novo item</Button>} /></div>
      )}
      {dialogo}
    </>
  )
}
