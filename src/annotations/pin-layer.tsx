import { useEffect, useReducer, useRef, useState } from 'react'
import { matchPath, useLocation } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { screens } from '@/screens'
import { kinds, type ToFrame, type ToShell, type PinMoveResult, type PinAnchor, type TraceTargets } from './types'
import { loadInspectionMetadata, saveInspectionAdjustment, saveInspectionMetadata, type InspectionMetadataField } from '@/trace/adjustments'
import { designSections } from '@/lib/design-catalog'
import { inspectCardPosition } from './inspect-card-position'
import { autoInspectCard } from './inspect-metadata'
import { readElementStyles } from './element-styles'

type Msg = ToShell extends infer T ? (T extends ToShell ? Omit<T, 'src'> : never) : never
type InspectPopup = { label: string; info: NonNullable<ToFrame['inspectCards']>[string]; left: number; top: number; fixed: boolean; path: string; screenKey: string; selector: string; comment: string; saved: boolean; saveError: boolean }
const post = (m: Msg) => parent.postMessage({ src: 'protoshell-frame', ...m }, location.origin)
const uiComponentIds = designSections.filter((section) => section.id.startsWith('ui-')).flatMap((section) => section.items).sort((a, b) => b.length - a.length)

function componentFor(el: Element | null): { kind: 'library' | 'project'; id: string } | null {
  for (let current = el; current && current !== document.body; current = current.parentElement) {
    const projectId = current.getAttribute('data-component')
    if (projectId) return { kind: 'project', id: projectId }
    const slot = current.getAttribute('data-slot')
    const id = slot && uiComponentIds.find((candidate) => slot === candidate || slot.startsWith(`${candidate}-`))
    if (id) return { kind: 'library', id }
  }
  return null
}

function componentElements(target: NonNullable<ToFrame['componentTarget']>) {
  if (target.kind === 'project') return [...document.querySelectorAll<HTMLElement>('[data-component]')].filter((el) => el.dataset.component === target.id)
  const matching = [...document.querySelectorAll<HTMLElement>('[data-slot]')].filter((el) => {
    const slot = el.dataset.slot ?? ''
    return slot === target.id || slot.startsWith(`${target.id}-`)
  })
  const roots = matching.filter((el) => el.dataset.slot === target.id)
  return roots.length ? roots : matching.filter((el) => !el.parentElement?.closest(`[data-slot^="${target.id}-"]`))
}

// Rotas estáticas antes das com parâmetro (/itens/novo antes de /itens/:id).
const patterns = screens.map((s) => s.path).sort((a, b) => Number(a.includes(':')) - Number(b.includes(':')))
const screenOf = (path: string) => patterns.find((p) => matchPath(p, path)) ?? path
const screenFor = (path: string) => screens.find((s) => s.path === screenOf(path))

function labelFor(target: Element, column: HTMLElement | null) {
  if (column?.dataset.inspectColumn) return column.dataset.inspectColumn
  const input = target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement ? target : null
  const labelledBy = target.getAttribute('aria-labelledby')?.split(/\s+/).map((id) => document.getElementById(id)?.textContent?.trim()).filter(Boolean).join(' ')
  const nearbyLabel = input?.closest('label')?.textContent || input?.parentElement?.querySelector('label')?.textContent
  return (target.getAttribute('aria-label') || labelledBy || input?.labels?.[0]?.textContent || nearbyLabel || target.getAttribute('title') || target.getAttribute('placeholder') || target.textContent || target.tagName.toLowerCase()).replace(/\s+/g, ' ').trim().replace(/\s*\*+$/, '').slice(0, 120)
}

// Fatos do próprio elemento para os metadados automáticos da inspeção (tipo de campo, obrigatório, limite, link…).
function elementFacts(target: Element, path: string) {
  const field = target as HTMLInputElement
  const screen = screens.find((s) => s.path === screenOf(path))
  return {
    tag: target.tagName.toLowerCase(),
    type: target.getAttribute('type') ?? (target.tagName === 'BUTTON' ? 'submit' : undefined),
    role: target.getAttribute('role') ?? undefined,
    required: target.hasAttribute('required'),
    disabled: target.hasAttribute('disabled'),
    maxLength: 'maxLength' in field ? field.maxLength : undefined,
    href: target.getAttribute('href') ?? undefined,
    isContainer: !!target.querySelector('input,select,textarea,button,a') && !target.matches('button,a'),
    screenData: screen?.data,
  }
}

