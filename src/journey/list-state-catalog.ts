import { useItensExemplo } from '@/lib/mock'

export type ListScreenState = {
  entity: string
  value: string
  options: { value: string; label: string; path: string }[]
}

type CatalogRows = { entity: string; column: string; values: string[] }

const withState = (path: string, column: string, state?: string) => {
  const [pathname, query = ''] = path.split('?')
  const params = new URLSearchParams(query)
  params.delete('estadoExemplo')
  params.delete('colunaEstado')
  if (state) {
    params.set('estadoExemplo', state)
    params.set('colunaEstado', column)
  }
  const suffix = params.toString()
  return suffix ? `${pathname}?${suffix}` : pathname
}

// O valor de cada opção é idêntico ao Column.value da coluna indicada. A seleção
// filtra a listagem em sua própria rota; não altera registros nem muda de módulo.
// Exemplo mínimo para a tela de exemplo (src/pages/produtos.tsx); adicione um `case` por rota de lista
// que precise do seletor de "estado de preview" (ver src/components/wf/screen-state-select.tsx).
export function useListScreenState(path: string, _profile?: string): ListScreenState | null {
  const itens = useItensExemplo().all
  const [pathname, query = ''] = path.split('?')
  let catalog: CatalogRows | null = null

  switch (pathname) {
    case '/produtos':
      catalog = { entity: 'item', column: 'Status', values: itens.map((item) => item.status) }
      break
  }

  if (!catalog || catalog.values.length === 0) return null
  const unique = [...new Set(catalog.values)].sort((a, b) => a.localeCompare(b, 'pt-BR'))
  const requested = new URLSearchParams(query)
  const value = requested.get('colunaEstado') === catalog.column && unique.includes(requested.get('estadoExemplo') ?? '')
    ? requested.get('estadoExemplo')!
    : 'all'
  return {
    entity: catalog.entity,
    value,
    options: [
      { value: 'all', label: 'Todos', path: withState(path, catalog.column) },
      ...unique.map((state) => ({ value: state, label: state, path: withState(path, catalog.column, state) })),
    ],
  }
}
