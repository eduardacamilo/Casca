import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { EmptyState } from '@/components/wf'
import IconSignature from '~icons/material-symbols/signature'
import IconBadge from '~icons/material-symbols/badge'
import IconId from '~icons/material-symbols/assignment-ind'
import IconBook from '~icons/material-symbols/book-2'
import IconChart from '~icons/material-symbols/bar-chart'
import IconFolder from '~icons/material-symbols/folder'
import IconCard from '~icons/material-symbols/credit-card'
import IconPending from '~icons/material-symbols/assignment-late'
import IconHelp from '~icons/material-symbols/help'
import IconCalendar from '~icons/material-symbols/calendar-month'
import IconRenew from '~icons/material-symbols/autorenew'
import IconRequest from '~icons/material-symbols/assignment-turned-in'
import IconSupport from '~icons/material-symbols/support-agent'
import { IconeDestaque } from '../design-system/icones/icone-educa'
import { FabFechar } from '../design-system/componentes/acoes'
import { Ilustracao } from '../design-system/ilustracoes/ilustracao'
import simbolo from '../design-system/marca/svg/simbolo-espaco-estudante.svg'
import { rotasEstudante, type DestinoEstudante } from './rotas-estudante'

// Partes da Home do Estudante que abrem por cima da tela (Figma ↳ Estudante, seção Home):
//   MenuMaisOpcoes = "Nav-Mobile_Menu_Line": todos os serviços, com busca (atalho "Mais opções").
//   FolhaCurso     = "Modal sheet - detalhes do curso": recomendação de curso, aberta pelo banner de desconto.
const servicos = [
  { destino: 'assinaturas' as DestinoEstudante, rotulo: 'Assinatura de documentos', apoio: 'Acesse e assine seus documentos', icone: IconSignature },
  { destino: 'carteira' as DestinoEstudante, rotulo: 'Carteira de transporte público', apoio: 'Compartilhar dados', icone: IconBadge },
  { destino: 'identificacao' as DestinoEstudante, rotulo: 'Identificação Estudantil', apoio: 'Visualizar', icone: IconId },
  { destino: 'certificados' as DestinoEstudante, rotulo: 'Certificados', apoio: 'Acessar e baixar seus certificados', icone: IconBook },
  { destino: 'desempenho' as DestinoEstudante, rotulo: 'Desempenho', apoio: 'Boletim, notas e frequência', icone: IconChart },
  { destino: 'documentos' as DestinoEstudante, rotulo: 'Documentos', apoio: 'Manual, calendário acadêmico e mais', icone: IconFolder },
  { destino: 'financeiro' as DestinoEstudante, rotulo: 'Financeiro', apoio: 'Boletos, IRFF e seus cartões', icone: IconCard },
  { destino: 'pendencias' as DestinoEstudante, rotulo: 'Pendência de Documentação', apoio: 'Envie os documentos solicitados e acompanhe o fluxo', icone: IconPending },
  { destino: 'pesquisas' as DestinoEstudante, rotulo: 'Pesquisa de satisfação', apoio: 'Pesquisa de entrada, saída e serviços', icone: IconHelp },
  { destino: 'quadro' as DestinoEstudante, rotulo: 'Quadro de horários', apoio: 'Horário de aulas, salas e docentes', icone: IconCalendar },
  { destino: 'rematricula' as DestinoEstudante, rotulo: 'Rematrícula', apoio: 'Renovação das matrículas', icone: IconRenew },
  { destino: 'requerimentos' as DestinoEstudante, rotulo: 'Requerimentos', apoio: 'Solicitações de documentos e serviços', icone: IconRequest },
  { destino: 'ajuda' as DestinoEstudante, rotulo: 'Central de ajuda', apoio: 'Perguntas frequentes e atendimento via suporte', icone: IconSupport },
]
const normaliza = (v: string) => v.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

/** Menu com todos os serviços (Nav-Mobile_Menu_Line). `focarBusca`: abre com a busca ativa (busca da Home). */
export function MenuMaisOpcoes({ aberto, onFechar, focarBusca }: { aberto: boolean; onFechar: () => void; focarBusca?: boolean }) {
  const navigate = useNavigate()
  const [busca, setBusca] = useState('')
  const lista = servicos.filter((s) => !busca || normaliza(`${s.rotulo} ${s.apoio}`).includes(normaliza(busca)))
  return <Dialog open={aberto} onOpenChange={(v) => !v && onFechar()}>
    <DialogContent showCloseButton={false} className="max-h-[85vh] gap-0 overflow-hidden rounded-2xl bg-white p-0">
      <div className="relative grid h-16 place-items-center">
        <img src={simbolo} alt="Espaço do Estudante" className="size-8" />
        <DialogTitle className="sr-only">Mais opções</DialogTitle>
        <FabFechar className="absolute top-2 right-2" onClick={onFechar} />
      </div>
      <label className="mx-4 mb-3 flex h-10 items-center gap-3 rounded-full border border-[#E1E7F8] px-4">
        <Search className="size-5 text-[#15161F]" aria-hidden />
        <input type="search" autoFocus={focarBusca} value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Pesquisar" aria-label="Pesquisar serviço" className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-[#8B8B97]" />
      </label>
      <ul className="max-h-[60vh] space-y-1 overflow-y-auto px-4 pb-4">
        {lista.map((s) => <li key={s.rotulo}><button type="button" onClick={() => { onFechar(); navigate(rotasEstudante[s.destino]) }} className="flex w-full items-center gap-3 rounded-lg py-1.5 text-left active:bg-[#15161F]/[0.06]">
          <IconeDestaque icone={s.icone} hierarquia="neutra" />
          <span className="min-w-0"><span className="block text-sm leading-5 font-bold text-[#15161F]">{s.rotulo}</span><span className="block text-xs leading-4 text-[#8B8B97]">{s.apoio}</span></span>
        </button></li>)}
        {!lista.length && <li><EmptyState semBorda ilustracao={<Ilustracao nome="vazio-busca" tamanho={88} />} title="Nenhum serviço encontrado" /></li>}
      </ul>
    </DialogContent>
  </Dialog>
}

export function FolhaCurso({ aberto, onFechar }: { aberto: boolean; onFechar: () => void }) {
  return <Dialog open={aberto} onOpenChange={(v) => !v && onFechar()}>
    <DialogContent showCloseButton={false} className="gap-0 overflow-hidden p-0">
      <div className="relative flex h-52 flex-col justify-end bg-gradient-to-b from-[#3A9A87] via-[var(--edu-p-700)] to-[var(--edu-p-900)] p-4 text-white">
        <FabFechar className="absolute top-1 right-1" onClick={onFechar} />
        <p className="text-sm leading-5 font-bold text-[#86C9FF]">Curso técnico • Presencial</p>
        <DialogTitle className="text-[22px] leading-7 font-normal !text-white">Técnico em Sistemas de Energia Renovável</DialogTitle>
      </div>
      <div className="space-y-6 p-4">
        <p className="text-sm leading-5 text-[#15161F]">Atuar no desenvolvimento e na implementação de projetos de sistemas de energia renovável, assegurar sua funcionalidade e realizar a gestão do consumo de energia e da eficiência energética, considerando a legislação, normas, padrões e requisitos técnicos, de qualidade, saúde e segurança e de meio ambiente.</p>
        <Button type="button" size="lg" className="w-full" onClick={onFechar}>Saiba mais</Button>
      </div>
    </DialogContent>
  </Dialog>
}
