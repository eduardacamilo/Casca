import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft } from '@/components/icons'
import { TelaMobile } from '@/components/wf'
import { cn } from '@/lib/utils'
import simbolo from '../design-system/marca/svg/simbolo-espaco-estudante.svg'
import { FolhaCurso } from './home-extras'
import { rotasEstudante } from './rotas-estudante'

// "Descubra as possibilidades do seu futuro" (Figma ↳ Estudante, Home: Perguntas, Perguntas 1–6, Analisando, Resultados).
// Abre pelo banner de desconto da Home do estudante novo. Fluxo: início → 3 perguntas → analisando (automático) →
// cursos recomendados; "Refazer teste" volta à 1ª pergunta. Dados fictícios.
const perguntas = [
  { titulo: 'Qual dessas áreas te interessa mais?', opcoes: [['💻', 'Tecnologia'], ['🏥', 'Saúde'], ['💼', 'Negócios'], ['🎨', 'Artes e Design'], ['🔬', 'Ciências Humanas']] },
  { titulo: 'Qual seu objetivo com um novo curso?', opcoes: [['💼', 'Preparação para o mercado de trabalho'], ['📚', 'Melhorar notas'], ['⚒️', 'Desenvolver novas habilidades']] },
  { titulo: 'Quantas horas por semana você tem para estudar?', opcoes: [['🕑', 'Menos de 1 hora'], ['🕑', '1-3 horas'], ['🕑', 'Mais de 3 horas']] },
]
const recomendados = [
  { area: '🧑‍💻 Tecnologia', cursos: [{ tipo: 'Técnico', modo: 'EAD', nome: 'Ensino Médio com Itinerário de Aprofundamento da Formação Geral Básica', cor: 'from-[#000533] to-[#3449E6]' }, { tipo: 'Técnico', modo: 'EAD', nome: 'Excel avançado', cor: 'from-[#00117D] to-[#5166FF]' }] },
  { area: '🌞 Energia', cursos: [{ tipo: 'Curso profissional', modo: 'Presencial', nome: 'Dimensionador e Instalador de Sistemas Fotovoltaicos com Carregador de Veículos Elétricos', cor: 'from-[#107CD1] to-[#86C9FF]' }, { tipo: 'Curso profissional', modo: 'Presencial', nome: 'Técnico em Sistemas de Energia Renovável', cor: 'from-[#0A6954] to-[#3FCAAC]' }] },
  { area: '📈 Gestão, Logística e Segurança do Trabalho', cursos: [{ tipo: 'Curso profissional', modo: 'EAD', nome: 'Noções de Macroeconomia para Negócios Internacionais', cor: 'from-[#15161F] to-[#444655]' }, { tipo: 'Curso profissional', modo: 'Presencial', nome: 'Planejamento e Controle da Produção', cor: 'from-[#003C6B] to-[#2196F3]' }] },
]

// Fundo azul com quadradinhos (Figma): faixas decorativas no topo e na base.
const quadrados = (semente: number) => Array.from({ length: 26 }, (_, i) => ({ x: (i * 37 + semente * 13) % 340, y: (i * 23 + semente * 7) % 110, o: 0.12 + ((i * 7) % 5) * 0.05 }))
function Fundo({ claro }: { claro?: boolean }) {
  return <div aria-hidden className={cn('pointer-events-none absolute inset-0 overflow-hidden', claro ? 'h-[136px] bg-gradient-to-b from-[#7CC0F5] to-[#1C7BD6]' : 'bg-gradient-to-b from-[#7CC0F5] via-[#2E8BE0] to-[#0F74D0]')}>
    {quadrados(1).map((q, i) => <span key={`t${i}`} className="absolute size-[18px] bg-white" style={{ left: q.x, top: q.y, opacity: q.o }} />)}
    {!claro && quadrados(2).map((q, i) => <span key={`b${i}`} className="absolute size-[18px] bg-[#29C4EA]" style={{ left: q.x, bottom: q.y, opacity: q.o + 0.3 }} />)}
  </div>
}
const Simbolo = ({ tamanho = 72 }: { tamanho?: number }) => <span className="grid place-items-center rounded-2xl bg-white shadow-[0_4px_12px_rgb(0_0_0/0.15)]" style={{ width: tamanho, height: tamanho }}><img src={simbolo} alt="Espaço do Estudante" style={{ width: tamanho * 0.62, height: tamanho * 0.62 }} /></span>
const Cupom = ({ valor }: { valor: string }) => <span aria-hidden className="relative grid h-[100px] w-[90px] rotate-[8deg] place-items-center rounded-xl border-2 border-white bg-[#EAEFF3] shadow-md"><span className="text-center leading-none font-bold text-[#3449E6]"><span className="block text-[36px]">{valor}</span><span className="text-base italic">%Off</span></span></span>

