import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, CalendarDays, Maximize, Minimize, Presentation, X } from '@/components/icons'
import { Button } from '@/components/ui/button'

type Tipo = 'lista' | 'entregas' | 'cronograma' | 'perfis' | 'prototipo'
// Exemplo de apresentação (conteúdo placeholder). Substitua título, texto e dados pelos do seu projeto;
// o mecanismo (slides, tela cheia, navegação por teclado) continua funcionando sem alterações.
const slides: { title: string; eyebrow: string; lead: string; tipo: Tipo; items: string[] }[] = [
  {
    title: 'Objetivo do projeto',
    eyebrow: 'Por que construir · exemplo',
    lead: 'Texto de exemplo: descreva aqui por que este protótipo está sendo construído e qual problema ele resolve.',
    tipo: 'lista',
    items: ['Ponto de exemplo 1: o que melhora com a nova solução.', 'Ponto de exemplo 2: o que fica mais seguro ou controlado.', 'Ponto de exemplo 3: o que deixa de ser feito manualmente.'],
  },
  {
    title: 'O que a primeira entrega traz',
    eyebrow: 'Primeira entrega · exemplo',
    lead: 'Resuma aqui os blocos de funcionalidade que compõem a primeira entrega.',
    tipo: 'entregas',
    items: [],
  },
  {
    title: 'O que não entra nesta entrega',
    eyebrow: 'Fora do escopo · exemplo',
    lead: 'Liste o que foi deixado de fora deste primeiro momento, para alinhar expectativas.',
    tipo: 'lista',
    items: ['Item de exemplo fora do escopo 1.', 'Item de exemplo fora do escopo 2.', 'Item de exemplo fora do escopo 3.'],
  },
  {
    title: 'Cronograma proposto',
    eyebrow: 'Proposta de planejamento · exemplo',
    lead: 'Sequência sugerida para discussão. Substitua pelas frentes e datas reais do seu projeto.',
    tipo: 'cronograma',
    items: [],
  },
  {
    title: 'Os perfis de exemplo',
    eyebrow: 'Quem faz o quê · exemplo',
    lead: 'Cada perfil vê só o que é seu e acompanha, na mesma plataforma, o andamento do que depende dele.',
    tipo: 'perfis',
    items: [],
  },
  {
    title: 'Agora, o protótipo',
    eyebrow: 'Antes de abrir o sistema',
    lead: 'O que vamos mostrar é um protótipo: como o apartamento decorado de um prédio que ainda será construído.',
    tipo: 'prototipo',
    items: [],
  },
]

// Ilustração da analogia: o apartamento decorado (pronto para visitar) e os andares ainda em projeto
function Predio() {
  return (
    <svg viewBox="0 0 360 330" role="img" aria-label="Prédio com o apartamento do térreo decorado e os andares de cima apenas projetados" className="h-full w-full">
      <rect x="0" y="292" width="360" height="38" rx="6" fill="#DDE5EC" />
      <rect x="40" y="40" width="280" height="252" rx="6" fill="none" stroke="#8063BF" strokeWidth="2.5" strokeDasharray="8 6" />
      <g stroke="#8063BF" strokeWidth="1.5" strokeDasharray="5 5" fill="none"><line x1="40" y1="124" x2="320" y2="124" /><line x1="40" y1="208" x2="320" y2="208" /><line x1="180" y1="40" x2="180" y2="208" /></g>
      <g fill="#EADFFF" stroke="#8063BF" strokeWidth="1.5" strokeDasharray="4 4"><rect x="62" y="62" width="96" height="40" rx="3" /><rect x="202" y="62" width="96" height="40" rx="3" /><rect x="62" y="146" width="96" height="40" rx="3" /><rect x="202" y="146" width="96" height="40" rx="3" /></g>
      <rect x="40" y="208" width="280" height="84" rx="4" fill="#FFF3E6" stroke="#E84910" strokeWidth="3" />
      <rect x="52" y="222" width="256" height="70" fill="#FFE3C7" />
      <rect x="64" y="252" width="86" height="30" rx="8" fill="#1670FA" /><rect x="64" y="238" width="86" height="20" rx="8" fill="#2D90FF" />
      <rect x="172" y="262" width="62" height="6" rx="2" fill="#7A2514" /><rect x="178" y="268" width="5" height="20" fill="#7A2514" /><rect x="223" y="268" width="5" height="20" fill="#7A2514" />
      <rect x="180" y="248" width="46" height="14" rx="3" fill="#F8833F" />
      <rect x="252" y="226" width="40" height="34" rx="2" fill="#BCE6D3" stroke="#008257" strokeWidth="2" /><line x1="272" y1="226" x2="272" y2="260" stroke="#008257" strokeWidth="2" />
      <path d="M268 292 v-20 q-14-8-12-22 q12 4 12 22 q0-20 14-24 q4 14-14 24" fill="#008257" />
      <rect x="244" y="282" width="48" height="10" rx="2" fill="#7A2514" />
      <g fontFamily="Inter, system-ui, sans-serif" fontWeight="700" fontSize="14">
        <text x="180" y="28" textAnchor="middle" fill="#50348A">Andares em projeto</text>
        <text x="180" y="316" textAnchor="middle" fill="#A83612">Apartamento decorado: dá para entrar</text>
      </g>
    </svg>
  )
}

