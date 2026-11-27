// Telas do Espaço do Estudante (rota + menu). As páginas ficam em ./telas/.
import { Bell, Home, Smartphone } from '@/components/icons'
import type { Screen } from '../tipos'
import HomeEstudanteMobile from './telas/home-estudante-mobile'
import Inicio from './telas/inicio'
import Notificacoes from './telas/notificacoes'

export const telasEspacoDoEstudante: Screen[] = [
  // '/' substitui o "Bem-vindo ao ProtoShell" da casca enquanto este projeto está ativo
  { path: '/', title: 'Início', group: 'Sistema', icon: Home, component: Inicio },
  { path: '/home-estudante-mobile', title: 'Home do Estudante', group: 'Telas', icon: Smartphone, component: HomeEstudanteMobile, profiles: ['Estudante'], telaCheiaMobile: true },
  { path: '/notificacoes', title: 'Notificações', group: 'Telas', icon: Bell, component: Notificacoes, profiles: ['Estudante'], telaCheiaMobile: true },
]
