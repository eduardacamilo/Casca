import { useRef, useState, type CSSProperties } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle2, FileCheck2, FileText, ListChecks, Play, ReceiptText, RotateCcw, UsersRound, type LucideIcon } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

// Exemplo genérico de "história guiada" de um processo. Troque os passos pelos do seu processo real;
// o mecanismo (navegação por fases, barra de progresso, decisões e detalhes) continua igual.
type Choice = { label: string; result: string }
type Detalhe = { rotulo: string; ator: string; path?: string }
type StoryStep = {
  id: string
  phaseLabel: string
  navLabel: string
  title: string
  sentence: string
  actor: string
  action: string
  result: string
  meaning: string
  icon: LucideIcon
  detalhes: Detalhe[]
  question?: string
  choices?: Choice[]
}

const steps: StoryStep[] = [
  {
    id: 'solicitacao', phaseLabel: 'Fase 1 · Solicitação', navLabel: 'Solicitação', title: 'Quem inicia o processo?',
    sentence: 'Exemplo: a Pessoa Exemplo A cria uma solicitação informando os dados básicos do item.',
    actor: 'Perfil Exemplo A', action: 'Cria o item de exemplo', result: 'Item criado como "Rascunho"',
    meaning: 'Este é o ponto de entrada do processo de exemplo — troque pelo início do seu fluxo real.', icon: FileText,
    detalhes: [{ rotulo: 'Criar item de exemplo', ator: 'Perfil Exemplo A', path: '/produtos' }],
  },
  {
    id: 'revisao', phaseLabel: 'Fase 2 · Revisão', navLabel: 'Revisão', title: 'Quem confere antes de seguir?',
    sentence: 'Exemplo: a Pessoa Exemplo B1 revisa o item e decide se ele pode ser publicado.',
    actor: 'Perfil Exemplo B: Caixa 1', action: 'Revisa o item', result: 'Item aprovado ou devolvido',
    meaning: 'Etapas de revisão costumam ter uma decisão com caminhos diferentes — veja a pergunta abaixo.', icon: FileCheck2,
    detalhes: [{ rotulo: 'Revisar item de exemplo', ator: 'Perfil Exemplo B: Caixa 1', path: '/produtos' }],
    question: 'E se a revisão pedir ajustes?',
    choices: [
      { label: 'Devolvido', result: 'O item volta para "Rascunho" com o motivo registrado.' },
      { label: 'Aprovado', result: 'O item segue para a próxima fase do processo.' },
    ],
  },
  {
    id: 'execucao', phaseLabel: 'Fase 3 · Execução', navLabel: 'Execução', title: 'Como o trabalho é feito?',
    sentence: 'Exemplo: a Pessoa Exemplo B2 executa as tarefas do item aprovado.',
    actor: 'Perfil Exemplo B: Caixa 2', action: 'Executa o item', result: 'Item em andamento',
    meaning: 'Esta fase representa o trabalho principal do processo — detalhe as tarefas reais aqui.', icon: UsersRound,
    detalhes: [{ rotulo: 'Executar item de exemplo', ator: 'Perfil Exemplo B: Caixa 2', path: '/produtos' }],
  },
  {
    id: 'conclusao', phaseLabel: 'Fase 4 · Conclusão', navLabel: 'Conclusão', title: 'Como o processo termina?',
    sentence: 'Exemplo: o item é marcado como "Publicado" e o processo se encerra.',
    actor: 'Administrador', action: 'Confere e publica', result: 'Item publicado',
    meaning: 'Toda história guiada termina com um resultado claro — este também é o momento de medir o processo.', icon: ReceiptText,
    detalhes: [{ rotulo: 'Publicar item de exemplo', ator: 'Administrador', path: '/produtos' }],
  },
]