// Propriedades reais (dimensões, layout, espaçamento, tipografia, cores). O clique traz :hover e :focus; uma cópia
// momentânea, invisível, dá o estado de repouso, como no Figma.
function stylesOf(target: Element) {
  const isField = target.matches('input,select,textarea')
  const hasControls = !!target.querySelector('input,select,textarea,button,a') && !target.matches('button,a')
  const hasText = isField || (!hasControls && !!target.textContent?.trim())
  const rect = target.getBoundingClientRect()
  if (target.querySelector('iframe,video')) return readElementStyles(getComputedStyle(target), rect, hasText)
  const rest = target.cloneNode(true) as Element
  rest.removeAttribute('id')
  rest.setAttribute('style', `${rest.getAttribute('style') ?? ''};visibility:hidden;transition:none;animation:none`)
  target.after(rest)
  try { return readElementStyles(getComputedStyle(rest), rect, hasText) } finally { rest.remove() }
}

function relatedScreens(path: string) {
  const current = screenFor(path)
  if (!current) return []
  const related = screens.filter((s) => !s.hidden && s.path !== current.path && current.data?.some((collection) => s.data?.includes(collection)))
  return [current, ...related].map((s) => ({ title: s.title, path: s.path === current.path ? path : s.path }))
}

function selectorFor(el: Element) {
  const parts: string[] = []
  let e: Element = el
  while (e !== document.body && e.parentElement) {
    const tag = e.tagName
    const idx = [...e.parentElement.children].filter((c) => c.tagName === tag).indexOf(e) + 1
    parts.unshift(`${tag.toLowerCase()}:nth-of-type(${idx})`)
    e = e.parentElement
  }
  return ['body', ...parts].join(' > ')
}

function findInspectElement(label: string) {
  const visible = (el: HTMLElement) => el.offsetParent !== null
  const marked = [...document.querySelectorAll<HTMLElement>('[data-inspect-column]')]
    .filter((el) => el.dataset.inspectColumn === label && visible(el))
  const inDialog = marked.find((el) => el.closest('[role="dialog"]'))
  if (inDialog) return inDialog
  const columnHeader = marked.find((el) => el.tagName === 'TH')
  if (columnHeader) return columnHeader
  if (marked.length) return marked[0]

  const normalize = (text: string) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim()
  const wanted = normalize(label)
  const matches = [...document.querySelectorAll<HTMLElement>('th,td,label,h1,h2,h3,button,[role="button"],[aria-label]')]
    .filter((el) => {
      if (!visible(el)) return false
      const text = normalize(el.getAttribute('aria-label') || el.innerText || '')
      return text === wanted || (['H1', 'H2', 'H3'].includes(el.tagName) && text.includes(wanted))
    })
  return matches.find((el) => el.closest('[role="dialog"]')) ?? matches.sort((a, b) => a.innerText.length - b.innerText.length)[0] ?? null
}