const meses = ['Mês 1', 'Mês 2', 'Mês 3', 'Mês 4', 'Mês 5', 'Mês 6'] as const
const cronograma = [
  { frente: 'Frente de exemplo 1', inicio: 0, duracao: 2, entrega: 'Entrega de exemplo' },
  { frente: 'Frente de exemplo 2', inicio: 1, duracao: 2, entrega: 'Entrega de exemplo' },
  { frente: 'Frente de exemplo 3', inicio: 2, duracao: 2, entrega: 'Entrega de exemplo' },
  { frente: 'Frente de exemplo 4', inicio: 3, duracao: 2, entrega: 'Entrega de exemplo' },
  { frente: 'Fechamento', inicio: 4, duracao: 1, entrega: 'Fechamento', marco: true },
  { frente: 'Homologação e entrega', inicio: 5, duracao: 1, entrega: 'Homologação', marco: true },
] as const

const modulosMvp = [
  { titulo: 'Bloco de exemplo 1', pontos: ['Ponto de exemplo sobre o que este bloco faz.', 'Outro ponto de exemplo.'] },
  { titulo: 'Bloco de exemplo 2', pontos: ['Ponto de exemplo sobre o que este bloco faz.', 'Outro ponto de exemplo.'] },
  { titulo: 'Bloco de exemplo 3', pontos: ['Ponto de exemplo sobre o que este bloco faz.', 'Outro ponto de exemplo.'] },
  { titulo: 'Bloco de exemplo 4', pontos: ['Ponto de exemplo sobre o que este bloco faz.', 'Outro ponto de exemplo.'] },
  { titulo: 'Bloco de exemplo 5', pontos: ['Ponto de exemplo sobre o que este bloco faz.', 'Outro ponto de exemplo.'] },
  { titulo: 'Bloco de exemplo 6', pontos: ['Ponto de exemplo sobre o que este bloco faz.', 'Outro ponto de exemplo.'] },
] as const

const perfis = [
  { nome: 'Perfil Exemplo A', papel: 'Descrição de exemplo do papel', cor: 'border-[#BDD9FF] bg-[#F1F7FF]', titulo: 'text-[#164194]', pontos: ['Ação de exemplo deste perfil.', 'Outra ação de exemplo.', 'Outra ação de exemplo.'] },
  { nome: 'Perfil Exemplo B', papel: 'Descrição de exemplo do papel', cor: 'border-[#FDD1AB] bg-[#FFF7F0]', titulo: 'text-[#A83612]', pontos: ['Ação de exemplo deste perfil.', 'Outra ação de exemplo.', 'Outra ação de exemplo.'] },
  { nome: 'Administrador', papel: 'Descrição de exemplo do papel', cor: 'border-[#BCE6D3] bg-[#F1FBF6]', titulo: 'text-[#006B49]', pontos: ['Ação de exemplo deste perfil.', 'Outra ação de exemplo.', 'Outra ação de exemplo.'] },
] as const

