import { useNavigate } from 'react-router-dom'
import { BarraNavegacao, type ItemNavegacao } from '../design-system/componentes/navegacao-app'
import { IconeEduca } from '../design-system/icones/icone-educa'

// Barra inferior do app do Estudante (Figma: Início, Desempenho, Financeiro, Notificações, Perfil), com os Menu Icons
// do EducaUI. Itens com rota navegam; os demais ainda não têm tela no protótipo.
const rotas: Record<string, string | undefined> = { inicio: '/home-estudante-mobile', notificacoes: '/notificacoes' }

const itens: ItemNavegacao[] = [
  { id: 'inicio', rotulo: 'Início', icone: <IconeEduca nome="menu-home" tamanho={20} />, iconeAtivo: <IconeEduca nome="menu-home-filled" tamanho={20} /> },
  { id: 'desempenho', rotulo: 'Desempenho', icone: <IconeEduca nome="menu-chart" tamanho={20} /> },
  { id: 'financeiro', rotulo: 'Financeiro', icone: <IconeEduca nome="menu-money" tamanho={20} />, iconeAtivo: <IconeEduca nome="menu-money-filled" tamanho={20} /> },
  { id: 'notificacoes', rotulo: 'Notificações', icone: <IconeEduca nome="menu-notification" tamanho={20} />, iconeAtivo: <IconeEduca nome="menu-notification-filled" tamanho={20} /> },
  { id: 'perfil', rotulo: 'Perfil', icone: <IconeEduca nome="menu-user" tamanho={20} />, iconeAtivo: <IconeEduca nome="menu-user-filled" tamanho={20} /> },
]

export function RodapeEstudante({ ativo }: { ativo: string }) {
  const navigate = useNavigate()
  return <BarraNavegacao itens={itens} ativo={ativo} onSelect={(id) => { const rota = rotas[id]; if (rota) navigate(rota) }} />
}
