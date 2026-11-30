import { useState } from 'react'
import { FolhaModal } from '../../design-system/componentes/folha-modal'
import { ItemInfo, ListaInfo } from '../../design-system/componentes/desempenho-conteudo'
import { CartaoIndiceGeral } from '../../design-system/componentes/desempenho-indice'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { iaaGeral, semestresIndice } from './dados-tecnico'
// Aba Índice Acadêmico (Figma ↳ Estudante › Desempenho › Índice Acadêmico 11217): IAA geral com "Informação importante"
// (folha 11230) e os semestres, que entram pela direita no índice do semestre (/desempenho/detalhe?tipo=indice).
export function AbaIndice() {
  const navegar = useNavegarComTransicao()
  const [info, setInfo] = useState(false)
  return <div className="flex flex-col gap-4">
    <CartaoIndiceGeral titulo="Índice de Aproveitamento Acumulado Geral" rotulo="IAA Geral" valor={iaaGeral} onInfo={() => setInfo(true)} />
    <ListaInfo>{semestresIndice.map((s) => <ItemInfo key={s.id} titulo={s.nome} onClick={() => navegar(`${rotasEstudante.desempenhoDetalhe}?tipo=indice&semestre=${s.id}`, 'entrar')} />)}</ListaInfo>
    {/* Modal sheet - Informação (11230) */}
    <FolhaModal aberto={info} onFechar={() => setInfo(false)} titulo="Informação importante" divisoria className="rounded-t-2xl">
      <div className="flex flex-col gap-1.5 px-4 py-2 pb-6 text-[#15161F]">
        <p className="text-base leading-6 font-medium tracking-[0.2px]">Todas as Unidades Curriculares (UCs) aparecem nesta aba para acompanhamento acadêmico.</p>
        <p className="text-sm leading-5 tracking-[0.3px]">Para o cálculo dos índices, são consideradas apenas as UCs com status <strong className="font-medium">Aprovado</strong> ou <strong className="font-medium">Validado</strong>:<br />IA (Índice de Aproveitamento Semestral): considera UCs aprovadas dentro do semestre. <br />IAA (Índice de Aproveitamento Acumulado): considera todas as UCs aprovadas ao longo do curso.</p>
      </div>
    </FolhaModal>
  </div>
}
