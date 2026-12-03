// Telas do projeto SENAI BR. Registre aqui as telas e importe as páginas de ./telas/.
import type { Screen } from '../tipos'
import { Home } from '@/components/icons'
import InicioSenaiBr from './telas/inicio'

// Tela inicial substitui o "Bem-vindo ao ProtoShell" da casca quando este projeto está ativo.
// Adicione mais telas do protótipo conforme necessário.
export const telasSenaiBr: Screen[] = [
  { path: '/', title: 'SENAI BR Design System', group: 'Sistema', icon: Home, component: InicioSenaiBr },
]
