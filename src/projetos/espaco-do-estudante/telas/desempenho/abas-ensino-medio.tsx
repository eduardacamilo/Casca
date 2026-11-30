import { EmptyState } from '@/components/wf'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { SeletorPeriodo } from '../../design-system/componentes/desempenho'
import { CartaoRa, type HabilidadeRa, type MensagemRa } from '../../design-system/componentes/desempenho-ra'
import { DocumentoAnexado } from '../../design-system/componentes/campos'
import { Ilustracao } from '../../design-system/ilustracoes/ilustracao'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
// Ensino médio: programas RA (Recomposição de Aprendizagem, antigo PPE — Figma RA 10497, vazio 10749) e PEI (Plano
// Educacional Individualizado — PEI 1 10506, PEI 2 10527). A habilidade abre em /desempenho/habilidade.
export const habilidadesRa: HabilidadeRa[] = [{ id: 'h1', titulo: 'Habilidade H1', criadoEm: '10/09/2024', situacao: 'Em andamento', esquema: 'aviso' }]
export const enunciadoRa = 'O(A) aluno(a) deve produzir um trabalho escrito a mão e a caneta preta ou azul, onde deve apresentar a definição de fração e porcentagem, bem como sua aplicabilidade e importância no dia a dia , e dar exemplos, com a finalidade de destacar a existência de variadas situações em que as utilizamos. Esse relatório deve conter no mínimo 2 páginas (frente e verso) e deve apresentar também a resolução de 5 questões variadas dos temas. Precisa estar com letra legível, limpo e bem apresentado. Capricho e criatividade serão levados em conta, bem como a abordagem clara e de fácil entendimento. Faça o relatório no caderno de Matemática (Professora Myrelle) e encaminhe a foto das páginas com o máximo de qualidade possível no Portfólio (Aba PPE) . Bons estudos e até mais :)'
export const mensagensRa: MensagemRa[] = [
  { id: 'm1', data: 'Quarta-feira', autor: 'José dos Santos', papel: 'Docente', texto: 'Olá Allan, envie o arquivo para que eu possa avaliar', hora: '15:00', lado: 'esquerda' },
  { id: 'm2', texto: 'Ok, ja estou enviando novamente', hora: '12:00', lado: 'direita' },
  { id: 'm3', data: 'Hoje', autor: 'José dos Santos', papel: 'Docente', texto: 'Ok, fico no aguardo', hora: '15:00', lado: 'esquerda' },
]

/** Aba RA: habilidades da UC (Matemática e suas Tecnologias I); estado "ra-vazio" mostra "Nenhum RA disponível". */
export function AbaRa() {
  const navegar = useNavegarComTransicao()
  if (useScreenStatus() === 'ra-vazio') return <div className="flex flex-col items-center justify-center gap-4 p-4">
    <EmptyState semBorda ilustracao={<Ilustracao nome="vazio-dados" tamanho={106} />} title="" description={<span className="text-sm leading-5 tracking-[0.3px] text-[#8B8B97]">Nenhum RA disponível</span>} />
  </div>
  return <CartaoRa titulo="Matemática e suas Tecnologias I" habilidades={habilidadesRa} onAbrir={(h) => navegar(`${rotasEstudante.desempenhoHabilidade}?ra=${h}`, 'entrar')} />
}

/** Aba PEI: escolha o período (folha Período) para ver o PEI disponível da turma com o arquivo. */
export function AbaPei({ periodo, onPeriodo }: { periodo?: string; onPeriodo: () => void }) {
  return <div className="flex flex-col gap-4">
    <div className="flex h-5 items-center"><SeletorPeriodo rotulo={periodo ?? 'Período'} onClick={onPeriodo} /></div>
    <section className="flex flex-col gap-4 rounded-xl bg-white px-4 py-3">
      <h2 className="text-sm leading-5 font-bold tracking-[0.3px] !text-[#15161F]">{periodo ? 'PEI Disponivel' : 'PEI disponível'}</h2>
      {periodo
        ? <div className="flex flex-col gap-3 rounded-xl border border-[#E1E7F8] p-3"><p className="text-sm leading-5 font-bold tracking-[0.3px] text-[#15161F]">Turma - EM EMDS 2024/1 M2</p><DocumentoAnexado nome={`PEI - ${periodo}.pdf`} tamanho="320 KB" /></div>
        : <p className="-mt-3 px-0 py-3 text-sm leading-5 tracking-[0.3px] text-[#8B8B97]">Selecione um período</p>}
    </section>
  </div>
}
