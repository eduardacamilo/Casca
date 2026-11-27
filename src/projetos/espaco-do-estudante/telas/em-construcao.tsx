import type { ComponentType } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { EmptyState, TelaMobile } from '@/components/wf'
import { CabecalhoApp } from '../design-system/componentes/cabecalhos'
import { Ilustracao } from '../design-system/ilustracoes/ilustracao'
import { RodapeEstudante } from './navegacao-estudante'
import { rotasEstudante } from './rotas-estudante'

// Tela de destino ainda não prototipada: mantém a navegação do app funcionando (voltar, barra inferior) e diz qual
// quadro do Figma vai ocupar este lugar.
export function criarTelaEmConstrucao({ titulo, figma, aba }: { titulo: string; figma: string; aba?: string }): ComponentType {
  return function TelaEmConstrucao() {
    const navigate = useNavigate()
    const voltar = () => (history.length > 1 ? navigate(-1) : navigate(rotasEstudante.inicio))
    return <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" rodape={aba ? <RodapeEstudante ativo={aba} /> : undefined}>
      {aba ? <h1 className="px-4 pt-2 text-[22px] leading-7 font-semibold !text-[#15161F]">{titulo}</h1> : <CabecalhoApp titulo={titulo} inicio="voltar" onInicio={voltar} />}
      <EmptyState semBorda ilustracao={<Ilustracao nome="vazio-registro" tamanho={96} />} title="Tela ainda não prototipada"
        description={<>Esta tela será feita a partir do Figma: <strong>{figma}</strong>.</>}
        action={<Button variant="outline" onClick={() => navigate(rotasEstudante.inicio)}>Ir para o início</Button>} />
    </TelaMobile>
  }
}