const temas = [
  { fundo: 'bg-gradient-to-br from-[#FFF0E5] via-white to-[#E8F4FF]', faixa: 'bg-gradient-to-r from-[#E84910] via-[#F8833F] to-[#1670FA]', titulo: 'text-[#7A2514]', bloco: 'border-[#FDD1AB] bg-[#FFF7F0]', numero: 'bg-[#FFE3D1] text-[#A83612]', detalhe: 'bg-[#E84910]' },
  { fundo: 'bg-gradient-to-br from-[#EAF4FF] via-white to-[#F1F7FF]', faixa: 'bg-gradient-to-r from-[#164194] to-[#2D90FF]', titulo: 'text-[#164194]', bloco: 'border-[#BDD9FF] bg-[#F1F7FF]', numero: 'bg-[#DCEBFF] text-[#164194]', detalhe: 'bg-[#2D90FF]' },
  { fundo: 'bg-gradient-to-br from-[#FFF2E9] via-white to-[#FFF9EC]', faixa: 'bg-gradient-to-r from-[#C63D0D] to-[#F5A524]', titulo: 'text-[#9B3412]', bloco: 'border-[#FDD1AB] bg-[#FFF8EF]', numero: 'bg-[#FFE6D3] text-[#A83612]', detalhe: 'bg-[#F8833F]' },
  { fundo: 'bg-gradient-to-br from-[#E8F8F0] via-white to-[#EAF4FF]', faixa: 'bg-gradient-to-r from-[#008257] to-[#1670FA]', titulo: 'text-[#006B49]', bloco: 'border-[#BCE6D3] bg-[#F1FBF6]', numero: 'bg-[#D9F4E7] text-[#006B49]', detalhe: 'bg-[#008257]' },
  { fundo: 'bg-gradient-to-br from-[#F0EEFF] via-white to-[#EAF4FF]', faixa: 'bg-gradient-to-r from-[#6546A4] to-[#1670FA]', titulo: 'text-[#50348A]', bloco: 'border-[#D8CFFA] bg-[#F8F6FF]', numero: 'bg-[#E9E2FF] text-[#50348A]', detalhe: 'bg-[#8063BF]' },
] as const

