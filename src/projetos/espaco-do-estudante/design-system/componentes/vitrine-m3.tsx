import { useState } from 'react'
import { CalendarDays, Info, LayoutGrid, LayoutList, Pencil, Plus, Table2 } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { EmptyState } from '@/components/wf'
import { Bloco } from '@/pages/vitrine-ui'
import { BotaoSegmentado, Deslizante, DeslizanteIntervalo } from './selecao'
import { BotaoSuporte, DicaRica, Fab } from './flutuantes'
import { FolhaModal } from './folha-modal'
import { BuscaAberta } from './busca'
import { ItemDaLista, Lista } from './lista'
import { Ilustracao } from '../ilustracoes/ilustracao'

// Seções da vitrine: botão segmentado, deslizantes, FAB, dica rica e busca aberta. Registradas em src/projetos/vitrines.ts.
const caixa = 'w-[360px] space-y-4 rounded-xl bg-white p-4'

export function VitrineSelecao() {
  const [visao, setVisao] = useState<string | string[]>('lista')
  const [dias, setDias] = useState<string | string[]>(['seg', 'qua'])
  const [vol, setVol] = useState(40)
  const [nota, setNota] = useState(6)
  const [faixa, setFaixa] = useState<[number, number]>([20, 70])
  return <div className="space-y-6">
    <Bloco titulo="BotaoSegmentado (Button_Segmented)" nota="escolha única ou múltipla; 48px ou pequeno (40px)">
      <div className={caixa}>
        <BotaoSegmentado rotulo="Visualização" valor={visao} onChange={setVisao} segmentos={[{ id: 'lista', rotulo: 'Lista', icone: <LayoutList /> }, { id: 'grade', rotulo: 'Grade', icone: <LayoutGrid /> }, { id: 'tabela', rotulo: 'Tabela', icone: <Table2 /> }]} />
        <BotaoSegmentado rotulo="Dias" multiplo pequeno valor={dias} onChange={setDias} segmentos={['seg', 'ter', 'qua', 'qui', 'sex'].map((d) => ({ id: d, rotulo: d[0].toUpperCase() + d.slice(1) }))} />
      </div>
    </Bloco>
    <Bloco titulo="Deslizante e DeslizanteIntervalo (Sliders)" nota="contínuo, discreto (pontos) e intervalo; teclado pelas setas">
      <div className={caixa}>
        <Deslizante rotulo="Volume" valor={vol} onChange={setVol} mostrarValor />
        <Deslizante rotulo="Nota" valor={nota} onChange={setNota} min={0} max={10} passo={1} pontos mostrarValor />
        <DeslizanteIntervalo rotulo="Faixa de preço" valor={faixa} onChange={setFaixa} />
        <p className="text-xs text-[#444655]">Intervalo: {faixa[0]} a {faixa[1]}</p>
      </div>
    </Bloco>
  </div>
}

function ExemploFolhaModal() {
  const [aberta, setAberta] = useState<false | 'titulo' | 'livre'>(false)
  return <Bloco titulo="FolhaModal (Modal sheet + Header_ModalSheet)" nota="sobe da base sobre scrim 50%, raio 28, alça e fechar; com título (Type=Double) ou com o topo livre (foto)">
    <div className="flex gap-3">
      <Button type="button" variant="outline" onClick={() => setAberta('titulo')}>Com título</Button>
      <Button type="button" variant="outline" onClick={() => setAberta('livre')}>Com foto no topo</Button>
    </div>
    <FolhaModal aberto={!!aberta} onFechar={() => setAberta(false)} titulo={aberta === 'titulo' ? 'Aviso' : undefined} rotulo="Exemplo">
      {aberta === 'livre' && <div className="h-[142px] bg-gradient-to-br from-[var(--edu-p-900)] to-[var(--edu-p-500)]" />}
      <div className="flex flex-col gap-1 p-4 pb-8"><p className="text-[22px] leading-7">Título do conteúdo</p><p className="text-sm leading-5 tracking-[0.3px] text-[#8B8B97]">Há 3 horas</p></div>
    </FolhaModal>
  </Bloco>
}
export function VitrineFlutuantes() {
  return <div className="space-y-6">
    <ExemploFolhaModal />
    <Bloco titulo="BotaoSuporte (Button_Icon da Home, Icon-Suport)" nota="fixo sobre a Home, leva ao atendimento; 44px na cor principal com contador">
      <div className="flex items-center gap-4 rounded-xl bg-white p-4"><BotaoSuporte contador={5} /><BotaoSuporte /></div>
    </Bloco>
    <Bloco titulo="Fab (FAB_Small e Extended FAB)" nota="primária, secundária, terciária e superfície; pequeno 40, médio 56, grande 96">
      <div className="flex flex-wrap items-end gap-4 rounded-xl bg-white p-4">
        <Fab icone={<Plus />} rotulo="Nova publicação" tamanho="pequeno" />
        <Fab icone={<Pencil />} rotulo="Editar" hierarquia="secundaria" />
        <Fab icone={<CalendarDays />} rotulo="Agendar" hierarquia="terciaria" />
        <Fab icone={<Plus />} rotulo="Adicionar" hierarquia="superficie" tamanho="grande" />
        <Fab icone={<Plus />} rotulo="Nova mensagem" estendido />
      </div>
    </Bloco>
    <Bloco titulo="DicaRica (Tooltip e Rich Tooltip)" nota="abre ao clicar/tocar; estilo destaque (azul EducaUI) ou superficie (M3)">
      <div className="flex flex-wrap items-center gap-4 rounded-xl bg-white p-4">
        <DicaRica titulo="Frequência mínima" descricao="Você precisa de 75% de presença em cada unidade curricular para ser aprovado."><Button size="icon-sm" variant="outline" aria-label="Sobre frequência"><Info /></Button></DicaRica>
        <DicaRica estilo="superficie" titulo="Boleto vencido" descricao="Depois do vencimento, o valor é atualizado com juros." acao={<Button size="sm" variant="ghost">Ver detalhes</Button>}><Button size="sm" variant="outline">Dica do M3</Button></DicaRica>
      </div>
    </Bloco>
  </div>
}

const opcoes = ['Declaração de matrícula', 'Histórico escolar', 'Boletim', 'Certificado de conclusão', 'Carteira de transporte']

export function VitrineBusca() {
  const [termo, setTermo] = useState('')
  const [aberta, setAberta] = useState(true)
  const achados = opcoes.filter((o) => o.toLowerCase().includes(termo.toLowerCase()))
  return <Bloco titulo="BuscaAberta (Search_View)" nota='modo "tela-cheia" (padrão) ou "modal"; resultados com ItemLista; vazio com a ilustração vazio-busca'>
    <div className="w-[360px] overflow-hidden rounded-xl bg-white" style={{ height: 420 }}>
      {aberta ? <BuscaAberta valor={termo} onChange={setTermo} onFechar={() => setAberta(false)} placeholder="Buscar documento"
        vazio={termo && !achados.length ? <EmptyState semBorda ilustracao={<Ilustracao nome="vazio-busca" tamanho={96} />} title="Nada encontrado" description={`Nenhum documento com "${termo}".`} /> : undefined}>
        {achados.length ? <Lista>{achados.map((o) => <ItemDaLista key={o} titulo={o} onClick={() => {}} />)}</Lista> : null}
      </BuscaAberta> : <div className="grid h-full place-items-center"><Button variant="outline" onClick={() => setAberta(true)}>Abrir busca</Button></div>}
    </div>
  </Bloco>
}
