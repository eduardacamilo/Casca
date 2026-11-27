import { profiles } from '@/journey/profiles'
import { screens } from '@/screens'

const sourceFiles = import.meta.glob<string>(['/src/pages/**/*.{ts,tsx}', '/src/components/wf/**/*.{ts,tsx}', '/src/screens.ts'], {
  query: '?raw',
  import: 'default',
})
export type ModalReference = { id: string; type: string; source: string }
export type ScreenOverviewRow = {
  path: string
  title: string
  hidden: boolean
  profiles: string[]
  modalCount: number
  modalIds: string[]
  modalTypes: string[]
}
export type ProfileScreenOverview = {
  profile: string
  mainScreens: number
  internalScreens: number
  modals: number
  total: number
}
export type ScreenOverview = {
  rows: ScreenOverviewRow[]
  profiles: ProfileScreenOverview[]
  mainScreens: number
  internalScreens: number
  modals: number
  total: number
}

const sourceCache = new Map<string, Promise<string>>()
const sourceOf = (key: string) => {
  let source = sourceCache.get(key)
  if (!source) {
    const loader = sourceFiles[key]
    if (!loader) return Promise.reject(new Error(`Fonte não encontrada: ${key}`))
    source = loader()
    sourceCache.set(key, source)
  }
  return source
}
const sourceKey = (path: string) => sourceFiles[path] ? path : ['.tsx', '.ts', '/index.tsx', '/index.ts'].map((ext) => `${path}${ext}`).find((candidate) => sourceFiles[candidate])

function resolveImport(from: string, imported: string) {
  if (imported.startsWith('@/pages/')) return `/src/pages/${imported.slice('@/pages/'.length)}`
  if (imported.startsWith('@/components/wf/')) return `/src/components/wf/${imported.slice('@/components/wf/'.length)}`
  if (!imported.startsWith('.')) return null
  const parts = from.split('/').slice(0, -1)
  for (const part of imported.split('/')) {
    if (part === '..') parts.pop()
    else if (part !== '.') parts.push(part)
  }
  return parts.join('/')
}

function rootSourceFor(route: string, source: string) {
  const line = source.split('\n').find((item) => item.includes(`path: '${route}'`))
  const component = line?.match(/\bcomponent:\s*(\w+)/)?.[1]
  if (!component) return null
  const imports = [...source.matchAll(/\bimport\s+([\s\S]*?)\s+from\s+['"]([^'"]+)['"]/g)]
  const imported = imports.find((item) => {
    const bindings = item[1]
    return bindings.includes(component) && item[2].startsWith('@/pages/')
  })
  return imported ? `/src/pages/${imported[2].slice('@/pages/'.length)}` : null
}

function importedModules(source: string) {
  return [...source.matchAll(/\bimport\s+(?!type\b)([\s\S]*?)\s+from\s+['"]([^'"]+)['"]/g)].map((match) => ({ bindings: match[1], from: match[2] }))
}

async function modalsFor(root: string) {
  const references = new Map<string, ModalReference>()
  const visited = new Set<string>()
  const wfBarrel = await sourceOf('/src/components/wf/index.ts')
  const wfExports = new Map<string, string>()
  for (const match of wfBarrel.matchAll(/export\s*\{([^}]+)\}\s*from\s*['"]\.\/(.+?)['"]/g)) {
    for (const binding of match[1].split(',')) {
      const name = binding.trim().replace(/^type\s+/, '').split(/\s+as\s+/)[0]
      if (name) wfExports.set(name, match[2])
    }
  }
  const scan = async (path: string): Promise<void> => {
    const key = sourceKey(path)
    if (!key || visited.has(key)) return
    visited.add(key)
    const source = await sourceOf(key)
    const label = key.slice('/src/'.length)
    const matcher = /<(Dialog|Sheet|AlertDialog|Drawer)\b/g
    for (const match of source.matchAll(matcher)) {
      const type = match[1]
      const id = `${key}:${match.index}`
      references.set(id, { id, type, source: label })
    }
    for (const { bindings, from } of importedModules(source)) {
      if (from === '@/components/wf') {
        const names = bindings.match(/\{([^}]+)\}/)?.[1].split(',').map((part) => part.trim().replace(/^type\s+/, '').split(/\s+as\s+/)[0]) ?? []
        for (const name of names) {
          const module = wfExports.get(name)
          if (module) await scan(`/src/components/wf/${module}`)
        }
        continue
      }
      const local = resolveImport(key, from)
      if (local) await scan(local)
    }
  }
  await scan(root)
  return [...references.values()]
}

let overviewPromise: Promise<ScreenOverview> | undefined

export function loadScreenOverview(): Promise<ScreenOverview> {
  if (overviewPromise) return overviewPromise
  overviewPromise = buildOverview()
  overviewPromise.catch(() => { overviewPromise = undefined })
  return overviewPromise
}

async function buildOverview(): Promise<ScreenOverview> {
  const source = await sourceOf('/src/screens.ts')
  const catalog = screens.filter((screen) => screen.group === 'Telas')
  const rootByRoute = new Map<string, string>()
  for (const screen of catalog) {
    const root = rootSourceFor(screen.path, source)
    if (root) rootByRoute.set(screen.path, root)
  }
  const modalCache = new Map<string, ModalReference[]>()
  for (const root of new Set(rootByRoute.values())) modalCache.set(root, await modalsFor(root))

  const profilesFor = (screen: (typeof catalog)[number]) => {
    if (screen.profiles) return screen.profiles
    if (!screen.hidden || screen.path === '/meu-perfil') return profiles.map((profile) => profile.name)
    const parent = catalog
      .filter((candidate) => !candidate.hidden && screen.path.startsWith(`${candidate.path}/`) && candidate.profiles)
      .sort((a, b) => b.path.length - a.path.length)[0]
    return parent?.profiles ?? profiles.map((profile) => profile.name)
  }
  const accessByRoute = new Map(catalog.map((screen) => [screen.path, profilesFor(screen)]))

  const profileRows = profiles.map((profile) => {
    const accessible = catalog.filter((screen) => accessByRoute.get(screen.path)?.includes(profile.name))
    const modalSet = new Set(accessible.flatMap((screen) => modalCache.get(rootByRoute.get(screen.path) ?? '') ?? []).map((modal) => modal.id))
    const mainScreens = accessible.filter((screen) => !screen.hidden).length
    const internalScreens = accessible.filter((screen) => screen.hidden).length
    return { profile: profile.name, mainScreens, internalScreens, modals: modalSet.size, total: mainScreens + internalScreens + modalSet.size }
  })

  const rows: ScreenOverviewRow[] = catalog.map((screen) => {
    const modals = modalCache.get(rootByRoute.get(screen.path) ?? '') ?? []
    return { path: screen.path, title: screen.title, hidden: !!screen.hidden, profiles: accessByRoute.get(screen.path) ?? [], modalCount: modals.length, modalIds: modals.map((modal) => modal.id), modalTypes: [...new Set(modals.map((modal) => modal.type))] }
  })
  const modalIds = new Set(rows.flatMap((row) => modalCache.get(rootByRoute.get(row.path) ?? '') ?? []).map((modal) => modal.id))
  const mainScreens = catalog.filter((screen) => !screen.hidden).length
  const internalScreens = catalog.filter((screen) => screen.hidden).length
  const modals = modalIds.size
  return {
    rows,
    profiles: profileRows,
    mainScreens,
    internalScreens,
    modals,
    total: mainScreens + internalScreens + modals,
  }
}
