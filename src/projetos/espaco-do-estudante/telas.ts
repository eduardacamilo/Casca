// Telas do Espaço do Estudante (rota + menu). As páginas ficam em ./telas/.
import { Smartphone } from '@/components/icons'
import type { Screen } from '../tipos'
import HomeEstudanteMobile from './telas/home-estudante-mobile'

export const telasEspacoDoEstudante: Screen[] = [
  { path: '/home-estudante-mobile', title: 'Home do Estudante', group: 'Telas', icon: Smartphone, component: HomeEstudanteMobile, profiles: ['Estudante'], telaCheiaMobile: true },
]
