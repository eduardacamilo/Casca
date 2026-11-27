import { journeys } from '@/journeys'
import { screens } from '@/screens'
import { profiles } from '@/journey/profiles'
import { Arquivo, expandirHandler, filhos, lerTag, lerProps, textoJsx, textoProp, primeiraFrase } from './parse'
import { norm, type Edge, type Evidencia, type Lacuna, type Metrica, type Model, type Node, type NodeKind, type Status } from './model'
import type { Fontes } from './sources'
import type { Pin } from '@/annotations/types'

const id = (...xs: string[]) => xs.map((x) => norm(x).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')).join(':')
const compact = (s: string) => s.replace(/\s+/g, ' ').trim()
const routeMatch = (pattern: string, path: string) => new RegExp(`^${pattern.replace(/:[^/]+/g, '[^/]+')}$`).test(path.split('?')[0])
// Módulo (agrupador usado no filtro do Mapa): deriva do setor do menu (src/lib/menu.ts). Mantenha em
// sincronia se adicionar setores reais ao protótipo.
const moduloDe = (path: string) => path.startsWith('/componentes') ? 'Sistema' : 'Protótipo'

type Draft = { nodes: Map<string, Node>; edges: Edge[]; lacunas: Lacuna[] }

/** Builds an evidence-backed, intentionally heuristic model from the existing project sources. */
export function analisar(fontes: Fontes, pins: Pin[] = []): Model {
  const d: Draft = { nodes: new Map(), edges: [], lacunas: [] }
  const edgesById = new Map<string, Edge>()
  const addNode = (n: Node) => {
    const prev = d.nodes.get(n.id)
    if (prev) { prev.evid.push(...n.evid); prev.telas = [...new Set([...(prev.telas ?? []), ...(n.telas ?? [])])]; return prev }
    d.nodes.set(n.id, n); return n
  }
  const edge = (from: string, to: string, rel: Edge['rel'], status: Status, evid: Evidencia[], nota?: string) => {
    if (!d.nodes.has(from) || !d.nodes.has(to)) return
    const key = `${from}|${rel}|${to}`
    const prev = edgesById.get(key)
    if (prev) { prev.evid.push(...evid); if (status === 'indefinido' || (status === 'inferido' && prev.status === 'confirmado')) prev.status = status; return }
    const created = { id: key, from, to, rel, status, evid, nota }
    d.edges.push(created); edgesById.set(key, created)
  }
  const evidence = (fonte: Evidencia['fonte'], ref: string, trecho?: string, arquivo?: string, linha?: number): Evidencia => ({ fonte, ref, trecho, arquivo, linha })
  const byPath = new Map(Object.entries(fontes.arquivos).map(([p, t]) => [p, new Arquivo(p, t)]))
  const screensSource = fontes.arquivos['src/screens.ts'] ?? ''
  const pageByComponent = new Map<string, string>()
  for (const m of screensSource.matchAll(/import\s+(\w+)\s+from\s+['"]@\/pages\/([^'"]+)['"]/g)) pageByComponent.set(m[1], `src/pages/${m[2]}.tsx`)
  for (const m of screensSource.matchAll(/import\s*\{([^}]+)\}\s*from\s*['"]@\/pages\/([^'"]+)['"]/g)) {
    for (const part of m[1].split(',')) { const [original, alias] = part.trim().split(/\s+as\s+/); pageByComponent.set(alias ?? original, `src/pages/${m[2]}.tsx`) }
  }

  // Screens and actors/access are directly defined in the route registry and profile catalog.
  const screenIds = new Map<string, string>()
  for (const s of screens) {
    const sid = s.path === '/admin/usuarios' ? 'tela:gestao-de-usuarios' : id('tela', s.path)
    screenIds.set(s.path, sid)
    addNode({ id: sid, kind: 'tela', label: s.title, descricao: s.hidden ? `Rota interna ${s.path}` : `Tela ${s.path}`, rota: s.path, exemplo: s.path.replace(/:[^/]+/g, '1'), modulo: moduloDe(s.path), evid: [evidence('rotas', `src/screens.ts · ${s.path}`, s.title, 'src/screens.ts')] })
  }
  const actorIds = new Map<string, string>()
  for (const p of profiles) {
    const aid = id('ator', p.name); actorIds.set(p.name, aid)
    addNode({ id: aid, kind: 'ator', label: p.name, sub: p.grupo, modulo: p.grupo, descricao: p.caixa ? `Perfil ${p.caixa}` : `Perfil ${p.name}`, evid: [evidence('perfis', 'src/journey/profiles.ts', p.name, 'src/journey/profiles.ts')] })
  }
  for (const s of screens) for (const p of s.profiles ?? profiles.map((x) => x.name)) {
    const aid = actorIds.get(p); const sid = screenIds.get(s.path)
    if (aid && sid) edge(aid, sid, 'acessa', 'inferido', [evidence('rotas', 'src/screens.ts', `profiles: ${p} controla visibilidade no menu; não comprova autorização da rota.`, 'src/screens.ts')])
  }

  // Journeys and their ordered steps connect the map to the existing flow selector.
  const journeyIds = new Map<string, string>()
  const stepIds = new Map<string, string>()
  for (const j of journeys) {
    const jid = id('jornada', j.id); journeyIds.set(j.id, jid)
    addNode({ id: jid, kind: 'jornada', label: j.title, descricao: `${j.steps.length} etapas · perfil inicial ${j.profile}`, jornada: { id: j.id, step: 0 }, evid: [evidence('jornadas', `src/journeys.ts · ${j.id}`, j.title, 'src/journeys.ts')] })
    const actor = actorIds.get(j.profile); if (actor) edge(actor, jid, 'executa', 'confirmado', [evidence('jornadas', 'src/journeys.ts', j.profile, 'src/journeys.ts')])
    j.steps.forEach((st, i) => {
      const stid = id('etapa', j.id, String(i)); stepIds.set(`${j.id}:${i}`, stid)
      addNode({ id: stid, kind: 'etapa', label: st.title, descricao: st.note, jornada: { id: j.id, step: i }, telas: [st.path.split('?')[0]], evid: [evidence('jornadas', `src/journeys.ts · ${j.id} · etapa ${i + 1}`, st.note ?? st.title, 'src/journeys.ts')] })
      edge(jid, stid, 'contém', 'confirmado', [evidence('jornadas', 'src/journeys.ts', st.title, 'src/journeys.ts')])
      const s = screens.find((x) => routeMatch(x.path, st.path))
      const sid = s && screenIds.get(s.path)
      if (sid) edge(stid, sid, 'abre', 'confirmado', [evidence('jornadas', `src/journeys.ts · ${j.id} · etapa ${i + 1}`, st.path, 'src/journeys.ts')])
      else d.lacunas.push({ id: id('lacuna', 'etapa-sem-tela', j.id, String(i)), tipo: 'etapa-sem-tela', prioridade: 'alta', titulo: `${st.title} → rota sem tela registrada`, detalhe: `A rota ${st.path} não corresponde a uma rota de src/screens.ts.`, nodes: [jid, stid], jornada: { id: j.id, step: i }, tela: st.path, evid: [evidence('jornadas', `src/journeys.ts · ${j.id}`, st.path, 'src/journeys.ts')] })
      const stepActor = actorIds.get(st.profile ?? j.profile); if (stepActor) edge(stepActor, stid, 'executa', 'confirmado', [evidence('jornadas', 'src/journeys.ts', st.profile ?? j.profile, 'src/journeys.ts')])
    })
  }

  // Explicit business rules are extracted from the project flow document, with references retained.
  const ruleIds: string[] = []
  const flowLines = fontes.fluxo.split('\n')
  let section = ''
  for (let i = 0; i < flowLines.length; i++) {
    const line = flowLines[i].trim()
    const h = /^#{1,3}\s+(.+)/.exec(line); if (h) section = h[1]
    if (!line || line.startsWith('#') || line.startsWith('|') || line.startsWith('```')) continue
    if (!/^(?:[-*]\s+|\d+[a-z]?\.\s+|\*\*)/.test(line)) continue
    const txt = compact(line.replace(/^[-*]\s+/, '').replace(/^\d+[a-z]?\.\s+/, '').replaceAll('**', '').replaceAll('*', ''))
    if (txt.length < 24) continue
    const rid = id('regra', section, txt.slice(0, 95)); ruleIds.push(rid)
    addNode({ id: rid, kind: 'regra', label: primeiraFrase(txt, 96), descricao: txt, sub: section, evid: [evidence('documento', `docs/fluxo.md · ${section} · linha ${i + 1}`, line, 'docs/fluxo.md', i + 1)] })
  }
  // Mock collections establish named entities and data origins; hook and seed evidence stays visible.
  const mock = fontes.arquivos['src/lib/mock.ts'] ?? ''
  const collectionDefs = [...mock.matchAll(/useCollection<([^>]+)>\(['"]([^'"]+)['"]\s*,\s*([\w]+)\)/g)]
  const entities: { nodeId: string; label: string; collection: string; type: string }[] = []
  const storageId = id('dado', 'origem-localstorage')
  addNode({ id: storageId, kind: 'dado', label: 'localStorage do navegador', sub: 'Origem', descricao: 'Persistência local das coleções mockadas, conforme useCollection.', evid: [evidence('código', 'src/lib/db.ts', 'localStorage.getItem / localStorage.setItem com prefixo protoshell-db:', 'src/lib/db.ts')] })
  for (const m of collectionDefs) {
    const type = m[1].trim(), collection = m[2]
    const label = type.replace(/<.*$/, '').replace(/\[\]$/, '')
    const eid = id('entidade', label); entities.push({ nodeId: eid, label, collection, type })
    const at = mock.indexOf(m[0]); const line = new Arquivo('src/lib/mock.ts', mock).linha(at)
    addNode({ id: eid, kind: 'entidade', label, descricao: `Coleção mockada “${collection}” · tipo ${type}`, sub: collection, evid: [evidence('dados mockados', `src/lib/mock.ts:${line}`, m[0], 'src/lib/mock.ts', line), evidence('código', 'src/lib/db.ts', 'useCollection persiste a coleção em localStorage', 'src/lib/db.ts')] })
    edge(eid, storageId, 'depende de', 'confirmado', [evidence('código', 'src/lib/db.ts', 'read/write da coleção via localStorage', 'src/lib/db.ts')])
  }
  const sourceNodes = new Set<string>()
  const registerIntegration = (name: string, path: string, raw: string) => {
    const iid = id('integracao', name); sourceNodes.add(iid)
    const source = byPath.get(path)?.text ?? ''
    const ln = new Arquivo(path, source).linha(Math.max(0, source.indexOf(raw)))
    addNode({ id: iid, kind: 'integracao', label: name, descricao: 'Referência de integração detectada no código; contrato e consumidor podem precisar de validação.', evid: [evidence('código', `${path}:${ln}`, raw, path, ln)] })
  }
  for (const [path, arq] of byPath) if (!path.startsWith('src/trace/') && !path.startsWith('src/components/ui/')) {
    const mask = (value: string) => value.replace(/[^\n]/g, ' ')
    const clean = arq.text.replace(/\/\*[\s\S]*?\*\//g, mask).replace(/^\s*\/\/.*$/gm, (comment) => mask(comment))
    for (const m of clean.matchAll(/(?:createClient|fetch)\s*\(\s*(['"`])(https?:\/\/[^'"`]+)\1/g)) registerIntegration(m[2], path, m[0])
    for (const m of clean.matchAll(/fetch\s*\(\s*(`[^`]*`|'[^']*'|"[^"]*")/g)) {
      const endpoint = m[1].slice(1, -1)
      if (/^https?:\/\//.test(endpoint)) continue
      registerIntegration(`fetch ${endpoint.split('${')[0] || '(dinâmico)'}`, path, m[0])
    }
  }
  for (const iid of sourceNodes) {
    const integration = d.nodes.get(iid)!
    const sourceFiles = [...new Set(integration.evid.map((e) => e.arquivo).filter((x): x is string => !!x))]
    for (const path of sourceFiles) {
      const cid = id('componente', path)
      addNode({ id: cid, kind: 'componente', label: path.replace(/^src\//, ''), descricao: `Módulo do código que declara o cliente ou endpoint ${integration.label}.`, evid: integration.evid.filter((e) => e.arquivo === path) })
      edge(cid, iid, 'integra', 'confirmado', integration.evid.filter((e) => e.arquivo === path))
    }
  }

  // Parse visible controls/fields and their handlers from actual page source, retaining file and line evidence.
  const telaElementos = new Map<string, string[]>()
  const labelsForId = (text: string) => {
    const labels = new Map<string, string>(); let at = 0
    while ((at = text.indexOf('<', at)) >= 0) {
      const tag = lerTag(text, at); if (!tag) { at++; continue }
      at = tag.fimAbertura + 1
      if (!['Label', 'label'].includes(tag.nome) || tag.autoFechada) continue
      const props = lerProps(tag.attrs), label = textoJsx(filhos(text, tag))?.label
      if (props.htmlFor && label) labels.set(props.htmlFor, label)
    }
    return labels
  }
  const inferredLabel = (text: string, idx: number, props: Record<string, string>, labels: Map<string, string>) => {
    if (props.id && labels.has(props.id)) return labels.get(props.id)
    const prefix = text.slice(Math.max(0, idx - 500), idx)
    const wrapper = [...prefix.matchAll(/<label\b[^>]*>([\s\S]*?)$/gi)].at(-1)?.[1]
    const wrapped = wrapper ? textoJsx(wrapper)?.label : null
    if (wrapped) return wrapped
    const labelOpen = [...prefix.matchAll(/<Label\b([^>]*)>([\s\S]*?)<\/Label>/g)].at(-1)
    if (labelOpen && !/<(?:Input|Select|Textarea)\b/.test(labelOpen[0])) return textoJsx(labelOpen[2])?.label
    return undefined
  }
  const controlKinds: Record<string, { kind: NodeKind; sub: string }> = {
    Button: { kind: 'acao', sub: 'Botão' }, button: { kind: 'acao', sub: 'Botão' }, RowAction: { kind: 'acao', sub: 'Ação de linha' }, CellButton: { kind: 'acao', sub: 'Ação de célula' }, DropdownMenuItem: { kind: 'acao', sub: 'Ação de menu' }, Input: { kind: 'dado', sub: 'Campo' }, Textarea: { kind: 'dado', sub: 'Campo' },
    Select: { kind: 'dado', sub: 'Campo' }, Checkbox: { kind: 'dado', sub: 'Campo' }, Switch: { kind: 'dado', sub: 'Campo' }, TabsTrigger: { kind: 'acao', sub: 'Aba' },
  }
  for (const s of screens) {
    const sid = screenIds.get(s.path)!; const file = pageByComponent.get(s.component.name)
    if (!file) continue
    const arq = byPath.get(file); if (!arq) continue
    const inputLabels = labelsForId(arq.text)
    const seen = new Set<string>(); const visibleIds: string[] = []; const effectActionIds: string[] = []
    let i = 0
    while ((i = arq.text.indexOf('<', i)) >= 0) {
      const tag = lerTag(arq.text, i)
      if (!tag) { i++; continue }
      i = tag.fimAbertura + 1
      const def = controlKinds[tag.nome]; if (!def) continue
      const props = lerProps(tag.attrs)
      const body = tag.autoFechada ? '' : filhos(arq.text, tag)
      const fieldLabel = tag.nome === 'Input' || tag.nome === 'Textarea' || tag.nome === 'Select' || tag.nome === 'Checkbox' || tag.nome === 'Switch'
      const label = textoProp(props['aria-label'] ?? props.label ?? props.placeholder ?? props.title)?.label ?? (fieldLabel ? inferredLabel(arq.text, tag.inicio, props, inputLabels) : textoJsx(body)?.label)
      const name = compact(label ?? (fieldLabel ? props.name ?? props.id ?? `Campo linha ${arq.linha(tag.inicio)}` : 'Ação sem rótulo'))
      if (!name || name.length > 100) continue
      const line = arq.linha(tag.inicio); const ref = `${file}:${line}`
      const k = `${def.kind}:${norm(name)}:${fieldLabel ? props.id ?? props.name ?? line : ''}`; if (seen.has(k)) continue; seen.add(k)
      const evidenceCode = evidence('código', ref, arq.trecho(tag.inicio), file, line)
      const sharedComponent = screens.filter((x) => x.component === s.component).length > 1
      const nid = id(def.kind, sharedComponent ? s.component.name : s.path, name, fieldLabel ? props.id ?? props.name ?? String(line) : '')
      const propsBody = `${tag.attrs}\n${body}`
      const handler = props.onClick ?? props.onChange ?? props.onValueChange
      const expanded = handler ? `${propsBody}\n${expandirHandler(arq.text, handler)}` : propsBody
      const persistentWrite = /\.(?:add|update|remove)\s*\(/.test(expanded) || /(?:salvar|save|persistir|gravar)\s*\(/i.test(expanded)
      const navigation = /navigate\s*\(|<Link\b|\bto\s*=|location\.hash/.test(propsBody + '\n' + expanded)
      const writes = persistentWrite || navigation
      if (!fieldLabel && persistentWrite) effectActionIds.push(nid)
      addNode({ id: nid, kind: def.kind, label: name, sub: def.sub, descricao: fieldLabel ? `${name} em ${s.title}` : `Ação “${name}” em ${s.title}`, rota: s.path, exemplo: s.path.replace(/:[^/]+/g, '1'), modulo: moduloDe(s.path), telas: [s.path], meta: fieldLabel ? undefined : { escritaPersistente: persistentWrite }, evid: [evidenceCode] })
      visibleIds.push(nid); edge(sid, nid, 'contém', sharedComponent ? 'inferido' : 'confirmado', [evidenceCode], sharedComponent ? 'Componente reutilizado em rotas distintas; a condição de renderização não foi resolvida.' : undefined)
      const flowRule = ruleIds.map((x) => d.nodes.get(x)!).find((r) => norm(r.label).includes(norm(name)) && norm(name).length > 4)
      if (flowRule) edge(nid, flowRule.id, 'aplica', 'inferido', [evidence('documento', flowRule.evid[0].ref, flowRule.label, flowRule.evid[0].arquivo, flowRule.evid[0].linha)])
      if (!fieldLabel && persistentWrite && !flowRule) d.lacunas.push({ id: id('lacuna', 'funcionalidade-sem-requisito', s.path, name), tipo: 'funcionalidade-sem-requisito', prioridade: 'media', titulo: `${name} → regra/requisito não localizado`, detalhe: 'Ação com escrita mockada sem regra associada por correspondência explícita de texto; validar se existe requisito ou regra fora das fontes atuais.', nodes: [sid, nid], tela: s.path, elemento: { kind: def.kind, label: name }, evid: [evidenceCode] })
      if (fieldLabel) {
        const dataName = name.replace(/^(Selecione|Escolha|Informe)\s+/i, '').replace(/\s*\*$/, '')
        const entity = entities.find((e) => norm(e.label) === norm(dataName) || norm(e.collection) === norm(dataName))
        const dataId = entity?.nodeId ?? id('dado', s.path, dataName)
        addNode({ id: dataId, kind: entity ? 'entidade' : 'dado', label: dataName, descricao: entity ? entity.label : `Informação “${dataName}”; origem não identificada com segurança.`, telas: [s.path], modulo: moduloDe(s.path), evid: entity?.nodeId ? entity.label === dataName ? d.nodes.get(dataId)!.evid : [evidenceCode] : [evidenceCode] })
        edge(nid, dataId, 'representa', entity ? 'inferido' : 'indefinido', [evidenceCode])
        if (!entity) d.lacunas.push({ id: id('lacuna', 'dado-sem-origem', s.path, dataName), tipo: 'dado-sem-origem', prioridade: 'media', titulo: `${dataName} → origem não identificada`, detalhe: `O campo aparece em ${s.title}, mas não foi associado a uma coleção, formulário produtor ou cálculo comprovado.`, nodes: [sid, nid, dataId], tela: s.path, elemento: { kind: def.kind, label: name }, evid: [evidenceCode] })
      } else {
        const hasHandler = !!handler || /onClick\s*=|onChange\s*=|onValueChange\s*=/.test(tag.attrs)
        if (!hasHandler || !writes) d.lacunas.push({ id: id('lacuna', 'acao-sem-efeito', s.path, name), tipo: 'acao-sem-efeito', prioridade: 'media', titulo: `${name} → efeito não comprovado`, detalhe: hasHandler ? 'Há um handler no JSX, mas o efeito persistente ou a navegação não foi encontrado no trecho associado.' : 'O controle visível não apresenta handler diretamente identificável pelo leitor estático.', nodes: [sid, nid], tela: s.path, elemento: { kind: def.kind, label: name }, evid: [evidenceCode] })
        else edge(nid, sid, 'produz', 'inferido', [evidenceCode], 'Handler associado; efeito inferido por leitura estática, não executado.')
        const allowed = s.profiles ?? []
        for (const actorName of allowed) { const aid = actorIds.get(actorName); if (aid) edge(aid, nid, 'executa', 'inferido', [evidence('rotas', 'src/screens.ts', `A ação está na rota visível para ${actorName}; permissão de execução não é verificada pelo registro de rota.`, 'src/screens.ts')]) }
        d.lacunas.push({ id: id('lacuna', 'acao-sem-permissao', s.path, name), tipo: 'acao-sem-permissao', prioridade: 'media', titulo: `${name} → permissão específica não comprovada`, detalhe: allowed.length ? `A rota está visível para ${allowed.join(', ')}, mas o registro de rota não comprova a autorização para executar esta ação.` : 'A rota não declara perfis; nenhuma regra de permissão específica para executar esta ação foi encontrada.', nodes: [sid, nid, ...allowed.map((x) => actorIds.get(x)).filter((x): x is string => !!x)], tela: s.path, elemento: { kind: def.kind, label: name }, evid: [evidenceCode] })
      }
    }
    telaElementos.set(s.path, visibleIds)
    // Page-level source relationship to mock collections, only marked inferred due to static references.
    for (const e of entities) if (arq.text.includes(e.collection) || arq.text.includes(`use${e.label}`)) {
      const reference = evidence('código', file, `Referência a ${e.collection} na implementação da tela.`, file)
      edge(sid, e.nodeId, 'usa', 'inferido', [reference])
      for (const aid of effectActionIds) edge(aid, e.nodeId, 'produz', 'inferido', [reference], 'Ação com escrita mockada na tela; destino inferido pela coleção usada no componente.')
    }
    for (const iid of sourceNodes) if (d.nodes.get(iid)?.evid.some((ev) => ev.arquivo === file)) edge(sid, iid, 'integra', 'inferido', d.nodes.get(iid)!.evid)
  }

  // Rules connect to the closest relevant screen by lexical overlap; unmatched rules stay visible as gaps.
  for (const rid of ruleIds) {
    const r = d.nodes.get(rid)!; const stop = new Set(['sobre', 'para', 'como', 'quando', 'cada', 'tela', 'telas', 'novo', 'nova', 'sistema', 'regra', 'fluxo', 'deve', 'pode', 'apenas', 'sempre', 'outra', 'outro', 'dados', 'dado', 'criar', 'cria', 'status', 'perfil', 'senai'])
    const words = norm(r.descricao ?? r.label).split(/[^a-z0-9]+/).filter((w) => w.length > 3 && !stop.has(w))
    const matches = screens.map((s) => {
      const routeWords = new Set(norm(`${s.title} ${s.path.replaceAll('/', ' ')}`).split(/[^a-z0-9]+/).filter((w) => w.length > 3 && !stop.has(w)))
      const score = words.filter((w) => routeWords.has(w)).length
      const explicit = norm(r.descricao ?? '').includes(norm(s.title)) && norm(s.title).length > 3
      return { s, score: explicit ? Math.max(score, 2) : score }
    }).filter((x) => x.score >= 2).sort((a, b) => b.score - a.score)
    const best = matches[0]?.score ?? 0
    const relevantMatches = matches.filter((x) => x.score === best).slice(0, 2)
    for (const { s, score } of relevantMatches) edge(rid, screenIds.get(s.path)!, 'aplica', 'inferido', r.evid, `Associação lexical com ${score} termos coincidentes; validar.`)
    if (!relevantMatches.length) d.lacunas.push({ id: id('lacuna', 'regra-nao-usada', rid), tipo: 'regra-nao-usada', prioridade: 'baixa', titulo: `${r.label} → sem tela associada`, detalhe: 'Regra documentada em docs/fluxo.md sem correspondência textual suficiente com uma rota.', nodes: [rid], evid: r.evid })
  }
  for (const e of entities) {
    const consumers = d.edges.filter((x) => x.to === e.nodeId && (x.rel === 'usa' || x.rel === 'representa'))
    if (!consumers.length) d.lacunas.push({ id: id('lacuna', 'entidade-orfa', e.nodeId), tipo: 'entidade-orfa', prioridade: 'baixa', titulo: `${e.label} → sem consumidor identificado`, detalhe: `Coleção ${e.collection} aparece no seed, mas nenhuma tela foi associada por referência estática.`, nodes: [e.nodeId], evid: d.nodes.get(e.nodeId)!.evid })
    else if (!d.edges.some((x) => x.to === e.nodeId && x.rel === 'produz')) d.lacunas.push({ id: id('lacuna', 'informacao-sem-produtor', e.nodeId), tipo: 'informacao-sem-produtor', prioridade: 'media', titulo: `${e.label} → produtor não identificado`, detalhe: `Há consumidor(es) para a coleção ${e.collection}, mas nenhuma ação de tela foi ligada à sua criação ou atualização.`, nodes: [e.nodeId, ...consumers.map((x) => x.from)], evid: d.nodes.get(e.nodeId)!.evid })
  }
  for (const iid of sourceNodes) {
    const n = d.nodes.get(iid)!; const used = d.edges.some((x) => x.to === iid && x.rel === 'integra')
    d.lacunas.push({ id: id('lacuna', used ? 'integracao-sem-requisito' : 'api-sem-consumidor', iid), tipo: used ? 'integracao-sem-requisito' : 'api-sem-consumidor', prioridade: used ? 'media' : 'baixa', titulo: `${n.label} → ${used ? 'contrato/requisito não identificado' : 'consumidor não identificado'}`, detalhe: 'A referência de integração foi detectada no código; não há contrato de API explícito no modelo analisado.', nodes: [iid], evid: n.evid })
  }
  const journeyScreens = new Set(d.edges.filter((x) => x.rel === 'abre').map((x) => x.to))
  for (const s of screens) if (!s.hidden && !journeyScreens.has(screenIds.get(s.path)!)) d.lacunas.push({ id: id('lacuna', 'tela-isolada', s.path), tipo: 'tela-isolada', prioridade: 'baixa', titulo: `${s.title} → sem jornada encontrada`, detalhe: `A rota ${s.path} está registrada, mas não aparece em uma etapa de jornada.`, nodes: [screenIds.get(s.path)!], tela: s.path, evid: [evidence('rotas', 'src/screens.ts', s.path, 'src/screens.ts')] })

  // Requirements currently enter from the existing shared annotations; no project-wide requirement registry exists.
  for (const p of pins.filter((x) => x.kind === 'requisito' || x.kind === 'regra')) {
    const sid = screens.find((s) => routeMatch(s.path, p.screen))
    const rid = id('requisito', p.id)
    addNode({ id: rid, kind: p.kind === 'regra' ? 'regra' : 'requisito', label: p.text.slice(0, 96), descricao: p.text, rota: p.screen, telas: [p.screen], evid: [evidence('anotação', `Anotação ${p.id}`, p.text)] })
    if (sid) edge(rid, screenIds.get(sid.path)!, p.kind === 'regra' ? 'aplica' : 'descreve', 'confirmado', [evidence('anotação', `Anotação ${p.id}`, p.text)])
  }
  for (const p of pins.filter((x) => x.kind === 'requisito')) {
    const rid = id('requisito', p.id)
    d.lacunas.push({ id: id('lacuna', 'requisito-sem-implementacao', p.id), tipo: 'requisito-sem-implementacao', prioridade: 'media', titulo: `${p.text.slice(0, 55)} → cobertura precisa de validação`, detalhe: 'A anotação está ligada à tela, mas a implementação não pode ser comprovada automaticamente apenas pelo texto do requisito.', nodes: [rid], tela: p.screen, evid: [evidence('anotação', `Anotação ${p.id}`, p.text)] })
  }

  // Add pending explicit design decisions as validation gaps (without claiming they are implementation defects).
  const pending = fontes.fluxo.split('\n').findIndex((l) => /^## Pendências/i.test(l))
  if (pending >= 0) {
    const end = fontes.fluxo.slice(pending + 1).search(/^## /m)
    const lines = fontes.fluxo.slice(pending + 1, end < 0 ? undefined : pending + 1 + end).split('\n')
    lines.forEach((line, i) => {
      const txt = compact(line.replace(/^[-*]\s*/, '').replaceAll('**', ''))
      if (txt.length < 18) return
      const nid = id('requisito', 'pendencia', txt.slice(0, 90))
      addNode({ id: nid, kind: 'requisito', label: primeiraFrase(txt, 90), sub: 'Pendência documentada', evid: [evidence('documento', `docs/fluxo.md · Pendências · linha ${pending + i + 2}`, line, 'docs/fluxo.md', pending + i + 2)] })
      d.lacunas.push({ id: id('lacuna', 'pendencia', nid), tipo: 'pendencia-documentada', prioridade: 'alta', titulo: `Validar pendência: ${primeiraFrase(txt, 70)}`, detalhe: txt, nodes: [nid], evid: d.nodes.get(nid)!.evid })
    })
  }

  const lacunaIds = new Set<string>()
  const lacunas = d.lacunas.filter((g) => { if (lacunaIds.has(g.id)) return false; lacunaIds.add(g.id); return true })
  const out = new Map<string, Edge[]>(), incoming = new Map<string, Edge[]>()
  for (const e of d.edges) { (out.get(e.from) ?? (out.set(e.from, []), out.get(e.from)!)).push(e); (incoming.get(e.to) ?? (incoming.set(e.to, []), incoming.get(e.to)!)).push(e) }
  const lacunasDe = new Map<string, Lacuna[]>()
  for (const g of lacunas) for (const n of g.nodes) (lacunasDe.get(n) ?? (lacunasDe.set(n, []), lacunasDe.get(n)!)).push(g)
  const countKind = (kind: NodeKind) => [...d.nodes.values()].filter((n) => n.kind === kind)
  const metric = (key: string, title: string, items: Metrica['itens'], dsc?: string): Metrica => ({ id: key, titulo: title, valor: `${items.filter((x) => x.status === 'confirmado').length} / ${items.length}`, detalhe: dsc, itens: items })
  const coverage: Metrica[] = []
  for (const k of ['entidade', 'regra', 'jornada', 'integracao', 'requisito'] as NodeKind[]) {
    const ns = countKind(k)
    const items = ns.map((n) => {
      const relatedEdges = d.edges.filter((e) => e.from === n.id || e.to === n.id)
      const statuses = relatedEdges.map((e) => e.status)
      const usefulEntityEdges = relatedEdges.filter((e) => ['usa', 'representa', 'produz', 'calcula'].includes(e.rel))
      const entityStatus = k === 'entidade' ? usefulEntityEdges.includes(relatedEdges.find((e) => e.status === 'confirmado')!) ? 'confirmado' as Status : usefulEntityEdges.some((e) => e.status === 'inferido') ? 'inferido' as Status : 'indefinido' as Status : undefined
      const needsReview = k === 'requisito' && lacunas.some((g) => g.nodes.includes(n.id) && g.tipo === 'requisito-sem-implementacao')
      const integrationReview = k === 'integracao' && lacunas.some((g) => g.nodes.includes(n.id) && ['integracao-sem-requisito', 'api-sem-consumidor'].includes(g.tipo))
      const journeyComplete = k !== 'jornada' || (out.get(n.id) ?? []).filter((e) => e.rel === 'contém').every((e) => (out.get(e.to) ?? []).some((next) => next.rel === 'abre'))
      const status = entityStatus ?? (needsReview || integrationReview || !journeyComplete ? 'indefinido' as Status : statuses.includes('confirmado') ? 'confirmado' as Status : statuses.includes('inferido') ? 'inferido' as Status : 'indefinido' as Status)
      return { nodeId: n.id, texto: n.label, status }
    })
    coverage.push(metric(k, k === 'requisito' ? 'Requisitos vinculados' : `${k[0].toUpperCase()}${k.slice(1)}s rastreados`, items, k === 'requisito' ? 'Vínculo com uma tela; não comprova implementação.' : undefined))
  }
  coverage.push({ id: 'lacunas-criticas', titulo: 'Lacunas críticas', valor: String(lacunas.filter((g) => g.prioridade === 'alta').length), itens: lacunas.filter((g) => g.prioridade === 'alta').map((g) => ({ lacunaId: g.id, texto: g.titulo, status: 'indefinido' })) })
  coverage.push({ id: 'inferidas', titulo: 'Relações inferidas', valor: String(d.edges.filter((e) => e.status === 'inferido').length), itens: d.edges.filter((e) => e.status === 'inferido').map((e) => ({ nodeId: e.from, texto: `${d.nodes.get(e.from)?.label} → ${d.nodes.get(e.to)?.label}`, status: 'inferido' })) })
  coverage.push({ id: 'nao-definidas', titulo: 'Informações não definidas', valor: String(lacunas.length), itens: lacunas.map((g) => ({ nodeId: g.nodes[0], lacunaId: g.id, texto: g.titulo, status: 'indefinido' })) })
  return { nodes: d.nodes, edges: d.edges, out, in: incoming, lacunas, lacunasDe, cobertura: coverage, telaElementos, geradoEm: new Date().toISOString(), resumo: { arquivos: Object.keys(fontes.arquivos).length, linhas: Object.values(fontes.arquivos).reduce((n, t) => n + t.split('\n').length, 0) } }
}

export const buscarElemento = (m: Model, path: string, label: string) => {
  const target = norm(label)
  const nodes = [...m.nodes.values()].filter((n) => (n.telas ?? []).some((p) => routeMatch(p, path)) || (n.rota && routeMatch(n.rota, path)))
  return nodes.map((n) => ({ n, score: norm(n.label) === target ? 100 : norm(n.label).includes(target) || target.includes(norm(n.label)) ? 45 : 0 })).filter((x) => x.score).sort((a, b) => b.score - a.score).map((x) => x.n)
}
