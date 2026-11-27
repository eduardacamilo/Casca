import { Blocks, GitBranch, MonitorSmartphone, Shell } from '@/components/icons'
import { PageHeader } from '@/components/wf'

// Página de boas-vindas do ProtoShell, renderizada na rota raiz ('/', registrada em src/screens.ts).
// É o que ocupa, por padrão, a área de conteúdo principal da casca — o mesmo lugar onde um protótipo
// real mostraria sua tela inicial. Ao iniciar um produto a partir do ProtoShell, troque esta tela pela
// home do seu protótipo (ou mantenha-a como guia de uso enquanto não houver uma tela inicial própria).
// Instruções detalhadas de uso (histórias, fontes, telas) ficam nos markdowns de docs/, acessíveis
// pelo menu Base de conhecimento → Arquivos Markdown — não são repetidas aqui.
const destaques = [
  {
    Icon: Blocks,
    titulo: 'Estrutura pronta',
    texto: 'Ambiente pré-configurado com componentes e fluxos base para dar vida às suas interfaces sem perder tempo com setups iniciais.',
  },
  {
    Icon: MonitorSmartphone,
    titulo: 'Fidelidade real',
    texto: 'Por ser código real, entrega estados, validações e navegação entre telas com alta fidelidade ao comportamento final do produto.',
  },
  {
    Icon: GitBranch,
    titulo: 'Handoff seguro',
    texto: 'O versionamento é feito em Git (uma branch por história). O repositório se torna a fonte única de verdade.',
  },
]

export default function BemVindo() {
  return (
    <>
      {/* Mantém o breadcrumb da casca (ex.: Sistema › Bem-vindo ao ProtoShell); o título visual é o hero abaixo. */}
      <PageHeader title="Bem-vindo ao ProtoShell" tituloOculto />

      <div className="mx-auto mt-10 flex max-w-3xl flex-col items-center text-center">
        <Shell className="mb-4 size-16 text-primary" />
        <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          A casca para construir protótipos navegáveis <span className="text-primary">direto em código</span>.
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-muted-foreground sm:text-xl">
          Design System, jornadas, mapa de processo e documentações.
          <br />
          Clone, plugue seus dados e comece.
        </p>

        {/* Destaques: ícone grande + texto alinhado à esquerda em cada item, mesmo com a lista centralizada. */}
        <div className="mt-12 grid w-full gap-8 sm:grid-cols-3">
          {destaques.map(({ Icon, titulo, texto }) => (
            <div key={titulo} className="flex flex-col items-start gap-3 text-left">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-6" />
              </span>
              <h3 className="font-semibold text-foreground">{titulo}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{texto}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
