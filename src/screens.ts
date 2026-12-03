import { Home, Package, Palette, Smartphone } from '@/components/icons'
import BemVindo from '@/pages/bem-vindo'
import Produtos from '@/pages/produtos'
import ExemploMobile from '@/pages/exemplo-mobile'
import Components from '@/pages/components'
import type { ScreenStateRegistry } from '@/journey/screen-state-match'
import { projetoAtivo } from '@/projetos/registro'
import { telasPorProjeto } from '@/projetos/telas'
import type { Screen } from '@/projetos/tipos'
// Identidade do projeto (nome, domínio da barra simulada, namespace do armazenamento, endereço legível): src/projeto.ts
export { appProduct, appHost, storageNamespace, addressPath } from '@/projeto'

// Registro de telas = telas da casca (boas-vindas, exemplos e vitrine) + telas do projeto ativo (src/projetos/).
// Tela de um projeto entra em src/projetos/<id>/telas.ts; aqui ficam só as da casca.
export type { Screen }

// Conjunto mínimo do ProtoShell. Ao iniciar um novo protótipo a partir dele:
// - "Bem-vindo ao ProtoShell" (rota '/') é a página de boas-vindas da própria casca, não uma tela do
//   produto — troque pela home do seu protótipo, ou mantenha-a como guia de uso enquanto não houver
//   uma tela inicial própria.
// - Substitua a tela de exemplo (Produtos) pelas telas reais do protótipo.
// - "Componentes" é a vitrine do Design System e deve continuar fora do menu (hidden).
const [boasVindas, ...exemplos] = [
  { path: '/', title: 'Bem-vindo ao ProtoShell', group: 'Sistema', icon: Home, component: BemVindo },
  { path: '/produtos', title: 'Exemplo de Página Genérica', group: 'Telas', icon: Package, component: Produtos, data: ['itens-exemplo'] },
  { path: '/exemplo-mobile', title: 'Exemplo de Tela Mobile', group: 'Telas', icon: Smartphone, component: ExemploMobile, telaCheiaMobile: true },
  { path: '/componentes', title: 'Componentes', group: 'Sistema', icon: Palette, component: Components, hidden: true },
] satisfies Screen[]
// Ordem do menu: boas-vindas, telas do projeto, exemplos da casca e vitrine.
// Se o projeto registra a rota '/', a página inicial dele substitui o "Bem-vindo ao ProtoShell".
const telasDoProjeto = telasPorProjeto[projetoAtivo.id] ?? []
const inicioDoProjeto = telasDoProjeto.find((tela) => tela.path === '/')
// Telas que só existem para mostrar a casca (boas-vindas e exemplos): não entram no link de apresentação ao cliente.
export const caminhosDaCasca = new Set<string>([boasVindas.path, ...exemplos.map((tela) => tela.path)])
export const screens: Screen[] = [inicioDoProjeto ?? boasVindas, ...telasDoProjeto.filter((tela) => tela !== inicioDoProjeto), ...exemplos]

// Estados de preview (seletor de estado na barra da casca). Mostram variações de uma tela sem alterar os dados:
// - query: a mesma rota com ?status=<valor>; a primeira opção é o estado padrão. A tela lê com useScreenStatus().
// - routes: cada estado é uma rota diferente (ex.: dois exemplos de detalhe, /itens/1 e /itens/2).
// Troque o exemplo abaixo pelos estados reais do protótipo (vazio, erro, carregando, sem permissão…).
const estadosCasca: ScreenStateRegistry = {
  query: [
    { entity: 'lista de itens', path: '/produtos', options: [{ value: 'com-itens', label: 'Com itens' }, { value: 'vazio', label: 'Sem itens (estado vazio)' }] },
  ],
  routes: [],
}
export const screenStates: ScreenStateRegistry = {
  query: [...(projetoAtivo.estados?.query ?? []), ...estadosCasca.query],
  routes: [...(projetoAtivo.estados?.routes ?? []), ...estadosCasca.routes],
}