export function ProcessStory({ onOpenPath }: { onOpenPath: (path: string) => void }) {
  const scrollArea = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const [choiceIndex, setChoiceIndex] = useState<number | null>(null)
  const [detailsOpen, setDetailsOpen] = useState(false)
  const step = steps[index]
  const Icon = step.icon

  const goTo = (next: number) => {
    setIndex(next)
    setChoiceIndex(null)
    setDetailsOpen(false)
    if (scrollArea.current) scrollArea.current.scrollTop = 0
  }

  return <section className="flex min-h-0 h-full flex-col overflow-hidden bg-muted/20" aria-label="Entenda o processo">
    <div ref={scrollArea} className="min-h-0 flex-1 overflow-y-auto">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 p-4 sm:p-6 lg:p-8">
        <header className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground"><Play className="size-4" /> História guiada · exemplo genérico</div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Entenda o processo de ponta a ponta</h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">Estes passos são um placeholder: substitua pelos do processo real do seu protótipo. A história segue o caminho principal; as opções mostram decisões e saídas alternativas.</p>
        </header>

        <nav aria-label="Fases do processo" className="overflow-x-auto pb-1">
          <div className="flex min-w-max gap-2">
            {steps.map((item, position) => <button key={item.id} type="button" onClick={() => goTo(position)} aria-current={position === index ? 'step' : undefined} className={cn('flex min-w-32 items-center gap-2 rounded-lg border px-3 py-2 text-left text-xs transition-colors', position === index ? 'border-primary bg-primary text-primary-foreground' : 'bg-card hover:bg-muted')}>
              <span className={cn('flex size-5 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold', position === index ? 'bg-primary-foreground/20' : position < index ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground')}>{position < index ? <CheckCircle2 className="size-3.5" /> : position + 1}</span>
              <span>{item.navLabel}</span>
            </button>)}
          </div>
        </nav>
        <div className="h-1.5 overflow-hidden rounded-full bg-border" role="progressbar" aria-label="Progresso na história" aria-valuenow={index + 1} aria-valuemin={1} aria-valuemax={steps.length}>
          <div className="h-full rounded-full bg-primary transition-[width] duration-500" style={{ width: `${((index + 1) / steps.length) * 100}%` }} />
        </div>

        <article key={step.id} className="process-story-enter overflow-hidden rounded-2xl border bg-card shadow-sm">
          <div className="border-b bg-muted/30 p-5 sm:p-7">
            <div className="flex items-start gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border bg-background"><Icon className="size-6" aria-hidden="true" /></span>
              <div className="min-w-0"><p className="text-xs font-medium text-muted-foreground">Etapa {index + 1} de {steps.length} · {step.phaseLabel}</p><h2 className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">{step.title}</h2></div>
            </div>
            <p className="mt-4 max-w-3xl text-base leading-relaxed">{step.sentence}</p>
          </div>

          <div className="p-5 sm:p-7">
            <div className="grid items-stretch gap-2 md:grid-cols-[minmax(0,1fr)_2.5rem_minmax(0,1fr)_2.5rem_minmax(0,1fr)]">
              {[
                { label: 'Quem participa', text: step.actor },
                { label: 'O que acontece', text: step.action },
                { label: 'O que sai daqui', text: step.result },
              ].map((part, position) => <div key={part.label} className="contents">
                {position > 0 && <div className="hidden items-center md:flex" aria-hidden="true"><div className="relative h-px w-full bg-border"><span className="process-story-travel absolute -top-1 size-2 rounded-full bg-primary" style={{ animationDelay: `${position * 0.2}s` }} /></div><ArrowRight className="-ml-1 size-4 shrink-0 text-muted-foreground" /></div>}
                <div className="process-story-tile rounded-xl border bg-background p-4" style={{ '--story-delay': `${position * 0.12}s` } as CSSProperties}>
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{part.label}</p>
                  <p className="mt-2 text-sm font-medium leading-relaxed">{part.text}</p>
                </div>
              </div>)}
            </div>
            <p className="mt-4 rounded-lg bg-muted/50 px-4 py-3 text-sm leading-relaxed"><strong>Por que isso importa?</strong> {step.meaning}</p>

            {step.question && step.choices && <section className="mt-6 border-t pt-5">
              <h3 className="text-sm font-semibold">{step.question}</h3>
              <p className="mt-1 text-xs text-muted-foreground">Escolha uma possibilidade para entender o que acontece. O botão Próximo continua pelo caminho principal.</p>
              <div className="mt-3 flex flex-wrap gap-2">{step.choices.map((choice, position) => <Button key={choice.label} type="button" size="sm" variant={choiceIndex === position ? 'default' : 'outline'} aria-pressed={choiceIndex === position} onClick={() => setChoiceIndex(position)}>{choice.label}</Button>)}</div>
              {choiceIndex !== null && <p key={choiceIndex} role="status" className="process-story-enter mt-3 rounded-lg border bg-muted/30 px-4 py-3 text-sm leading-relaxed">{step.choices[choiceIndex].result}</p>}
            </section>}
          </div>
        </article>

        <section className="rounded-xl border bg-card p-4 sm:p-5">
          <Button type="button" variant="ghost" size="sm" className="w-full justify-between" aria-expanded={detailsOpen} onClick={() => setDetailsOpen((open) => !open)}><span className="flex items-center gap-2"><ListChecks className="size-4" /> Ver etapas reais desta fase</span><span className="text-muted-foreground">{detailsOpen ? 'Ocultar' : `${step.detalhes.length} etapas`}</span></Button>
          {detailsOpen && <ol className="mt-3 space-y-2 border-t pt-3">{step.detalhes.map((detalhe) => <li key={detalhe.rotulo} className="flex flex-wrap items-center gap-2 rounded-lg bg-muted/30 px-3 py-2 text-xs">
            <span className="min-w-0 flex-1"><strong>{detalhe.rotulo}</strong><span className="ml-1 text-muted-foreground">· {detalhe.ator}</span></span>
            {detalhe.path && <Button type="button" size="xs" variant="outline" onClick={() => onOpenPath(detalhe.path!)}>Abrir tela <ArrowRight /></Button>}
          </li>)}</ol>}
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-3 pb-5">
          <p className="max-w-xl text-xs leading-relaxed text-muted-foreground">Este guia resume um processo de exemplo. Substitua os passos pelos do processo real do seu protótipo.</p>
          <div className="flex gap-2">
            {index > 0 && <Button type="button" variant="outline" onClick={() => goTo(index - 1)}><ArrowLeft /> Voltar</Button>}
            {index < steps.length - 1 ? <Button type="button" onClick={() => goTo(index + 1)}>Próximo <ArrowRight /></Button> : <Button type="button" onClick={() => goTo(0)}><RotateCcw /> Recomeçar</Button>}
          </div>
        </footer>
      </div>
    </div>
  </section>
}
