import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import IconSignature from '~icons/material-symbols/signature-rounded'
import IconBadge from '~icons/material-symbols/badge-rounded'
import IconId from '~icons/material-symbols/assignment-ind'
import IconDeveloperGuide from '~icons/material-symbols/developer-guide-rounded'
import IconChart from '~icons/material-symbols/bar-chart-rounded'
import IconFolder from '~icons/material-symbols/folder-rounded'
import IconCard from '~icons/material-symbols/credit-card'
import IconAssignmentAdd from '~icons/material-symbols/assignment-add-rounded'
import IconHelp from '~icons/material-symbols/help-rounded'
import IconEventNote from '~icons/material-symbols/event-note-rounded'
import IconContract from '~icons/material-symbols/contract-rounded'
import IconFactCheck from '~icons/material-symbols/fact-check-rounded'
import IconChatBubble from '~icons/material-symbols/chat-bubble-rounded'
import { FabFechar } from '../design-system/componentes/acoes'
import { MenuServicos, type ServicoMenu } from '../design-system/componentes/menu-servicos'
import { rotasEstudante, type DestinoEstudante } from './rotas-estudante'
// Partes da Home do Estudante que abrem por cima da tela (Figma ↳ Estudante, seção Home):
//   MenuMaisOpcoes = "Nav-Mobile_Menu_Line" (nó 96862:8769): todos os serviços, com busca (atalho "Mais opções" e busca da Home).
//   FolhaCurso     = "Modal sheet - detalhes do curso": recomendação de curso, aberta pelo banner de desconto.
// Ícones Material Symbols Rounded preenchidos, como no Figma; destinos lidos das interações do protótipo.
const servicos: (ServicoMenu & { id: DestinoEstudante })[] = [
  { id: 'assinaturas', rotulo: 'Assinatura de documentos', apoio: 'Acesse e assine seus documentos', icone: IconSignature },
  { id: 'carteira', rotulo: 'Carteira de transporte público', apoio: 'Compartilhar dados', icone: IconBadge },
  { id: 'identificacao', rotulo: 'Identificação Estudantil', apoio: 'Visualizar', icone: IconId },
  { id: 'certificados', rotulo: 'Certificados', apoio: 'Acessar e baixar seus certificados', icone: IconDeveloperGuide },
  { id: 'desempenho', rotulo: 'Desempenho', apoio: 'Boletim, notas e frequência', icone: IconChart },
  { id: 'documentos', rotulo: 'Documentos', apoio: 'Manual, calendário acadêmico e mais', icone: IconFolder },
  { id: 'financeiro', rotulo: 'Financeiro', apoio: 'Boletos, IRFF e seus cartões', icone: IconCard },
  { id: 'pendencias', rotulo: 'Pendência de Documentação', apoio: 'Envie os documentos solicitados e acompanhe o fluxo', icone: IconAssignmentAdd },
  { id: 'pesquisas', rotulo: 'Pesquisa de satisfação', apoio: 'Pesquisa de entrada, saída e serviços', icone: IconHelp },
  { id: 'quadro', rotulo: 'Quadro de horários', apoio: 'Horário de aulas, salas e docentes', icone: IconEventNote },
  { id: 'rematricula', rotulo: 'Rematrícula', apoio: 'Renovação das matrículas', icone: IconContract },
  { id: 'requerimentos', rotulo: 'Requerimentos', apoio: 'Solicitações de documentos e serviços', icone: IconFactCheck },
  { id: 'ajuda', rotulo: 'Central de ajuda', apoio: 'Perguntas frequentes e atendimento via suporte', icone: IconChatBubble },
]
// "Em alta" da Pesquisa ativa: cada busca leva ao serviço correspondente.
const emAlta: { id: string; rotulo: string; destino: DestinoEstudante }[] = [
  { id: 'atestado', rotulo: 'Atestado de frequências', destino: 'requerimentos' },
  { id: 'docs-rematricula', rotulo: 'Documentos de rematricula', destino: 'rematricula' },
]
/** Menu com todos os serviços (Nav-Mobile_Menu_Line). `focarBusca`: abre na Pesquisa ativa (busca da Home). */
export function MenuMaisOpcoes({ aberto, onFechar, focarBusca }: { aberto: boolean; onFechar: () => void; focarBusca?: boolean }) {
  const navigate = useNavigate()
  const ir = (destino: DestinoEstudante) => { onFechar(); navigate(rotasEstudante[destino]) }
  return <MenuServicos aberto={aberto} onFechar={onFechar} buscaAtiva={focarBusca} servicos={servicos} emAlta={emAlta}
    onSelecionar={(id) => ir(id as DestinoEstudante)} onSelecionarEmAlta={(id) => { const b = emAlta.find((e) => e.id === id); if (b) ir(b.destino) }} />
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
