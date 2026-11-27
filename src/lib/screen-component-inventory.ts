import { designSections } from '@/lib/design-catalog'

export type ScreenComponent = {
  id: string
  name: string
  kind: 'library' | 'project'
  source: string
  anchor?: string
  usedIn: string[]
}

export type ScreenInventory = {
  screenSource: string
  components: ScreenComponent[]
}

const sources = import.meta.glob<string>(['/src/pages/**/*.{ts,tsx}', '/src/components/wf/**/*.{ts,tsx}'], {
  query: '?raw', import: 'default',
})

const catalog = new Map<string, string>(designSections.flatMap((section) => section.items.map((id) => [
  `${section.id.startsWith('ui-') ? 'library' : 'project'}:${id}`,
  `${section.id}-${id}`,
] as const)))

function importsOf(source: string) {
  return [...source.matchAll(/\bimport\s+(?!type\b)([\s\S]*?)\s+from\s+['"]([^'"]+)['"]/g)].map((match) => ({
    bindings: match[1],
    from: match[2],
  }))
}

function namesOf(bindings: string) {
  const names = bindings.match(/\{([^}]+)\}/)?.[1]
  return names ? names.split(',').map((part) => part.trim()).filter((part) => part && !part.startsWith('type ')).map((part) => part.split(/\s+as\s+/)[0]) : []
}

function resolveLocal(from: string, imported: string) {
  if (imported.startsWith('@/pages/')) return `/src/pages/${imported.slice('@/pages/'.length)}`
  if (!imported.startsWith('.')) return null
  const parts = from.split('/').slice(0, -1)
  for (const part of imported.split('/')) {
    if (part === '..') parts.pop()
    else if (part !== '.') parts.push(part)
  }
  return parts.join('/')
}

function sourceKey(path: string) {
  if (sources[path]) return path
  return ['.tsx', '.ts', '/index.tsx', '/index.ts'].map((ext) => `${path}${ext}`).find((candidate) => sources[candidate])
}

function rootSourceFor(route: string, screensSource: string) {
  const line = screensSource.split('\n').find((candidate) => candidate.includes(`path: '${route}'`))
  const symbol = line?.match(/\bcomponent:\s*(\w+)/)?.[1]
  if (!symbol) return null
  const entry = importsOf(screensSource).find(({ bindings }) => namesOf(bindings).includes(symbol) || bindings.trim().match(/^\w+/)?.[0] === symbol)
  return entry?.from.startsWith('@/pages/') ? `/src/pages/${entry.from.slice('@/pages/'.length)}` : null
}

const cache = new Map<string, Promise<ScreenInventory>>()

export function loadScreenInventory(route: string): Promise<ScreenInventory> {
  const cached = cache.get(route)
  if (cached) return cached
  const promise = collect(route)
  cache.set(route, promise)
  promise.catch(() => cache.delete(route))
  return promise
}

async function collect(route: string): Promise<ScreenInventory> {
  const [{ default: screensSource }, { default: wfExports }] = await Promise.all([
    import('@/screens.ts?raw'), import('@/components/wf/index.ts?raw'),
  ])
  const barrel = new Map<string, string>()
  for (const match of wfExports.matchAll(/export\s*\{([^}]+)\}\s*from\s*['"]\.\/(.+?)['"]/g)) {
    for (const token of match[1].split(',')) {
      const name = token.trim().replace(/^type\s+/, '').split(/\s+as\s+/)[0]
      if (name) barrel.set(name, match[2])
    }
  }
  const root = rootSourceFor(route, screensSource)
  const rootKey = root && sourceKey(root)
  if (!rootKey) throw new Error(`Tela sem código fonte associado: ${route}`)

  const found = new Map<string, ScreenComponent>()
  const visited = new Set<string>()

  const add = (kind: ScreenComponent['kind'], id: string, name: string, source: string, usedIn: string) => {
    const key = `${kind}:${id}`
    const existing = found.get(key)
    if (existing) {
      if (!existing.usedIn.includes(usedIn)) existing.usedIn.push(usedIn)
      return
    }
    found.set(key, { id, name, kind, source, anchor: catalog.get(key), usedIn: [usedIn] })
  }

  const scan = async (path: string) => {
    const key = sourceKey(path)
    if (!key || visited.has(key)) return
    visited.add(key)
    const code = await sources[key]()
    const pathLabel = key.slice(1)

    for (const { bindings, from } of importsOf(code)) {
      if (from.startsWith('@/components/ui/')) {
        const id = from.slice('@/components/ui/'.length)
        const names = namesOf(bindings)
        if (catalog.has(`library:${id}`) && names.some((name) => !name.startsWith('use'))) add('library', id, names.find((name) => !name.startsWith('use')) ?? id, `src/components/ui/${id}.tsx`, pathLabel)
      } else if (from === '@/components/wf' || from.startsWith('@/components/wf/')) {
        const direct = from === '@/components/wf' ? null : from.slice('@/components/wf/'.length)
        const ids = direct ? [direct] : [...new Set(namesOf(bindings).map((name) => barrel.get(name)).filter((id): id is string => !!id))]
        for (const id of ids) {
          const name = namesOf(bindings).find((binding) => barrel.get(binding) === id && /^[A-Z]/.test(binding))
            ?? namesOf(bindings).find((binding) => barrel.get(binding) === id)
          if (catalog.has(`project:${id}`)) add('project', id, name?.startsWith('use') ? id : name ?? id, `src/components/wf/${id}.tsx`, pathLabel)
          await scan(`/src/components/wf/${id}`)
        }
      } else {
        const local = resolveLocal(key, from)
        const localKey = local && sourceKey(local)
        if (!localKey || !localKey.startsWith('/src/pages/')) continue
        await scan(localKey)
      }
    }
  }

  await scan(rootKey)
  const order = { project: 0, library: 1 }
  return {
    screenSource: rootKey.slice(1),
    components: [...found.values()].sort((a, b) => order[a.kind] - order[b.kind] || a.id.localeCompare(b.id, 'pt-BR')),
  }
}
