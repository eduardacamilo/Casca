import { useState } from 'react'
import { Bloco } from '@/pages/vitrine-ui'
import { BarraPesquisa, CabecalhoPesquisa, CampoTextoPesquisa, CartaoPesquisa, CartaoRespostaFeedback, ConclusaoPesquisa, GrupoPesquisas, PerguntaEmojis, PerguntaOpcoes, SeletorMatricula, TituloSecaoPesquisa } from './pesquisas'
// Seção da vitrine: componentes de Pesquisas e Feedback (registrada em src/projetos/vitrines.ts).
export function VitrinePesquisas() {
  const [matricula, setMatricula] = useState('todas')
  const [emoji, setEmoji] = useState<string>()
  const [opcao, setOpcao] = useState<string>()
  const [texto, setTexto] = useState('')
  const [respostaAberta, setRespostaAberta] = useState(true)
  return <div className="flex flex-col gap-6">
    <Bloco titulo="Responder: cabeçalho, seção, perguntas e barra" nota="Top_App_Bar com o rascunho, título da seção, Novo_7_Reposta_Interação_Feedback (7 emojis), rádios com Detalhe sua resposta e a Botton bar pesquisa (7340 / 7383)">
      <div className="w-[360px] overflow-hidden rounded-xl bg-white">
        <CabecalhoPesquisa titulo="Pesquisa de satisfação SENAI" situacao="Em rascunho" onVoltar={() => undefined} />
        <div className="flex flex-col gap-6 px-4 py-3">
          <TituloSecaoPesquisa titulo="Atendimento e infraestrutura" subtitulo="Atendimento SESI SENAI" guia="Qual seu nível de satisfação em relação..." />
          <PerguntaEmojis pergunta="... ao atendimento da biblioteca?" valor={emoji} onChange={setEmoji} />
          <PerguntaOpcoes pergunta="Como você classifica a qualidade desse curso?" opcoes={['Abaixo do esperado', 'Dentro do esperado', 'Acima do esperado']} valor={opcao} onChange={setOpcao}
            detalhe={<CampoTextoPesquisa rotulo="Detalhe sua resposta" placeholder="Detalhe sua resposta" valor={texto} onChange={setTexto} />} />
        </div>
        <BarraPesquisa progresso={emoji && opcao ? 100 : emoji || opcao ? 50 : 0} onProximo={() => undefined} proximoDesativado={!emoji || !opcao} />
      </div>
    </Bloco>
    <Bloco titulo="CartaoRespostaFeedback" nota="Card_Info_Details_Feedback aberto e fechado, com o anexo (Resposta ao feedback 7639)">
      <div className="flex w-[360px] flex-col gap-4 rounded-xl bg-[#F2F4F6] p-4">
        <CartaoRespostaFeedback nome="André Henrique Carlos de Souza" data="05/07/2025" texto={['Obrigado por participar! A secretaria passa a atender das 7h às 20h.']} anexo={{ nome: 'Resultados', tamanho: '100 KB' }} aberto={respostaAberta} onAlternar={() => setRespostaAberta((v) => !v)} onAnexo={() => undefined} />
        <CartaoRespostaFeedback nome="Luísa Fernandes de Moura" data="02/07/2025" texto={['Sua sugestão foi encaminhada para a coordenação.']} aberto={false} onAlternar={() => undefined} />
      </div>
    </Bloco>
    <Bloco titulo="ConclusaoPesquisa" nota="Conclusão (7457): Ilustra_Ok, Card_Summary_Details e Sair">
      <div className="w-[360px] rounded-xl bg-white">
        <ConclusaoPesquisa titulo="Obrigado(a) pelo feedback!" texto="Sua resposta foi enviada!" resumo="Pesquisas e Feedback" linhas={[['Data', '15/10/2024'], ['Hora', '15:00 horas']]} onSair={() => undefined} />
      </div>
    </Bloco>
    <Bloco titulo="SeletorMatricula, GrupoPesquisas e CartaoPesquisa" nota="Select Neutral + Dropdown matricula (7629), Card_Action_Date_Status nas três situações e com respostas, grupo sem pesquisa (7339 / 7550)">
      <div className="flex w-[360px] flex-col gap-6 rounded-xl bg-[#F2F4F6] p-4">
        <SeletorMatricula valor={matricula} onChange={setMatricula} opcoes={[{ id: 'todas', curso: 'Todas as matrículas' }, { id: 'psicologia', numero: '1141766', curso: 'Psicologia - Graduação' }]} />
        <GrupoPesquisas titulo="Pesquisa de Entrada"><CartaoPesquisa titulo="Psicologia - Graduação" periodo="10/05/2025 a 30/08/2025" situacao="Aguardando" onClick={() => undefined} /></GrupoPesquisas>
        <GrupoPesquisas titulo="Pesquisa de Saída" vazio />
        <GrupoPesquisas titulo="Feedback sobre Serviços">
          <CartaoPesquisa titulo="Pesquisa de satisfação SENAI" periodo="01/07/2025 a 30/09/2025" situacao="Em andamento" onClick={() => undefined} />
          <CartaoPesquisa titulo="Pesquisa de satisfação SESI" periodo="08/02/2025 a 28/02/2025" situacao="Concluído" respostas={2} onClick={() => undefined} />
        </GrupoPesquisas>
      </div>
    </Bloco>
  </div>
}