/** Camada de pinos dentro do protótipo. Só existe quando rodando dentro da casca. */
// Contorno numerado dos elementos (data-ref) ligados a uma HU na lateral de Requisitos.
type TraceRect = { key: string; rect: DOMRect; label: string; number: number; active: boolean }
function traceRectsFor(targets?: TraceTargets | null): TraceRect[] {
  return (targets?.items ?? []).flatMap((item, index) => [...document.querySelectorAll<HTMLElement>(`[data-ref="${CSS.escape(item.id)}"]`)]
    .filter((el) => el.getClientRects().length > 0 && el.getBoundingClientRect().width > 0)
    .slice(0, 12).map((el, n) => ({ key: `${item.id}:${n}`, rect: el.getBoundingClientRect(), label: item.label, number: index + 1, active: item.id === targets?.active })))
}
function TraceBox({ t }: { t: TraceRect }) {
  return <div aria-label={`Relação ${t.number}: ${t.label}`} title={t.label} data-trace-highlight={t.active ? 'ativo' : 'relacionado'} className={cn('pointer-events-none absolute rounded-md', t.active ? 'z-20 border-[3px] border-violet-600 bg-violet-500/10 shadow-[0_0_0_4px_rgba(124,58,237,0.25)]' : 'border-2 border-dashed border-violet-500/80 bg-violet-400/5')} style={{ left: t.rect.left - 3, top: t.rect.top - 3, width: t.rect.width + 6, height: t.rect.height + 6 }}><span className={cn('absolute -top-2.5 -left-2.5 grid size-5 place-items-center rounded-full text-[11px] font-semibold text-white', t.active ? 'bg-violet-600' : 'bg-violet-500/80')}>{t.number}</span></div>
}
export function PinLayer() {
  const { pathname, search } = useLocation()
  const [st, setSt] = useState<Omit<ToFrame, 'src'>>({ profile: '', mode: 'off', pins: [], active: null, highlights: [] })
  const pinDrag = useRef<{ id: string; pointerId: number; startX: number; startY: number; moved: boolean } | null>(null)
  const suppressPinClick = useRef(false)
  const [dragPosition, setDragPosition] = useState<{ id: string; left: number; top: number } | null>(null)
  const [pendingMove, setPendingMove] = useState<{ id: string; anchor: PinAnchor } | null>(null)
  const [moveError, setMoveError] = useState('')
  const [hover, setHover] = useState<DOMRect | null>(null)
  const [inspectPopup, setInspectPopupState] = useState<InspectPopup | null>(null)
  const [editingMetadataField, setEditingMetadataField] = useState<InspectionMetadataField | null>(null)
  const [metadataDraft, setMetadataDraft] = useState('')
  const [metadataSaveError, setMetadataSaveError] = useState(false)
  const inspectPopupRef = useRef<InspectPopup | null>(null)
  const inspectPopupDrag = useRef<{ pointerId: number; startX: number; startY: number; left: number; top: number; width: number; height: number } | null>(null)
  const inspectionMetadataCache = useRef(new Map<string, Partial<Record<InspectionMetadataField, string>>>())
  const updateInspectPopup = (next: InspectPopup | null | ((current: InspectPopup | null) => InspectPopup | null)) => {
    const value = typeof next === 'function' ? next(inspectPopupRef.current) : next
    inspectPopupRef.current = value
    setInspectPopupState(value)
  }
  // Ficha manual (inspectCards) por cima dos metadados automáticos do elemento.
  const inspectInfoFor = (label: string, target: Element) => {
    const screenKey = screenOf(pathname)
    const info = { ...autoInspectCard(elementFacts(target, pathname)), ...(st.inspectCards?.[label] ?? { screens: relatedScreens(pathname) }) }
    const key = `${screenKey}:${label}`
    let saved = inspectionMetadataCache.current.get(key)
    if (!saved) {
      saved = { ...(screenKey === pathname ? {} : loadInspectionMetadata(pathname, label)), ...loadInspectionMetadata(screenKey, label) }
      inspectionMetadataCache.current.set(key, saved)
    }
    return { ...info, origin: saved.origin ?? info.origin, rule: saved.rule ?? info.rule, evidence: saved.evidence ? [saved.evidence] : info.evidence }
  }
  const [, redraw] = useReducer((x: number) => x + 1, 0)

  useEffect(() => post({ type: 'route', path: pathname + search, screen: screenOf(pathname) }), [pathname, search])

  useEffect(() => {
    updateInspectPopup(null)
    setHover(null)
    pinDrag.current = null
    setDragPosition(null)
    setPendingMove(null)
    setMoveError('')
  }, [pathname])

  useEffect(() => {
    setEditingMetadataField(null)
    setMetadataDraft('')
    setMetadataSaveError(false)
  }, [inspectPopup?.label, inspectPopup?.path])

  useEffect(() => {
    const onMsg = (e: MessageEvent<ToFrame | PinMoveResult>) => {
      if (e.origin === location.origin && e.source === parent && e.data?.src === 'protoshell-shell') {
        if ('type' in e.data) {
          setPendingMove(null)
          setMoveError(e.data.error ?? '')
          return
        }
        if (e.data.mode !== 'inspect') updateInspectPopup(null)
        setSt(e.data)
      }
    }
    addEventListener('message', onMsg)
    return () => removeEventListener('message', onMsg)
  }, [])

  useEffect(() => {
    const target = st.inspectTarget
    if (!target || target.path.split('?')[0] !== pathname) return
    let raf = 0
    let attempts = 0
    const locate = () => {
      const el = findInspectElement(target.label)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' })
        redraw()
      } else if (attempts++ < 30) raf = requestAnimationFrame(locate)
    }
    raf = requestAnimationFrame(locate)
    return () => cancelAnimationFrame(raf)
  }, [st.inspectTarget, pathname])
  // Rastreabilidade: rola até o elemento ativo quando ele muda.
  const traceActive = st.traceTargets?.active ?? null
  useEffect(() => {
    if (!traceActive) return
    const el = [...document.querySelectorAll<HTMLElement>(`[data-ref="${CSS.escape(traceActive)}"]`)].find((item) => item.getClientRects().length > 0)
    el?.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' })
    redraw()
  }, [traceActive, pathname])

  const componentKey = st.componentTarget ? `${st.componentTarget.kind}:${st.componentTarget.id}` : null
  useEffect(() => {
    if (!st.componentTarget) return
    const target = componentElements(st.componentTarget).find((el) => el.getClientRects().length > 0)
    target?.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' })
    redraw()
    // Selection identity prevents scrolling again on unrelated shell updates.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [componentKey, pathname])

  useEffect(() => {
    if (!st.inspectShortcutEnabled) return
    const onShortcut = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.key.toLowerCase() !== 'i') return
      const target = e.target as HTMLElement | null
      if (target && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))) return
      e.preventDefault()
      post({ type: 'inspect-toggle' })
    }
    document.addEventListener('keydown', onShortcut)
    return () => document.removeEventListener('keydown', onShortcut)
  }, [st.inspectShortcutEnabled])

  useEffect(() => {
    if (!st.active || st.mode === 'off') return
    const dismissOnOutsideClick = (event: PointerEvent) => {
      if (event.target instanceof Element && event.target.closest('[data-annotation-pin]')) return
      post({ type: 'dismiss-pin' })
    }
    document.addEventListener('pointerdown', dismissOnOutsideClick, true)
    return () => document.removeEventListener('pointerdown', dismissOnOutsideClick, true)
  }, [st.active, st.mode])

  // Reposiciona pinos quando a página rola, redimensiona ou muda.
  useEffect(() => {
    let raf = 0
    const schedule = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(redraw)
    }
    addEventListener('scroll', schedule, true)
    addEventListener('resize', schedule)
    const mo = new MutationObserver(schedule)
    mo.observe(document.body, { subtree: true, childList: true, attributes: true })
    return () => {
      removeEventListener('scroll', schedule, true)
      removeEventListener('resize', schedule)
      mo.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [])

  // Modos "anotar" e "inspecionar": capturam o clique antes do protótipo.
  useEffect(() => {
    if (st.mode !== 'add' && st.mode !== 'inspect' && st.mode !== 'components') return
    const valid = (t: EventTarget | null) =>
      t instanceof Element && !t.closest('[data-pin-layer]') ? t : null
    const targetFor = (el: Element | null) => el?.closest('button,a,input,textarea,select,[role="button"],[role="tab"],[role="row"],th,td,label,[data-slot="card"],[data-slot="data-table"],section,h1,h2,h3,[aria-label],[title]') ?? el
    const onMove = (e: MouseEvent) => {
      if (pinDrag.current) return
      if (e.target instanceof Element && e.target.closest('[data-inspect-balloon]')) return
      const el = valid(e.target)
      const column = st.mode === 'inspect' ? el?.closest<HTMLElement>('[data-inspect-column]') ?? null : null
      // No catálogo, o contorno acompanha o nó exato sob o cursor, inclusive textos,
      // ícones e contêineres sem data-slot/data-component.
      const target = st.mode === 'components' ? el : column ?? targetFor(el)
      setHover(target?.getBoundingClientRect() ?? null)
      if (inspectPopupRef.current?.fixed) return
      if (st.mode === 'inspect' && target) {
        const label = labelFor(target, column)
        updateInspectPopup({ label, info: inspectInfoFor(label, target), ...inspectCardPosition(target.getBoundingClientRect(), { x: e.clientX, y: e.clientY }, { width: innerWidth, height: innerHeight }), fixed: false, path: pathname, screenKey: screenOf(pathname), selector: selectorFor(target), comment: '', saved: false, saveError: false })
      } else updateInspectPopup(null)
    }
    const onClick = (e: MouseEvent) => {
      const el = valid(e.target)
      if (!el) return
      if (st.mode === 'components' && !el.closest('[data-screen-content],[role="dialog"],[data-slot="sheet-content"]')) return
      e.preventDefault()
      e.stopPropagation()
      if (st.mode === 'components') {
        const component = componentFor(el)
        if (component) post({ type: 'component-select', ...component })
        return
      }
      const column = st.mode === 'inspect' ? el.closest<HTMLElement>('[data-inspect-column]') : null
      const target = column ?? targetFor(el) ?? el
      if (st.mode === 'inspect') {
        const label = labelFor(target, column)
        const existing = inspectPopupRef.current
        if (existing?.label === label && existing.path === pathname) updateInspectPopup({ ...existing, fixed: true })
        else updateInspectPopup({ label, info: inspectInfoFor(label, target), ...inspectCardPosition(target.getBoundingClientRect(), { x: e.clientX, y: e.clientY }, { width: innerWidth, height: innerHeight }), fixed: true, path: pathname, screenKey: screenOf(pathname), selector: selectorFor(target), comment: '', saved: false, saveError: false })
        post({ type: 'inspect', selector: selectorFor(target), label, tag: target.tagName.toLowerCase(), text: (target.textContent ?? '').replace(/\s+/g, ' ').trim().slice(0, 260), path: pathname, auto: autoInspectCard(elementFacts(target, pathname)), styles: stylesOf(target) })
        return
      }
      const r = target.getBoundingClientRect()
      post({ type: 'pick', selector: selectorFor(target), x: (e.clientX - r.left) / Math.max(1, r.width), y: (e.clientY - r.top) / Math.max(1, r.height), px: e.clientX + scrollX, py: e.clientY + scrollY })
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && post({ type: 'cancel' })
    const block = (e: Event) => {
      if (valid(e.target)) {
        e.preventDefault()
        e.stopPropagation()
      }
    }
    document.addEventListener('mousemove', onMove, true)
    document.addEventListener('click', onClick, true)
    document.addEventListener('pointerdown', block, true)
    document.addEventListener('mousedown', block, true)
    document.addEventListener('keydown', onKey)
    document.body.style.cursor = st.mode === 'inspect' ? 'help' : 'crosshair'
    return () => {
      document.removeEventListener('mousemove', onMove, true)
      document.removeEventListener('click', onClick, true)
      document.removeEventListener('pointerdown', block, true)
      document.removeEventListener('mousedown', block, true)
      document.removeEventListener('keydown', onKey)
      document.body.style.cursor = ''
    }
  }, [st.mode, st.inspectCards, pathname])

  // Pino livre: fica no ponto clicado da página (px/py), sem depender de elemento — nunca fica "solto".
  const placed = st.pins.map((p) => ({ p,
    left: dragPosition?.id === p.id ? dragPosition.left : (pendingMove?.id === p.id ? pendingMove.anchor.px! : p.px ?? 24) - scrollX,
    top: dragPosition?.id === p.id ? dragPosition.top : (pendingMove?.id === p.id ? pendingMove.anchor.py! : p.py ?? 24 + p.n * 32) - scrollY,
    orphan: false,
  }))
  const orphanKey = placed.filter((x) => x.orphan && x.p.id !== 'draft').map((x) => x.p.id).join()
  useEffect(() => post({ type: 'orphans', ids: orphanKey ? orphanKey.split(',') : [] }), [orphanKey])

  // Fora do modo de edição (tablet, mobile, apresentação): sem pinos nem ferramentas; só o contorno da HU escolhida.
  if (st.mode === 'off') {
    if (!st.traceTargets?.items.length) return null
    return <div data-pin-layer data-trace-only className="pointer-events-none fixed inset-0 z-[9999]">{traceRectsFor(st.traceTargets).map((t) => <TraceBox key={t.key} t={t} />)}</div>
  }

  const inspectScreens = inspectPopup
    ? [...(inspectPopup.info.screens ?? [])].sort((a, b) => Number(b.path === inspectPopup.path) - Number(a.path === inspectPopup.path))
    : []
  const inspectScreen = inspectPopup ? screenFor(inspectPopup.path) : undefined
  // Padrão do balão: microtextos diretos; evidências como referências compactas.
  const inspectUnknown = inspectPopup ? [
    ...(inspectPopup.info.unknown ?? []),
    ...(!inspectPopup.info.origin || inspectPopup.info.origin === 'A definir.' ? ['Fonte real não mapeada.'] : []),
    ...(!inspectPopup.info.rule ? ['Regra não mapeada.'] : []),
    ...(!inspectPopup.info.evidence?.length ? ['Evidência não localizada.'] : []),
    ...(!inspectScreens.length ? ['Telas relacionadas não mapeadas.'] : []),
  ] : []

  const highlighted = (st.highlights ?? []).flatMap((h) => {
    const label = h.label.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
    return [...document.querySelectorAll<HTMLElement>('button,a,input,textarea,select,[role="button"],[role="tab"],th,td,label,[data-slot="card"],h1,h2,h3')]
      .filter((el) => el.offsetParent !== null && (el.getAttribute('aria-label') || el.getAttribute('placeholder') || el.innerText || '').normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().includes(label))
      .slice(0, 3).map((el) => ({ rect: el.getBoundingClientRect(), lacuna: h.lacuna, key: `${h.label}:${el.tagName}:${el.innerText?.slice(0, 24)}` }))
  })
  const inspectTargetElement = st.inspectTarget?.path.split('?')[0] === pathname ? findInspectElement(st.inspectTarget.label) : null
  const inspectTargetRect = inspectTargetElement?.getBoundingClientRect()
  const componentRects = st.componentTarget ? componentElements(st.componentTarget)
    .filter((el) => el.getClientRects().length > 0 && el.getBoundingClientRect().width > 0)
    .slice(0, 40).map((el) => el.getBoundingClientRect()) : []
  const saveMetadataField = (field: InspectionMetadataField) => {
    if (!inspectPopup || !metadataDraft.trim()) return
    const value = metadataDraft.trim()
    const ok = saveInspectionMetadata({ screen: inspectPopup.screenKey, element: inspectPopup.label, field, value })
    setMetadataSaveError(!ok)
    if (!ok) return
    const key = `${inspectPopup.screenKey}:${inspectPopup.label}`
    inspectionMetadataCache.current.set(key, { ...inspectionMetadataCache.current.get(key), [field]: value })
    updateInspectPopup((p) => p ? { ...p, info: {
      ...p.info,
      ...(field === 'origin' ? { origin: value } : {}),
      ...(field === 'rule' ? { rule: value } : {}),
      ...(field === 'evidence' ? { evidence: [value] } : {}),
    } } : p)
    setEditingMetadataField(null)
    setMetadataDraft('')
  }
  const metadataField = (field: InspectionMetadataField, title: string, value: string | undefined) => {
    if (!inspectPopup) return null
    const empty = field === 'origin' ? !value || value === 'A definir.' : !value
    const editing = editingMetadataField === field
    const displayedValue = value ?? ''
    return <div key={field}>
      <div className="flex items-center gap-2">
        <p className="font-medium">{title}</p>
        {!editing && <button type="button" className="inline-flex items-center rounded-md border bg-background px-1.5 py-0.5 text-[11px] font-medium text-foreground hover:bg-muted" onClick={(e) => { e.stopPropagation(); setEditingMetadataField(field); setMetadataDraft(field === 'evidence' ? inspectPopup.info.evidence?.join(' · ') ?? '' : empty ? '' : displayedValue); setMetadataSaveError(false) }}>{empty ? '+ Adicionar' : 'Editar'}</button>}
      </div>
      {editing ? <div className="mt-1 space-y-1.5">
        <div className="flex gap-1.5">
          <input autoFocus value={metadataDraft} onChange={(e) => { setMetadataDraft(e.target.value); setMetadataSaveError(false) }} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); saveMetadataField(field) } }} placeholder={field === 'origin' ? 'Sistema, base ou serviço' : field === 'rule' ? 'Descreva a regra' : 'Arquivo ou referência'} className="min-w-0 flex-1 rounded-md border bg-background px-2 py-1.5 text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring" />
          <button type="button" disabled={!metadataDraft.trim()} className="rounded-md bg-primary px-2 py-1 text-[11px] text-primary-foreground disabled:opacity-50" onClick={(e) => { e.stopPropagation(); saveMetadataField(field) }}>Salvar</button>
        </div>
        {metadataSaveError && <p className="text-[11px] text-destructive">Falha ao salvar.</p>}
      </div> : value ? field === 'evidence' ? <div className="flex flex-wrap gap-1">{inspectPopup.info.evidence?.map((item) => <code key={item} className="rounded bg-muted px-1.5 py-0.5 text-[11px] text-muted-foreground">{item}</code>)}</div> : <p className={cn('text-muted-foreground', empty && 'text-red-700 dark:text-red-300')}>{value}</p> : null}
    </div>
  }

  const dropTarget = (clientX: number, clientY: number) => {
    const element = document.elementsFromPoint(clientX, clientY).find((el) => !el.closest('[data-pin-layer]'))
    if (!element || element === document.documentElement || element === document.body) return null
    return element.closest('button,a,input,textarea,select,[role="button"],[role="tab"],th,td,label,[data-slot="card"],section,h1,h2,h3') ?? element
  }

  return (
    <div data-pin-layer className="pointer-events-none fixed inset-0 z-[9999]">
      {moveError && <div role="alert" className="pointer-events-auto absolute top-3 left-3 max-w-sm rounded-lg border bg-popover p-3 text-xs text-popover-foreground shadow-lg">{moveError}<button type="button" className="ml-2 underline" onClick={() => setMoveError('')}>Fechar</button></div>}
      {pendingMove && <div role="status" className="absolute top-3 left-3 rounded-lg border bg-popover p-2 text-xs text-popover-foreground">Salvando nova posição…</div>}
      {highlighted.map((h) => <div key={h.key} className={cn('absolute rounded-sm border-2', h.lacuna ? 'border-red-500 bg-red-500/10' : 'border-sky-500 bg-sky-400/10')} style={{ left: h.rect.left, top: h.rect.top, width: h.rect.width, height: h.rect.height }} />)}
      {inspectTargetRect && <div aria-label={`Dado relacionado: ${st.inspectTarget?.label}`} title={`Dado relacionado: ${st.inspectTarget?.label}`} className="pointer-events-none absolute z-20 border-2 border-amber-500 bg-yellow-300/15 shadow-[0_0_0_2px_rgba(250,204,21,0.35)]" style={{ left: inspectTargetRect.left, top: inspectTargetRect.top, width: inspectTargetRect.width, height: inspectTargetRect.height }} />}
      {traceRectsFor(st.traceTargets).map((t) => <TraceBox key={t.key} t={t} />)}
      {componentRects.map((rect, index) => <div key={index} aria-label={`Componente destacado: ${st.componentTarget?.id}`} className="pointer-events-none absolute rounded-sm border-2 border-orange-500 bg-orange-400/15 shadow-[0_0_0_2px_rgba(249,115,22,0.25)]" style={{ left: rect.left, top: rect.top, width: rect.width, height: rect.height }} />)}
      {(dragPosition || st.mode === 'add' || st.mode === 'inspect' || st.mode === 'components') && hover && (
        <div
          className="absolute rounded-sm outline-2 outline-blue-500 outline-dashed"
          style={{ left: hover.left, top: hover.top, width: hover.width, height: hover.height }}
        />
      )}
      {st.mode === 'inspect' && inspectPopup && <div
        data-inspect-balloon
        onClick={() => { if (!inspectPopup.fixed) updateInspectPopup((p) => p ? { ...p, fixed: true } : p) }}
        className="pointer-events-auto absolute z-10 max-h-[70vh] w-80 overflow-y-auto rounded-xl border bg-popover p-3 text-popover-foreground shadow-xl"
        style={{ left: inspectPopup.left, top: inspectPopup.top }}
      >
        <div
          className={cn('mb-2 flex items-center gap-2', inspectPopup.fixed && 'cursor-move')}
          onPointerDown={(e) => {
            if (!inspectPopup.fixed || (e.target instanceof Element && e.target.closest('button'))) return
            e.preventDefault()
            e.stopPropagation()
            const rect = e.currentTarget.parentElement?.getBoundingClientRect()
            inspectPopupDrag.current = { pointerId: e.pointerId, startX: e.clientX, startY: e.clientY, left: inspectPopup.left, top: inspectPopup.top, width: rect?.width ?? 320, height: rect?.height ?? 120 }
            e.currentTarget.setPointerCapture(e.pointerId)
          }}
          onPointerMove={(e) => {
            const drag = inspectPopupDrag.current
            if (!drag || drag.pointerId !== e.pointerId) return
            e.preventDefault()
            updateInspectPopup((p) => p ? {
              ...p,
              left: Math.min(Math.max(12, drag.left + e.clientX - drag.startX), Math.max(12, innerWidth - drag.width - 12)),
              top: Math.min(Math.max(12, drag.top + e.clientY - drag.startY), Math.max(12, innerHeight - drag.height - 12)),
            } : p)
          }}
          onPointerUp={(e) => { if (inspectPopupDrag.current?.pointerId === e.pointerId) inspectPopupDrag.current = null }}
          onPointerCancel={() => { inspectPopupDrag.current = null }}
        >
          <p className="min-w-0 flex-1 text-[15px] font-semibold">{inspectPopup.label}</p>
          {inspectPopup.fixed ? <><span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] text-primary">Fixado</span><button type="button" aria-label="Fechar balão fixado" className="rounded p-1 text-muted-foreground hover:bg-muted" onClick={(e) => { e.stopPropagation(); updateInspectPopup(null) }}>×</button></> : <span className="text-[11px] text-muted-foreground">Clique para fixar</span>}
        </div>
        <div className="space-y-2 text-[13px]">
          <p className="text-[11px] text-muted-foreground">{inspectScreen?.title ?? 'Tela'} · <code>{inspectPopup.path}</code></p>
          {!!inspectScreen?.data?.length && <p className="text-[11px] text-muted-foreground">Coleções usadas no protótipo: {inspectScreen.data.join(', ')}</p>}
          {metadataField('origin', 'Fonte real', inspectPopup.info.origin ?? 'A definir.')}
          {metadataField('rule', 'Regra', inspectPopup.info.rule)}
          <div className="border-t pt-1">{metadataField('evidence', 'Evidência no protótipo', inspectPopup.info.evidence?.length ? inspectPopup.info.evidence.join(' · ') : undefined)}</div>
          {!!inspectUnknown.length && <div className="space-y-1 rounded-md border border-red-300 bg-red-50 px-2.5 py-2 text-[11px] text-red-800 dark:border-red-800 dark:bg-red-950/40 dark:text-red-300"><p className="font-semibold">Não confirmado</p>{inspectUnknown.map((item) => <p key={item}>{item}</p>)}</div>}
          {inspectPopup.fixed && <div className="border-t pt-2"><p className="mb-1 font-medium">Telas relacionadas</p>{inspectScreens.length ? <div className="space-y-1">{inspectScreens.map((screen) => <button key={screen.path} type="button" className="block w-full rounded px-2 py-1.5 text-left text-[13px] text-primary hover:bg-muted" onClick={(e) => { e.stopPropagation(); post({ type: 'inspect-open-screen', path: screen.path, label: inspectPopup.label }) }}>{screen.title}{screen.path === inspectPopup.path && <span className="ml-1 rounded bg-black px-1 py-0.5 text-[10px] text-white">Atual</span>}<span className="ml-1 text-[11px] text-muted-foreground">{screen.path}</span></button>)}</div> : <p className="text-[11px] text-red-700 dark:text-red-300">Sem telas mapeadas.</p>}</div>}
          {inspectPopup.fixed && <div className="space-y-2 border-t pt-2">
            <label className="block font-medium" htmlFor="inspect-adjustment">Comente observações</label>
            <textarea id="inspect-adjustment" value={inspectPopup.comment} onChange={(e) => updateInspectPopup((p) => p ? { ...p, comment: e.target.value, saved: false, saveError: false } : p)} placeholder="Escreva uma observação…" className="min-h-20 w-full resize-y rounded-md border bg-background px-2.5 py-2 text-[13px] outline-none focus-visible:ring-2 focus-visible:ring-ring" />
            <div className="flex items-center justify-between gap-2">
              {inspectPopup.saved ? <span className="text-[11px] text-emerald-600">Salvo para revisão.</span> : inspectPopup.saveError ? <span className="text-[11px] text-destructive">Falha ao salvar.</span> : <span className="text-[11px] text-muted-foreground">Pendente de revisão.</span>}
              <button type="button" disabled={!inspectPopup.comment.trim()} className="rounded-md bg-primary px-2.5 py-1.5 text-[13px] text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50" onClick={(e) => {
                e.stopPropagation()
                const ok = saveInspectionAdjustment({ screen: inspectPopup.path, selector: inspectPopup.selector, element: inspectPopup.label, origin: inspectPopup.info.origin ?? 'Desconhecida.', rule: inspectPopup.info.rule, screens: inspectPopup.info.screens ?? [], comment: inspectPopup.comment.trim() })
                updateInspectPopup((p) => p ? { ...p, saved: ok, saveError: !ok } : p)
              }}>Salvar</button>
            </div>
          </div>}
        </div>
      </div>}
      {placed.map(({ p, left, top, orphan }) => {
        const active = st.active === p.id
        return (
          <div
            key={p.id}
            data-annotation-pin
            className="group absolute"
            style={{ left, top }}
          >
            <button
              type="button"
              aria-label={p.text ? `Ver comentário ${p.n || ''}` : `Selecionar pin ${p.n || ''}`}
              aria-pressed={active}
              title={p.id === 'draft' ? 'Nova anotação' : 'Clique para ver o comentário ou arraste para marcar outro elemento'}
              disabled={!!pendingMove}
              onPointerDown={(event) => {
                if (p.id === 'draft' || pendingMove || event.button !== 0) return
                event.preventDefault()
                event.stopPropagation()
                suppressPinClick.current = false
                setMoveError('')
                pinDrag.current = { id: p.id, pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, moved: false }
                event.currentTarget.setPointerCapture(event.pointerId)
              }}
              onPointerMove={(event) => {
                const drag = pinDrag.current
                if (!drag || drag.id !== p.id || drag.pointerId !== event.pointerId) return
                if (!drag.moved && Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) < 5) return
                drag.moved = true
                setDragPosition({ id: p.id, left: event.clientX, top: event.clientY })
                setHover(dropTarget(event.clientX, event.clientY)?.getBoundingClientRect() ?? null)
              }}
              onPointerUp={(event) => {
                const drag = pinDrag.current
                if (!drag || drag.id !== p.id || drag.pointerId !== event.pointerId) return
                pinDrag.current = null
                event.currentTarget.releasePointerCapture(event.pointerId)
                setDragPosition(null)
                setHover(null)
                suppressPinClick.current = drag.moved
                if (!drag.moved) return
                const target = dropTarget(event.clientX, event.clientY)
                if (!target) { setMoveError('Solte o pin sobre um elemento da tela.'); return }
                const rect = target.getBoundingClientRect()
                const anchor: PinAnchor = { selector: selectorFor(target), x: (event.clientX - rect.left) / Math.max(1, rect.width), y: (event.clientY - rect.top) / Math.max(1, rect.height), px: event.clientX + scrollX, py: event.clientY + scrollY }
                setPendingMove({ id: p.id, anchor })
                post({ type: 'pin-move', id: p.id, screen: p.screen, anchor })
              }}
              onPointerCancel={() => { pinDrag.current = null; setDragPosition(null); setHover(null); suppressPinClick.current = true }}
              onLostPointerCapture={() => { pinDrag.current = null; setDragPosition(null); setHover(null) }}
              onKeyDown={(event) => {
                if (event.key !== 'Escape' || !pinDrag.current) return
                event.stopPropagation()
                pinDrag.current = null
                setDragPosition(null)
                setHover(null)
                suppressPinClick.current = true
              }}
              onClick={() => {
                if (suppressPinClick.current) { suppressPinClick.current = false; return }
                post({ type: 'select', id: p.id })
              }}
              className={cn(
                'pointer-events-auto touch-none cursor-grab active:cursor-grabbing flex size-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full rounded-bl-none text-[11px] font-semibold text-white shadow-md ring-2 ring-white transition-transform',
                orphan ? 'bg-red-600' : kinds[p.kind].color,
                active && 'scale-125 ring-black',
              )}
            >
              {p.n || '+'}
            </button>
            {p.text && active && dragPosition?.id !== p.id && (
              <div className="pointer-events-auto absolute top-3 left-3 w-60 rounded-md border bg-popover p-2 text-xs text-popover-foreground shadow-lg">
                <p className="mb-1 font-semibold">
                  {kinds[p.kind].label}
                  {orphan && <span className="ml-1 font-normal text-red-600">· ponto não encontrado</span>}
                </p>
                <p className="whitespace-pre-wrap">{p.text}</p>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