function BotaoTopo({ rotulo, onClick }: { rotulo: string; onClick: () => void }) {
  return <button type="button" onClick={onClick} className="absolute top-2 left-3 z-10 flex items-center gap-0.5 rounded-full px-1 py-1 text-sm font-medium text-white active:scale-95"><ChevronLeft className="size-5" aria-hidden />{rotulo}</button>
}

type Etapa = 'inicio' | 0 | 1 | 2 | 'analisando' | 'resultado'

export default function DescubraSeuFuturo() {
  const navigate = useNavigate()
  const [etapa, setEtapa] = useState<Etapa>('inicio')
  const [respostas, setRespostas] = useState<(string | null)[]>([null, null, null])
  const [curso, setCurso] = useState(false)
  useEffect(() => {
    if (etapa !== 'analisando') return
    const t = window.setTimeout(() => setEtapa('resultado'), 1800)
    return () => window.clearTimeout(t)
  }, [etapa])
  const sair = () => navigate(rotasEstudante.inicio)
  const pergunta = typeof etapa === 'number' ? perguntas[etapa] : null
  const escolhida = typeof etapa === 'number' ? respostas[etapa] : null
  const avancar = () => { if (typeof etapa === 'number') setEtapa(etapa < perguntas.length - 1 ? ((etapa + 1) as Etapa) : 'analisando') }

  if (etapa === 'resultado') return <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-[#F2F4F6]">
    <div className="relative">
      <Fundo claro />
      <BotaoTopo rotulo="Voltar" onClick={sair} />
      <div className="relative flex flex-col items-center gap-3 px-4 pt-20">
        <Simbolo tamanho={56} />
        <h1 className="text-center text-[22px] leading-7 font-bold !text-[#15161F]">Pronto para o próximo passo no seu futuro?</h1>
      </div>
    </div>
    <div className="space-y-6 py-4">
      <div className="relative mx-4 flex h-[90px] items-center overflow-hidden rounded-xl bg-white px-6">
        <span className="relative z-10 max-w-[170px]"><span className="block text-xs leading-4 text-[#15161F]">Não perca essa oportunidade de investir no seu futuro!</span><span className="mt-1 block text-[10px] text-[#444655]">Válido até 24/12</span></span>
        <span className="absolute -top-2 right-2 scale-75"><Cupom valor="30" /></span>
      </div>
      {recomendados.map((g) => <section key={g.area} className="space-y-3">
        <h2 className="px-4 text-base leading-6 font-bold !text-[#15161F]">{g.area}</h2>
        <div className="flex gap-2 overflow-x-auto px-4 [scrollbar-width:none]">
          {g.cursos.map((c) => <button key={c.nome} type="button" onClick={() => setCurso(true)} className={cn('flex h-[140px] w-[266px] shrink-0 flex-col justify-end rounded-xl bg-gradient-to-br p-4 text-left text-white active:scale-[0.99]', c.cor)}>
            <span className="text-xs leading-4 font-bold">{c.tipo} • {c.modo}</span>
            <span className="mt-1 line-clamp-3 text-sm leading-5">{c.nome}</span>
          </button>)}
        </div>
      </section>)}
      <div className="space-y-3 px-4">
        <button type="button" onClick={() => { setRespostas([null, null, null]); setEtapa(0) }} className="h-10 w-full rounded-full border border-[#E1E7F8] bg-white text-sm font-medium text-[var(--edu-p-800)] active:scale-[0.99]">Refazer teste</button>
        <button type="button" onClick={() => navigate(rotasEstudante.ajuda)} className="h-10 w-full rounded-full border border-[#E1E7F8] bg-white text-sm font-medium text-[var(--edu-p-800)] active:scale-[0.99]">Entrar em contato</button>
      </div>
    </div>
    <FolhaCurso aberto={curso} onFechar={() => setCurso(false)} />
  </TelaMobile>

  return <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]">
    <div className="relative min-h-[calc(100dvh-var(--safe-top,0px))] min-h-[676px] overflow-hidden">
      <Fundo />
      {etapa !== 'analisando' && <BotaoTopo rotulo="Sair" onClick={sair} />}

      {etapa === 'inicio' && <div className="relative flex min-h-[676px] flex-col items-center px-8 pt-52 text-center">
        <Simbolo />
        <h1 className="mt-8 text-[28px] leading-9 font-bold !text-white">Descubra as possibilidade do seu futuro!</h1>
        <button type="button" onClick={() => setEtapa(0)} className="mt-8 h-11 w-full rounded-full bg-white text-base font-bold text-[#15161F] shadow-[0_4px_0_#C0C6FE] active:translate-y-0.5 active:shadow-none">Iniciar</button>
        <p className="mt-8 text-sm leading-5 text-white/80">Participe e tenha a chance de ganhar até 50%Off na sua primeira parcela</p>
        <div className="mt-6 flex -space-x-6"><span className="-rotate-12"><Cupom valor="20" /></span><Cupom valor="50" /></div>
      </div>}

      {pergunta && <div className="relative flex flex-col items-center px-8 pt-20">
        <Simbolo />
        <div className="mt-6 w-full rounded-2xl bg-white p-4">
          <div className="flex gap-1" role="progressbar" aria-label="Progresso do teste" aria-valuemin={1} aria-valuemax={perguntas.length} aria-valuenow={(etapa as number) + 1}>
            {perguntas.map((_, i) => <span key={i} className={cn('h-2 flex-1 rounded-full', i <= (etapa as number) ? 'bg-[#27862C]' : 'bg-[#E1E3E5]')} />)}
          </div>
          <h2 className="mt-4 text-center text-base leading-6 font-bold !text-[#15161F]">{pergunta.titulo}</h2>
          <div role="radiogroup" aria-label={pergunta.titulo} className="mt-6 space-y-2">
            {pergunta.opcoes.map(([emoji, texto]) => { const ativa = escolhida === texto; return <button key={texto} type="button" role="radio" aria-checked={ativa} onClick={() => setRespostas((r) => r.map((v, i) => (i === etapa ? texto : v)))}
              className={cn('flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border-2 px-3 py-2 text-sm leading-5 text-[#15161F] transition-colors active:scale-[0.99]', ativa ? 'border-[#27862C] bg-[#D0FFD2]' : 'border-[#E1E7F8] bg-[#EAEFF3]')}><span aria-hidden>{emoji}</span>{texto}</button> })}
          </div>
          <button type="button" disabled={!escolhida} onClick={avancar} className="mt-6 h-12 w-full rounded-full bg-primary text-base font-bold text-white transition-colors disabled:bg-[#C0C6FE]">{etapa === perguntas.length - 1 ? 'Enviar' : 'Continuar'}</button>
        </div>
      </div>}

      {etapa === 'analisando' && <div role="status" className="relative flex min-h-[676px] flex-col items-center justify-center gap-6">
        <span className="animate-pulse"><Simbolo /></span>
        <p className="text-base font-bold text-white">Analisando suas preferências</p>
      </div>}
    </div>
  </TelaMobile>
}
