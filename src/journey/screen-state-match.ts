// Encontra as variações (estados) de uma tela a partir do registro `screenStates` de src/screens.ts.
// Sem React, para poder rodar em testes. Trazido da Casca do Optimiz.ai.
type Option = { value: string; label: string; path: string }
// routes: cada estado é uma rota diferente (ex.: /itens/1 e /itens/2).
export type RouteStates = { entity: string; options: Option[] }
// query: a mesma rota com ?status=<valor> (a primeira opção é o estado padrão, sem ?status).
export type QueryStates = { entity: string; path: string; options: Omit<Option, 'path'>[] }
export type ScreenStateRegistry = { routes: RouteStates[]; query: QueryStates[] }

// Padrão de rota do registro de telas que atende ao caminho (ex.: /itens/:id atende /itens/12).
export function rotaDaTela(pathname: string, padroes: string[]): string {
  const exata = padroes.find((p) => p === pathname)
  if (exata) return exata
  return padroes.find((p) => p.includes(':') && new RegExp(`^${p.replace(/:[^/]+/g, '[^/]+')}$`).test(pathname)) ?? pathname
}

// path: rota vista, com a query; screenPath: padrão da rota no registro de telas.
export function findScreenState(path: string, screenPath: string, registry: ScreenStateRegistry) {
  const [pathname, search = ''] = path.split('?')
  const byQuery = registry.query.find((item) => item.path === screenPath)
  if (byQuery) {
    const [fallback] = byQuery.options
    const status = new URLSearchParams(search).get('status')
    const options = byQuery.options.map((option) => ({ ...option, path: option === fallback ? pathname : `${pathname}?status=${option.value}` }))
    return { entity: byQuery.entity, value: byQuery.options.find((option) => option.value === status)?.value ?? fallback.value, options }
  }
  const byRoute = registry.routes.find((item) => item.options.some((option) => option.path === pathname))
  if (!byRoute) return null
  return { entity: byRoute.entity, value: byRoute.options.find((option) => option.path === pathname)!.value, options: byRoute.options }
}
