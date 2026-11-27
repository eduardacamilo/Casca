import { Button } from '@/components/ui/button'
import { EmptyState } from '@/components/wf'
import { Bloco, Ladrilho, grade } from '@/pages/vitrine-ui'
import { Ilustracao } from './ilustracao'
import { ilustracoes, type NomeIlustracao } from './catalogo'

// Seção da vitrine com as ilustrações do EducaUI e o EmptyState com ilustração. Registrada em src/projetos/vitrines.ts.
const nomes = Object.keys(ilustracoes) as NomeIlustracao[]

export function VitrineIlustracoes() {
  const grupos: [string, NomeIlustracao[]][] = [
    ['Estados vazios', nomes.filter((n) => n.startsWith('vazio-'))],
    ['Confirmação e feedback', ['confirmacao', 'email', 'feedback-positivo', 'feedback-negativo']],
    ['Apoio', ['recuperacao-conta', 'enviado', 'arquivo', 'grupo', 'alerta-tempo']],
  ]
  return <div className="space-y-8">
    {grupos.map(([titulo, lista]) => <Bloco key={titulo} titulo={`${titulo} · ${lista.length}`} nota="clique para copiar o código">
      <div className={grade}>{lista.map((nome) => <Ladrilho key={nome} rotulo={ilustracoes[nome].figma} codigo={`<Ilustracao nome="${nome}" />`}><Ilustracao nome={nome} tamanho={titulo === 'Apoio' ? 48 : 72} /></Ladrilho>)}</div>
    </Bloco>)}
    <Bloco titulo="EmptyState com ilustração" nota={'<EmptyState ilustracao={<Ilustracao nome="vazio-arquivo" />} semBorda title=… />'}>
      <div className="w-[360px] rounded-xl bg-white">
        <EmptyState semBorda ilustracao={<Ilustracao nome="vazio-arquivo" />} title="Nenhum documento por aqui" description="Quando a secretaria enviar documentos, eles aparecem nesta tela." action={<Button variant="outline">Atualizar</Button>} />
      </div>
    </Bloco>
  </div>
}