export function MvpPresentation({ onClose }: { onClose: () => void }) {
  const [index, setIndex] = useState(0)
  const stage = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)
  const raiz = useRef<HTMLElement>(null)
  // Tela cheia: pede ao navegador; sem permissão (ex.: embutido), a apresentação cobre a janela. Esc volta para a apresentação.
  const [cheia, setCheia] = useState(false)
  const [cobre, setCobre] = useState(false)
  const slide = slides[index]
  const tema = temas[index % temas.length]
  const alternarTelaCheia = () => {
    if (document.fullscreenElement) document.exitFullscreen()
    else if (cobre) { setCobre(false); setCheia(false) }
    else raiz.current?.requestFullscreen().catch(() => { setCobre(true); setCheia(true) })
  }
  useLayoutEffect(() => {
    const element = stage.current
    if (!element) return
    const maximo = cheia ? 3 : 1
    const fit = () => setScale(Math.max(0.1, Math.min(maximo, (element.clientWidth - 48) / 1200, (element.clientHeight - 48) / 675)))
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(element)
    return () => observer.disconnect()
  }, [cheia])
  useEffect(() => {
    const onChange = () => setCheia(document.fullscreenElement === raiz.current)
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])
  useEffect(() => {
    // Esc em tela cheia só sai dela: a casca não pode fechar a apresentação junto
    const onEsc = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !(cobre || document.fullscreenElement === raiz.current)) return
      event.stopImmediatePropagation()
      event.preventDefault()
      if (cobre) { setCobre(false); setCheia(false) }
      else document.exitFullscreen()
    }
    window.addEventListener('keydown', onEsc, true)
    return () => window.removeEventListener('keydown', onEsc, true)
  }, [cobre])
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
      const target = event.target as HTMLElement | null
      if (target?.isContentEditable || (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))) return
      if (event.key === 'f' || event.key === 'F') alternarTelaCheia()
      else if (event.key === 'ArrowRight' || event.key === 'PageDown') setIndex((current) => Math.min(current + 1, slides.length - 1))
      else if (event.key === 'ArrowLeft' || event.key === 'PageUp') setIndex((current) => Math.max(current - 1, 0))
      else if (event.key === 'Home') setIndex(0)
      else if (event.key === 'End') setIndex(slides.length - 1)
      else return
      event.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [cobre])
  return <section ref={raiz} className={`flex min-h-0 flex-1 flex-col bg-background text-foreground${cobre ? ' fixed inset-0 z-50' : ''}`} aria-label="Apresentação do MVP">
    <header className="flex items-center gap-3 border-b px-6 py-4">
      <span className="flex size-9 items-center justify-center rounded-xl bg-[#FFE3D1] text-[#C63D0D]"><Presentation className="size-5" /></span>
      <div className="min-w-0 flex-1"><h2 className="font-semibold">Apresentação do MVP</h2><p className="text-xs text-muted-foreground">Exemplo de apresentação · proposta para discussão</p></div>
      <Button size="sm" variant="outline" aria-pressed={cheia} tooltip={cheia ? 'Sair da tela cheia (Esc)' : 'Ver em tela cheia (F)'} onClick={alternarTelaCheia}>{cheia ? <Minimize /> : <Maximize />} {cheia ? 'Sair da tela cheia' : 'Tela cheia'}</Button>
      <Button size="icon-sm" variant="ghost" aria-label="Fechar apresentação" tooltip="Fechar apresentação" onClick={onClose}><X /></Button>
    </header>
    <div ref={stage} className="flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-[#172A42] p-3 md:p-6">
      <div className="relative shrink-0" style={{ width: 1200 * scale, height: 675 * scale }}>
      <article key={index} aria-label={`Slide ${index + 1}: ${slide.title}`} className={`absolute left-0 top-0 h-[675px] w-[1200px] overflow-hidden rounded-sm border border-white/30 p-14 text-[#22272A] shadow-2xl ${tema.fundo}`} style={{ transform: `scale(${scale})`, transformOrigin: 'top left' }}>
        <div aria-hidden="true" className={`pointer-events-none absolute -right-20 -top-28 size-72 rounded-full opacity-10 blur-3xl ${tema.detalhe}`} />
        <div className={`relative flex items-center justify-between gap-4 rounded-2xl px-5 py-3 text-white shadow-md ${tema.faixa}`}>
          <p className="text-xs font-bold uppercase tracking-[0.16em] sm:text-sm">{slide.eyebrow}</p>
          <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold tabular-nums">{String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}</span>
        </div>
        <h3 className={`relative mt-6 text-6xl font-bold tracking-tight ${tema.titulo}`}>{slide.title}</h3>
        <p className="relative mt-6 max-w-3xl border-l-4 border-current pl-4 text-xl leading-relaxed text-[#3D4448]" style={{ borderColor: ['#E84910', '#8063BF', '#1670FA', '#F8833F', '#008257'][index % 5] }}>{slide.lead}</p>
        {slide.tipo === 'lista' ? <ol className="relative mt-8 max-w-4xl divide-y divide-[#D9DEE3] border-y border-[#D9DEE3]">{slide.items.map((item, itemIndex) => <li key={item} className="flex items-center gap-5 py-4 text-xl leading-snug"><span className={`w-8 shrink-0 font-bold tabular-nums ${tema.titulo}`}>{String(itemIndex + 1).padStart(2, '0')}</span><span>{item}</span></li>)}</ol> : slide.tipo === 'cronograma' ? <div aria-label="Cronograma de projeto proposto até março de 2027" className="relative mt-8 overflow-hidden rounded-xl border border-[#F3C9A8] bg-white/85 shadow-sm">
          <div className="grid h-10 items-center bg-[#FCE8D7] text-center text-sm font-bold text-[#9B3412]" style={{ gridTemplateColumns: '220px repeat(6, minmax(0, 1fr))' }}><span className="flex items-center gap-2 px-4 text-left"><CalendarDays className="size-4" />Frentes</span>{meses.map((mes) => <span key={mes} className="border-l border-[#F3C9A8]">{mes}</span>)}</div>
          <ol>{cronograma.map((fase) => <li key={fase.frente} className="grid h-9 items-center border-t border-[#F4DDCB] text-sm" style={{ gridTemplateColumns: '220px repeat(6, minmax(0, 1fr))' }}>
            <span className="truncate px-4 font-medium text-[#753010]" title={fase.frente}>{fase.frente}</span>
            {meses.map((mes, monthIndex) => <span key={mes} aria-hidden="true" className="h-full border-l border-[#F4DDCB]" style={{ gridColumn: monthIndex + 2, gridRow: 1 }} />)}
            <span className={`z-10 mx-1 flex h-6 items-center overflow-hidden rounded-md px-2 text-xs font-semibold text-white shadow-sm ${'marco' in fase ? 'bg-[#1670FA]' : 'bg-[#D65A25]'}`} style={{ gridColumn: `${fase.inicio + 2} / span ${fase.duracao}`, gridRow: 1 }} title={fase.entrega}><span className="truncate">{fase.entrega}</span></span>
          </li>)}</ol>
        </div> : slide.tipo === 'entregas' ? <div className="relative mt-7 grid grid-cols-3 gap-4">{modulosMvp.map((modulo, position) => <section key={modulo.titulo} className="rounded-xl border border-[#D8CFFA] bg-white/85 p-5 shadow-sm">
          <div className="flex items-start gap-3"><span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#E9E2FF] text-xs font-bold text-[#50348A]">{String(position + 1).padStart(2, '0')}</span><h4 className="text-lg font-bold leading-tight text-[#50348A]">{modulo.titulo}</h4></div>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-base leading-snug text-[#3D4448]">{modulo.pontos.map((ponto) => <li key={ponto}>{ponto}</li>)}</ul>
        </section>)}</div> : slide.tipo === 'perfis' ? <div className="relative mt-7 grid grid-cols-3 gap-4">{perfis.map((perfil) => <section key={perfil.nome} className={`rounded-xl border p-5 shadow-sm ${perfil.cor}`}>
          <h4 className={`text-2xl font-bold leading-tight ${perfil.titulo}`}>{perfil.nome}</h4>
          <p className="mt-1 text-sm font-semibold text-[#3D4448]">{perfil.papel}</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-snug text-[#3D4448]">{perfil.pontos.map((ponto) => <li key={ponto}>{ponto}</li>)}</ul>
        </section>)}</div> : <div className="relative mt-5 grid grid-cols-[360px_1fr] items-center gap-8">
          <div className="h-[330px] rounded-xl border border-[#D8CFFA] bg-white/85 p-3 shadow-sm"><Predio /></div>
          <ul className="space-y-3">{[
            ['Apartamento decorado', 'Dá para entrar, andar pelos cômodos e opinar antes de a obra começar.'],
            ['O protótipo', 'Vocês vão navegar pelas telas de cada perfil, clicar e ver como o trabalho acontece. Os dados são de exemplo.'],
            ['Por que fazer assim', 'Mudar uma parede na planta custa pouco. Mudar com o prédio pronto custa muito.'],
          ].map(([titulo, texto], itemIndex) => <li key={titulo} className="flex gap-3 rounded-xl border border-[#D8CFFA] bg-[#F8F6FF] p-4 shadow-sm"><span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#E9E2FF] text-xs font-bold text-[#50348A]">{String(itemIndex + 1).padStart(2, '0')}</span><span className="text-base leading-snug text-[#3D4448]"><strong className="block text-lg text-[#50348A]">{titulo}</strong>{texto}</span></li>)}</ul>
        </div>}
      </article>
      </div>
    </div>
    <footer className="border-t bg-card px-6 py-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">Use <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono">←</kbd> <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono">→</kbd> para navegar · <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono">Home</kbd> e <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono">End</kbd> para ir ao início ou fim · <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono">F</kbd> tela cheia e <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono">Esc</kbd> volta</p>
        <div className="flex items-center gap-2"><Button size="sm" variant="outline" disabled={index === 0} onClick={() => setIndex(index - 1)}><ArrowLeft /> Anterior</Button><Button size="sm" disabled={index === slides.length - 1} onClick={() => setIndex(index + 1)}>Próximo <ArrowRight /></Button></div>
      </div>
    </footer>
  </section>
}
