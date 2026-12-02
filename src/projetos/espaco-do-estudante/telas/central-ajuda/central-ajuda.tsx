import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PageHeader, TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { BarraContatoAjuda, CabecalhoCentralAjuda, CabecalhoTopicoAjuda, FolhaRespostaAjuda, ItemPerguntaAjuda, ItemTopicoAjuda, ListaAjuda } from '../../design-system/componentes/central-ajuda'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { totalNaoLidas, useConversas } from './conversas'
import { buscarPerguntas, topicosAjuda, todasPerguntas, type PerguntaAjuda } from './dados'

// Central de ajuda (Figma ↳ Estudante › Central de Ajuda - Novo, nó 96898:49298), FAQ: Tópicos (49300) e as perguntas
// de um tópico (Conta, 49450); a resposta sobe numa folha (49466) com 👍/👎. Voltar sai pela direita para a Home; o
// tópico e "Entrar em contato" entram pela direita; a aba Atendimento e Suporte leva ao atendimento (fase 3 do plano).
// A busca filtra perguntas e respostas de todos os tópicos (decisão do plano).
type Aberta = { pergunta: string; resposta: string }

export default function CentralAjuda() {
  const navegar = useNavegarComTransicao()
  const [busca, setBusca] = useState('')
  const [aberta, setAberta] = useState<Aberta>()
  const resultados = buscarPerguntas(busca)
  const buscando = busca.trim().length > 0
  return <>
    {!modoMobile && <PageHeader title="Central de ajuda" />}
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-[#F2F4F6]" rodape={<BarraContatoAjuda onClick={() => navegar(rotasEstudante.ajudaContato, 'entrar')} />}>
      <CabecalhoCentralAjuda aba="faq" onAba={(a) => a === 'atendimento' && navegar(rotasEstudante.atendimento)} busca={busca} onBusca={setBusca} naoLidas={totalNaoLidas(useConversas()) > 0} onVoltar={() => navegar(rotasEstudante.inicio, 'sair')} />
      {buscando
        ? <ListaAjuda vazio={resultados.length ? undefined : 'Nenhuma pergunta encontrada.'}>
            {resultados.map((q) => <ItemPerguntaAjuda key={`${q.topicoId}-${q.id}`} pergunta={q.pergunta} apoio={q.topico} onClick={() => setAberta({ pergunta: q.pergunta, resposta: q.resposta })} />)}
          </ListaAjuda>
        : <ListaAjuda>
            {topicosAjuda.map((t) => <ItemTopicoAjuda key={t.id} icone={t.icone} titulo={t.titulo} detalhe={t.detalhe} onClick={() => navegar(`${rotasEstudante.ajudaTopico}?topico=${t.id}`, 'entrar')} />)}
          </ListaAjuda>}
    </TelaMobile>
    <FolhaRespostaAjuda aberto={!!aberta} pergunta={aberta?.pergunta} resposta={aberta?.resposta} onFechar={() => setAberta(undefined)} />
  </>
}

/** Perguntas do tópico (Central de ajuda - conta, 49450): voltar sai pela direita para os tópicos. */
export function CentralAjudaTopico() {
  const navegar = useNavegarComTransicao()
  const [params] = useSearchParams()
  const topico = topicosAjuda.find((t) => t.id === params.get('topico')) ?? topicosAjuda[0]
  const [aberta, setAberta] = useState<PerguntaAjuda>()
  void todasPerguntas
  return <>
    {!modoMobile && <PageHeader title={`Central de ajuda · ${topico.titulo}`} />}
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-[#F2F4F6]">
      <CabecalhoTopicoAjuda titulo={topico.titulo} onVoltar={() => navegar(rotasEstudante.ajuda, 'sair')} />
      <ListaAjuda>{topico.perguntas.map((q) => <ItemPerguntaAjuda key={q.id} pergunta={q.pergunta} onClick={() => setAberta(q)} />)}</ListaAjuda>
    </TelaMobile>
    <FolhaRespostaAjuda aberto={!!aberta} pergunta={aberta?.pergunta} resposta={aberta?.resposta} onFechar={() => setAberta(undefined)} />
  </>
}
