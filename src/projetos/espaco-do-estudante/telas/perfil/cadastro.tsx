import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { PageHeader, TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { BarraTopoApp } from '../../design-system/componentes/desempenho'
import { AvisoInfo } from '../../design-system/componentes/financeiro'
import { CampoLeitura } from '../../design-system/componentes/perfil'
import { Ilustracao } from '../../design-system/ilustracoes/ilustracao'
import { rotasEstudante } from '../rotas-estudante'
import { comTransicao, useNavegarComTransicao } from '../transicao'
import { dadosPessoais, endereco, polo } from './dados'
// Telas de cadastro do Perfil, somente leitura (decisão: sem o botão Salvar; a alteração é com a secretaria):
//   Dados pessoais (6993) e Endereço (7029): campos Fill e o aviso da secretaria (Alert_Action #FFE8CD).
//   Polo EaD (7052): nome do polo e o endereço; estado de preview "vazio" mostra "Nenhum Polo Ead cadastrado" (7080).
// Topo branco com Voltar (sai pela direita para o Perfil), fundo branco.
function TelaCadastro({ titulo, children }: { titulo: string; children: ReactNode }) {
  const navigate = useNavigate()
  const navegar = useNavegarComTransicao()
  const voltar = () => (history.length > 1 ? comTransicao('sair', () => navigate(-1)) : navegar(rotasEstudante.perfil, 'sair'))
  return <>
    {!modoMobile && <PageHeader title={titulo} />}
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-white">
      <BarraTopoApp titulo={titulo} cor="branca" onVoltar={voltar} />
      <div className="flex flex-col gap-6 p-4">{children}</div>
    </TelaMobile>
  </>
}
const Campos = ({ lista }: { lista: { rotulo: string; valor: string }[] }) => <div className="flex flex-col gap-4">{lista.map((c) => <CampoLeitura key={c.rotulo} rotulo={c.rotulo} valor={c.valor} />)}</div>

export function PerfilDados() {
  return <TelaCadastro titulo="Dados pessoais">
    <Campos lista={dadosPessoais} />
    <AvisoInfo esquema="aviso" tituloRegular titulo="Para alterar as informações, entre em contato com a secretaria da sua unidade." />
  </TelaCadastro>
}

export function PerfilEndereco() {
  return <TelaCadastro titulo="Endereço">
    <Campos lista={endereco} />
    <AvisoInfo esquema="aviso" tituloRegular titulo="Para realizar a atualização do seu endereço, contate a secretaria da sua unidade." />
  </TelaCadastro>
}

export function PerfilPolo() {
  const vazio = useScreenStatus() === 'vazio'
  return <TelaCadastro titulo="Polo EaD">
    {vazio
      ? <div className="flex flex-col items-center gap-4 p-4"><Ilustracao nome="vazio-registro" tamanho={106} /><p className="text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">Nenhum Polo Ead cadastrado</p></div>
      : <>
          <section className="flex flex-col gap-4"><h2 className="text-base leading-6 !font-bold tracking-[0.5px] !text-[#15161F]">Polo EaD</h2><CampoLeitura valor={polo.nome} /></section>
          <section className="flex flex-col gap-4"><h2 className="text-base leading-6 !font-bold tracking-[0.5px] !text-[#15161F]">Endereço</h2><Campos lista={polo.endereco} /></section>
        </>}
  </TelaCadastro>
}
