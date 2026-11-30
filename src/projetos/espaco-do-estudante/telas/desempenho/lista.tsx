import { useState } from 'react'
import { EmptyState, PageHeader, TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { AbasPilula } from '../../design-system/componentes/abas'
import { BarraTopoApp, CartaoCurso } from '../../design-system/componentes/desempenho'
import { Ilustracao } from '../../design-system/ilustracoes/ilustracao'
import { RodapeEstudante } from '../navegacao-estudante'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { cenarios, cenariosComCartao, situacoes, type IdCenario } from './dados'
// Desempenho — lista de cursos (Figma ↳ Estudante › Desempenho › "Desempenho", nó 96862:10090): barra do topo com
// Voltar (sai pela direita para a Home), filtro de situação (Tab_Nav) que desliza, cartões Card_Course_Type_Status e a
// barra inferior. Cada cartão abre o desempenho do curso entrando pela direita (300ms).
// Estados de preview: "graduacao" e "jovem-aprendiz" (quadros 10394 e 10424, um cartão só).
export default function DesempenhoLista() {
  const navegar = useNavegarComTransicao()
  const status = useScreenStatus()
  const [situacao, setSituacao] = useState('Matriculado')
  const ids: IdCenario[] = status === 'graduacao' ? ['graduacao'] : status === 'jovem-aprendiz' ? ['jovem-aprendiz'] : cenariosComCartao
  const cursos = ids.map((id) => cenarios[id]).filter((c) => c.resumo?.situacao === situacao)
  return <>
    {!modoMobile && <PageHeader title="Desempenho" />}
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-[#F2F4F6]" rodape={<RodapeEstudante ativo="desempenho" />}>
      <BarraTopoApp titulo="Desempenho" onVoltar={() => navegar(rotasEstudante.inicio, 'sair')} />
      <div className="flex flex-col gap-4 px-4 pt-[15px] pb-4">
        <AbasPilula abas={situacoes.map((s) => ({ id: s, rotulo: s }))} valor={situacao} onChange={setSituacao} rotulo="Situação do curso" className="-mx-4 scroll-px-4 px-4" />
        {cursos.length
          ? <div className="flex flex-col gap-2">{cursos.map((c) => <CartaoCurso key={c.id} curso={c.resumo!} onClick={() => navegar(`${rotasEstudante.desempenhoCurso}?curso=${c.id}`, 'entrar')} />)}</div>
          : <EmptyState semBorda ilustracao={<Ilustracao nome="vazio-busca" tamanho={88} />} title={`Nenhum curso ${situacao === 'Não Concluinte' ? 'não concluinte' : situacao.toLowerCase()}`} />}
      </div>
    </TelaMobile>
  </>
}
