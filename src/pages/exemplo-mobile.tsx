import { useState } from 'react'
import { Home, Package, User } from '@/components/icons'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { PageHeader, TelaMobile, type AbaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { useItensExemplo, type ItemExemplo } from '@/lib/mock'

// Exemplo de Tela Mobile do ProtoShell.
// O protótipo é desktop; a tela de celular aparece dentro da moldura (TelaMobile / PreviewDeviceFrame).
// Para criar uma tela mobile: copie este arquivo, troque o conteúdo de cada aba e registre a rota em src/screens.ts.
const abas: AbaMobile[] = [
  { id: 'inicio', rotulo: 'Início', icone: Home },
  { id: 'itens', rotulo: 'Itens', icone: Package },
  { id: 'perfil', rotulo: 'Perfil', icone: User },
]

export default function ExemploMobile() {
  const { all: itens } = useItensExemplo()
  const [aba, setAba] = useState('inicio')
  const [aberto, setAberto] = useState<ItemExemplo | null>(null)

  const titulo = aberto ? aberto.nome : abas.find((a) => a.id === aba)?.rotulo ?? ''
  return (
    <>
      {!modoMobile && <>
      <PageHeader title="Exemplo de Tela Mobile" />
      <div className="mb-6 rounded-xl border border-dashed p-4 text-sm text-muted-foreground">
        <p><strong className="text-foreground">Esta tela é um modelo, não um produto real.</strong> O ProtoShell é desktop; telas de celular aparecem dentro de uma moldura.</p>
        <p className="mt-2">Use <code>TelaMobile</code> (<code>src/components/wf/tela-mobile.tsx</code>): barra superior, conteúdo rolável com margem de 16px e barra de navegação inferior. Este arquivo é o ponto de partida.</p>
      </div>
      </>}
      <TelaMobile titulo={titulo} onVoltar={aberto ? () => setAberto(null) : undefined} abas={aberto ? undefined : abas} abaAtiva={aba} onAba={setAba}>
        {aberto ? (
          <div className="space-y-4">
            <Badge variant="secondary">{aberto.status}</Badge>
            <p className="text-body-md text-muted-foreground">{aberto.descricao ?? 'Sem descrição.'}</p>
            <dl className="space-y-2 text-body-md">
              <div className="flex justify-between gap-2"><dt className="text-muted-foreground">Categoria</dt><dd>{aberto.categoria}</dd></div>
              <div className="flex justify-between gap-2"><dt className="text-muted-foreground">Responsável</dt><dd>{aberto.responsavel}</dd></div>
            </dl>
            <Button className="w-full" size="lg">Editar item</Button>
          </div>
        ) : aba === 'inicio' ? (
          <div className="space-y-4">
            <p className="text-body-lg">Olá, Pessoa Exemplo A.</p>
            <div className="grid grid-cols-2 gap-3">
              <Card className="items-start p-4"><span className="text-headline-md">{itens.length}</span><span className="text-body-sm text-muted-foreground">itens</span></Card>
              <Card className="items-start p-4"><span className="text-headline-md">{itens.filter((i) => i.status === 'Publicado').length}</span><span className="text-body-sm text-muted-foreground">publicados</span></Card>
            </div>
            <Button className="w-full" size="lg" onClick={() => setAba('itens')}>Ver itens</Button>
          </div>
        ) : aba === 'itens' ? (
          <ul className="space-y-3">
            {itens.map((item) => (
              <li key={item.id}>
                <button type="button" onClick={() => setAberto(item)} className="w-full text-left">
                  <Card className="gap-1 p-4">
                    <span className="flex items-center justify-between gap-2"><strong className="text-title-md">{item.nome}</strong><Badge variant="secondary">{item.status}</Badge></span>
                    <span className="text-body-sm text-muted-foreground">{item.categoria} · {item.responsavel}</span>
                  </Card>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="space-y-3">
            <p className="text-body-lg">Pessoa Exemplo A</p>
            <p className="text-body-md text-muted-foreground">Perfil de exemplo, com dados fictícios.</p>
          </div>
        )}
      </TelaMobile>
    </>
  )
}
