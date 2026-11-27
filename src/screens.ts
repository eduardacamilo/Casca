import type { ComponentType } from 'react'
import type { LucideIcon } from '@/components/icons'
import { Home, Package, Palette, Smartphone } from '@/components/icons'
import BemVindo from '@/pages/bem-vindo'
import Produtos from '@/pages/produtos'
import ExemploMobile from '@/pages/exemplo-mobile'
import HomeEstudanteMobile from '@/pages/home-estudante-mobile'
import Components from '@/pages/components'
import type { ScreenStateRegistry } from '@/journey/screen-state-match'
// Identidade do projeto (nome, domínio da barra simulada, namespace do armazenamento, endereço legível): src/projeto.ts
export { appProduct, appHost, storageNamespace, addressPath } from '@/projeto'

// Registro de telas: adicione uma entrada aqui e ela aparece na rota e no menu.
export type Screen = {
  path: string
  title: string
  group: 'Telas' | 'Sistema'
  icon: LucideIcon
  component: ComponentType
  hidden?: boolean // rota existe mas não aparece no menu (ex.: detalhe)
  profiles?: string[] // perfis que veem no menu; sem isso, todos veem
  data?: string[] // coleções (src/lib/mock.ts, sem versão) que "Restaurar dados desta tela" apaga
  telaCheiaMobile?: boolean // no modo Mobile da casca, abre como app (sem o menu lateral e o topo do sistema)
}

// Conjunto mínimo do ProtoShell. Ao iniciar um novo protótipo a partir dele:
// - "Bem-vindo ao ProtoShell" (rota '/') é a página de boas-vindas da própria casca, não uma tela do
//   produto — troque pela home do seu protótipo, ou mantenha-a como guia de uso enquanto não houver
//   uma tela inicial própria.
// - Substitua a tela de exemplo (Produtos) pelas telas reais do protótipo.
// - "Componentes" é a vitrine do Design System e deve continuar fora do menu (hidden).
export const screens: Screen[] = [
  { path: '/', title: 'Bem-vindo ao ProtoShell', group: 'Sistema', icon: Home, component: BemVindo },
  { path: '/produtos', title: 'Exemplo de Página Genérica', group: 'Telas', icon: Package, component: Produtos, data: ['itens-exemplo'] },
  { path: '/exemplo-mobile', title: 'Exemplo de Tela Mobile', group: 'Telas', icon: Smartphone, component: ExemploMobile, telaCheiaMobile: true },
  { path: '/home-estudante-mobile', title: 'Home do Estudante', group: 'Telas', icon: Smartphone, component: HomeEstudanteMobile, profiles: ['Estudante'], telaCheiaMobile: true },
  { path: '/componentes', title: 'Componentes', group: 'Sistema', icon: Palette, component: Components, hidden: true },
]

// Estados de preview (seletor de estado na barra da casca). Mostram variações de uma tela sem alterar os dados:
// - query: a mesma rota com ?status=<valor>; a primeira opção é o estado padrão. A tela lê com useScreenStatus().
// - routes: cada estado é uma rota diferente (ex.: dois exemplos de detalhe, /itens/1 e /itens/2).
// Troque o exemplo abaixo pelos estados reais do protótipo (vazio, erro, carregando, sem permissão…).
export const screenStates: ScreenStateRegistry = {
  query: [
    { entity: 'lista de itens', path: '/produtos', options: [{ value: 'com-itens', label: 'Com itens' }, { value: 'vazio', label: 'Sem itens (estado vazio)' }] },
  ],
  routes: [],
}
