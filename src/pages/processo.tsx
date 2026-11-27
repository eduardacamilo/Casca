import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Bell, CircleAlert, ExternalLink, Mail, Maximize, Maximize2, Minimize, Minus, Monitor, Plus, Search, X } from '@/components/icons'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { arestas, fases, nos, pools, raias, type No } from '@/lib/processo'
import { cn } from '@/lib/utils'
import { EmailTemplateDialog } from '@/trace/email-templates-panel'
import { markerIcons, ProcessMarkers, useProcessMarkers } from '@/trace/process-markers'
import type { ModeloEmailId } from '@/trace/email-templates-panel'

// Geometria do diagrama (px, antes do zoom).
const COL = 228
// Espaço sob as etapas para rótulos de decisões e fluxos de retorno.
const RAIA = 180
const TOPO = 40 // faixa das fases
const POOL_W = 30
const RAIA_W = 132
const ESQ = POOL_W + RAIA_W
const TAREFA = { w: 184, h: 82 }
const cols = Math.max(...nos.map((n) => n.col)) + 1
const LARG = cols * COL + 20
const ALT = TOPO + raias.length * RAIA

const raiaIdx = (id: string) => raias.findIndex((r) => r.id === id)
const poolDe = (raia: string) => pools.find((p) => p.id === raias.find((r) => r.id === raia)?.pool)!
const cx = (n: No) => n.col * COL + COL / 2 + 10
const cy = (n: No) => TOPO + raiaIdx(n.raia) * RAIA + RAIA / 2
const meia = (n: No) => (n.tipo === 'tarefa' || n.tipo === 'email' || n.tipo === 'notificacao' ? TAREFA : n.tipo === 'decisao' || n.tipo === 'paralelo' ? { w: 42, h: 42 } : { w: 34, h: 34 })
const tipoNome: Record<No['tipo'], string> = { inicio: 'Evento de início', fim: 'Evento de fim', tarefa: 'Tarefa', email: 'Envio de e-mail', notificacao: 'Notificação do sistema', decisao: 'Decisão (exclusiva)', paralelo: 'Paralelo', tempo: 'Evento de tempo / alerta' }
const normalizarBusca = (value: string) => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('pt-BR').trim()
const textoBuscaNo = (no: No) => `${no.rotulo} ${no.descricao ?? ''} ${(no.regras ?? []).join(' ')} ${no.raia} ${no.fora ? 'fora do sistema' : ''} ${no.tipo} ${raias.find((raia) => raia.id === no.raia)?.nome ?? ''} ${fases.find((fase) => fase.id === no.fase)?.nome ?? ''}`
// Quebra o rótulo em linhas de até ~17 caracteres.
function linhas(t: string, max = 17) {
  const out: string[] = []
  for (const p of t.split(' ')) {
    const u = out.at(-1)
    if (u !== undefined && (u + ' ' + p).length <= max) out[out.length - 1] = `${u} ${p}`
    else out.push(p)
  }
  return out
}

// Caminho ortogonal: para frente sai pela direita e entra pela esquerda; para trás (retorno) passa por baixo.
function caminho(a: No, b: No) {
  const [ax, ay, bx, by] = [cx(a), cy(a), cx(b), cy(b)]
  const ma = meia(a)
  const mb = meia(b)
  const canalInferior = Math.max(ay, by) + RAIA / 2 - 10
  // Desvios onde o caminho direto atravessaria uma etapa intermediária.
  if ((a.id === 'assinar-taa' && b.id === 'taa-nao-aceito') || (a.id === 'painel' && b.id === 'formalizar')) {
    const sx = ax + ma.w / 2
    const desvio = sx + (a.id === 'painel' ? 20 : 27)
    return { d: `M${sx},${ay} H${desvio} V${canalInferior} H${bx} V${by + mb.h / 2}`, lx: (desvio + bx) / 2, ly: canalInferior - 5, linhaY: canalInferior }
  }
  if (a.id === 'assinatura-taa-externa' && b.id === 'proposta') {
    const sx = ax + ma.w / 2
    const tx = bx - mb.w / 2
    const canalSuperior = ay - RAIA / 2 + 12
    const mx = tx - 16
    return { d: `M${sx},${ay} H${sx + 18} V${canalSuperior} H${mx} V${by} H${tx}`, lx: (sx + 18 + mx) / 2, ly: canalSuperior - 5, linhaY: canalSuperior }
  }
  if (a.id === 'confirma-desistencia' && b.id === 'registrar-saida') {
    const sx = ax + ma.w / 2
    const tx = bx - mb.w / 2
    const mx = tx - 16
    const canalSuperior = ay - RAIA / 2 + 12
    return { d: `M${sx},${ay} H${sx + 44} V${canalSuperior} H${mx} V${by} H${tx}`, lx: (sx + 44 + mx) / 2, ly: canalSuperior - 5, linhaY: canalSuperior }
  }
  if (a.id === 'dr-aceita' && b.id === 'aceite') {
    // A aprovação sai pelo topo da decisão para não dividir a linha do ajuste.
    const tx = bx - mb.w / 2
    const mx = tx - 16
    const canalSuperior = ay - RAIA / 2 + 14
    return { d: `M${ax},${ay - ma.h / 2} V${canalSuperior} H${mx} V${by} H${tx}`, lx: ax + 110, ly: canalSuperior - 5, linhaY: canalSuperior }
  }
  if (b.col > a.col) {
    const sx = ax + ma.w / 2
    const tx = bx - mb.w / 2
    if (ay === by) return { d: `M${sx},${ay} H${tx}`, lx: (sx + tx) / 2, ly: ay - TAREFA.h / 2 - 8, linhaY: ay }
    // A ligação à confirmação do DR passa entre os avisos das colunas 29 e 30.
    const mx = a.id === 'status-int' && b.id === 'confirma-desistencia' ? bx - 104 : tx - 16
    return { d: `M${sx},${ay} H${mx} V${by} H${tx}`, lx: sx + (mx - sx) / 2, ly: ay - TAREFA.h / 2 - 8, linhaY: ay }
  }
  if (b.col === a.col) {
    const dir = by > ay ? 1 : -1
    return { d: `M${ax},${ay + (dir * ma.h) / 2} V${by - (dir * mb.h) / 2}`, lx: ax, ly: (ay + by) / 2, linhaY: (ay + by) / 2 }
  }
  const baixo = canalInferior
  return { d: `M${ax},${ay + ma.h / 2} V${baixo} H${bx} V${by + mb.h / 2}`, lx: (ax + bx) / 2, ly: baixo - 5, linhaY: baixo }
}

// Mapa do processo: visão BPMN de ponta a ponta (atores em raias, fases no topo). Clique numa etapa para ver os detalhes
// e abrir a tela correspondente no protótipo.
// Painel da casca (não é tela do protótipo): abre pelo botão “Mapa do processo” no topo da casca.
// abrirTela: leva o protótipo (iframe) para a tela da etapa e fecha o painel.
// preencher: ocupa toda a altura disponível (painel da casca) e encaixa o diagrama na largura e na altura.
type PreviewScenario = { label: string; path: string; profile?: string }
type MacroConflict = { title: string; macro: string; projeto: string }

// Telas do protótipo de uma etapa: a tela vinculada ou, numa decisão, uma por caminho.
export function cenariosDaEtapa(sel: No): { scenarios: PreviewScenario[]; title: string; profile?: string } | null {
  const porId = Object.fromEntries(nos.map((n) => [n.id, n]))
  const branches = sel.tipo === 'decisao'
    ? arestas.filter((edge) => edge.de === sel.id).flatMap((edge) => {
      const target = porId[edge.para]
      const path = target?.tela ?? sel.tela
      return path ? [{ label: edge.rotulo ? `Se ${edge.rotulo}` : target?.rotulo ?? 'Caminho', path, profile: target ? target.perfilTela ?? raias.find((raia) => raia.id === target.raia)?.perfil : undefined }] : []
    })
    : []
  const profile = sel.perfilTela ?? raias.find((raia) => raia.id === sel.raia)?.perfil
  const scenarios = branches.length ? branches : sel.tela ? [{ label: 'Tela vinculada', path: sel.tela, profile }] : []
  return scenarios.length ? { scenarios, title: sel.rotulo || tipoNome[sel.tipo], profile } : null
}

// Etapas com tela, na ordem do processo (fase, depois coluna): navegação anterior/próxima da prévia.
export const etapasComTela = [...nos].sort((a, b) => fases.findIndex((f) => f.id === a.fase) - fases.findIndex((f) => f.id === b.fase) || a.col - b.col).filter((n) => cenariosDaEtapa(n))

// Detalhamento de uma etapa (raia, descrição, conflitos, e-mail, notificação, regras e marcadores).
export function DetalheEtapa({ no, macroConflicts, verTemplate }: { no: No; macroConflicts?: MacroConflict[]; verTemplate: (id: ModeloEmailId) => void }) {
  return <>
            <div className="mb-3 flex flex-wrap gap-1.5">
              <Badge variant="outline" style={{ borderColor: poolDe(no.raia).cor, color: poolDe(no.raia).cor }}>{poolDe(no.raia).nome} · {raias.find((r) => r.id === no.raia)?.nome}</Badge>
            </div>
            {(no.descricao || no.fora) && <p className="text-sm">{no.fora && <Badge variant="secondary" className="mr-2 align-middle">Fora do sistema</Badge>}{no.descricao}</p>}
            {!!macroConflicts?.length && <section className="mt-3 space-y-2 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-950" aria-label="Conflito com o mapa macro">
              <h4 className="flex items-center gap-1.5 font-semibold"><CircleAlert className="size-4 shrink-0 text-red-600" /> Conflito com o mapa macro</h4>
              {macroConflicts.map((conflict) => <div key={conflict.title} className="space-y-1 border-t border-red-200 pt-2 first:border-t-0 first:pt-0">
                <p className="font-semibold">{conflict.title}</p>
                <p><span className="font-medium">Mapa macro:</span> {conflict.macro}</p>
                <p><span className="font-medium">Projeto atual:</span> {conflict.projeto}</p>
              </div>)}
            </section>}
            {no.templateEmail && <div className="mt-3 rounded-lg border border-sky-500/30 bg-sky-500/5 p-3 text-sm">
              <p className="font-semibold">Template do e-mail</p>
              <Button type="button" size="sm" variant="outline" className="mt-2 w-full" onClick={() => verTemplate(no.templateEmail!)}><Mail /> Ver template do e-mail</Button>
            </div>}
            {no.notificacao && <div className="mt-3 rounded-lg border border-violet-500/30 bg-violet-500/5 p-3 text-sm">
              <p className="flex items-center gap-1.5 font-semibold"><Bell className="size-4" />{no.notificacao.canal === 'sino' ? 'Notificação no sino' : 'Aviso na tela'}</p>
              <p className="mt-1"><span className="text-muted-foreground">Para:</span> {no.notificacao.destinatario}</p>
              <p className="mt-1"><span className="text-muted-foreground">Quando:</span> {no.notificacao.quando}</p>
              <p className="mt-1 text-muted-foreground">{no.notificacao.detalhe}</p>
            </div>}
            {!!no.regras?.length && (
              <ul className="mt-3 list-disc space-y-1 pl-4 text-sm text-muted-foreground">
                {no.regras.map((r) => <li key={r}>{r}</li>)}
              </ul>
            )}
            <ProcessMarkers key={no.id} processId={no.id} />
  </>
}
export function MapaProcesso({ abrirTela, preencher, macroConflicts = {}, busca = '', onBuscaChange, toolbarTarget }: { abrirTela: (scenarios: PreviewScenario[], title: string, profile?: string, processId?: string) => void; preencher?: boolean; macroConflicts?: Record<string, MacroConflict[]>; busca?: string; onBuscaChange?: (value: string) => void; toolbarTarget?: HTMLElement | null }) {
  const markersByProcess = useProcessMarkers()
  const area = useRef<HTMLDivElement>(null)
  const tela = useRef<HTMLDivElement>(null)
  const [zoom, setZoom] = useState(0.8)
  const [sel, setSel] = useState<No | null>(null)
  const [templateEmailId, setTemplateEmailId] = useState<ModeloEmailId | null>(null)
  const [ator, setAtor] = useState('todos')
  // Tela cheia: pede ao navegador; se não for permitido, o mapa cobre a janela toda.
  const [cheia, setCheia] = useState(false)
  const alternarCheia = () => {
    if (document.fullscreenElement) void document.exitFullscreen()
    else if (cheia) setCheia(false)
    else tela.current?.requestFullscreen().then(() => setCheia(true), () => setCheia(true))
  }
  // Ajustar: tela cheia encaixa largura e altura; painel preserva leitura e permite rolagem vertical; página, só a largura.
  const ajustar = () => {
    const el = area.current
    if (!el) return
    const w = (el.clientWidth - 8) / LARG
    const h = ((el.parentElement?.clientHeight ?? el.clientHeight) - 20) / ALT
    // Painel: não reduz demais os rótulos; o conteúdo maior pode ser percorrido também na vertical.
    setZoom(Math.max(0.3, Math.min(1.2, preencher && !cheia ? Math.max(0.72, h) : cheia ? Math.min(w, h) : w)))
  }
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (sel) setSel(null)
      else if (cheia && !document.fullscreenElement) setCheia(false)
    }
    const onFs = () => setCheia(!!document.fullscreenElement)
    addEventListener('keydown', onKey)
    document.addEventListener('fullscreenchange', onFs)
    return () => (removeEventListener('keydown', onKey), document.removeEventListener('fullscreenchange', onFs))
  }, [sel, cheia])
  // Ao entrar ou sair da tela cheia, reencaixa o diagrama.
  useEffect(() => { requestAnimationFrame(ajustar) }, [cheia]) // eslint-disable-line react-hooks/exhaustive-deps

  // Zoom: Ctrl/⌘ + roda do mouse (ou pinça no trackpad) e teclas + / − / 0; arrastar com o mouse move o diagrama.
  const Z_MIN = 0.3, Z_MAX = 2.5
  const zoomPor = (f: number) => setZoom((z) => Math.min(Z_MAX, Math.max(Z_MIN, z * f)))
  const caixa = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = caixa.current
    if (!el) return
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return
      e.preventDefault()
      // Passo proporcional ao giro e bem menor (trackpad manda muitos eventos pequenos)
      zoomPor(Math.exp(-Math.max(-50, Math.min(50, e.deltaY)) * 0.002))
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest('input, textarea, select')) return
      if (e.key === '+' || e.key === '=') zoomPor(1.15)
      else if (e.key === '-') zoomPor(1 / 1.15)
      else if (e.key === '0') ajustar()
    }
    addEventListener('keydown', onKey)
    return () => (el.removeEventListener('wheel', onWheel), removeEventListener('keydown', onKey))
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  const arrasto = useRef<{ x: number; y: number; sl: number; st: number } | null>(null)
  const iniciarArrasto = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as Element).closest('[data-no]')) return
    const el = caixa.current!
    arrasto.current = { x: e.clientX, y: e.clientY, sl: area.current?.scrollLeft ?? 0, st: el.scrollTop }
  }
  const moverArrasto = (e: React.PointerEvent<HTMLDivElement>) => {
    const a = arrasto.current
    if (!a) return
    if (area.current) area.current.scrollLeft = a.sl - (e.clientX - a.x)
    caixa.current!.scrollTop = a.st - (e.clientY - a.y)
  }
  const termoBusca = normalizarBusca(busca)
  const correspondeBusca = (n: No) => !termoBusca || normalizarBusca(textoBuscaNo(n)).includes(termoBusca)
  const apagado = (n: No) => (ator !== 'todos' && n.raia !== ator) || !correspondeBusca(n)
  useEffect(() => {
    if (!termoBusca) return
    const primeiraCorrespondencia = nos.find(correspondeBusca)
    if (!primeiraCorrespondencia) {
      setSel(null)
      return
    }
    setSel(primeiraCorrespondencia)
    const frame = requestAnimationFrame(() => {
      const x = cx(primeiraCorrespondencia) * zoom
      const y = cy(primeiraCorrespondencia) * zoom
      if (area.current) area.current.scrollTo({ left: Math.max(0, x - area.current.clientWidth / 2), behavior: 'smooth' })
      if (caixa.current) caixa.current.scrollTo({ top: Math.max(0, y - caixa.current.clientHeight / 2), behavior: 'smooth' })
    })
    return () => cancelAnimationFrame(frame)
    // Reposiciona somente quando a busca muda; zoom e referências do diagrama são lidos para centralizar o primeiro resultado.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [termoBusca])
  const faixas = fases.map((f) => {
    const cs = nos.filter((n) => n.fase === f.id).map((n) => n.col)
    return { ...f, de: Math.min(...cs), ate: Math.max(...cs) }
  }).filter((f) => Number.isFinite(f.de))
  const porId = Object.fromEntries(nos.map((n) => [n.id, n]))
  const controles = <div className={cn('flex flex-wrap items-center justify-end gap-2', (!toolbarTarget || cheia) && 'mb-3')}>
    {cheia && <h1 className="mr-auto text-lg font-semibold">Mapa de processos</h1>}
    <Select value={ator} onValueChange={(v) => setAtor(v as string)}>
      <SelectTrigger className="w-56"><SelectValue>{(v: string) => (v === 'todos' ? 'Todos os atores' : raias.find((r) => r.id === v)?.nome)}</SelectValue></SelectTrigger>
      <SelectContent>
        <SelectItem value="todos">Todos os atores</SelectItem>
        {raias.map((r) => <SelectItem key={r.id} value={r.id}>{poolDe(r.id).nome} · {r.nome}</SelectItem>)}
      </SelectContent>
    </Select>
    <div className="flex items-center rounded-md border bg-card">
      <Button size="icon-sm" variant="ghost" aria-label="Diminuir zoom" tooltip="Diminuir zoom" onClick={() => zoomPor(1 / 1.15)}><Minus /></Button>
      <span className="w-12 text-center text-xs tabular-nums">{Math.round(zoom * 100)}%</span>
      <Button size="icon-sm" variant="ghost" aria-label="Aumentar zoom" tooltip="Aumentar zoom" onClick={() => zoomPor(1.15)}><Plus /></Button>
    </div>
    <Button variant="outline" size="sm" onClick={ajustar}><Maximize2 /> Ajustar</Button>
    <Button variant={cheia ? 'default' : 'outline'} size="sm" onClick={alternarCheia}>{cheia ? <><Minimize /> Sair da tela cheia</> : <><Maximize /> Tela cheia</>}</Button>
    {onBuscaChange && <div className="relative w-52 shrink-0 sm:w-60"><Search className="pointer-events-none absolute top-2.5 left-2.5 size-3.5 text-muted-foreground" /><Input aria-label="Buscar fase, etapa ou regra no fluxograma" placeholder="Buscar nas caixinhas…" value={busca} onChange={(event) => onBuscaChange(event.target.value)} className="h-9 pl-8 text-xs" /></div>}
  </div>

  return (
    <>
      <div ref={tela} className={cn(cheia && 'fixed inset-0 z-50 flex flex-col gap-3 bg-background p-3', preencher && !cheia && 'flex h-full min-h-0 flex-col')}>
        {toolbarTarget && !cheia ? createPortal(controles, toolbarTarget) : controles}

      <div className={cn('relative flex min-h-0 overflow-hidden rounded-lg border bg-card', (cheia || preencher) ? 'flex-1' : 'h-[70vh]')}>
      <div
        ref={caixa}
        onPointerDown={iniciarArrasto}
        onPointerMove={moverArrasto}
        onPointerUp={() => (arrasto.current = null)}
        onPointerLeave={() => (arrasto.current = null)}
        className="flex min-h-0 min-w-0 flex-1 cursor-grab overflow-y-auto overscroll-contain active:cursor-grabbing"
      >
        {/* Coluna fixa: pools e raias */}
        <svg width={ESQ * zoom} height={ALT * zoom} viewBox={`0 0 ${ESQ} ${ALT}`} className="shrink-0 border-r">
          <rect x={0} y={0} width={ESQ} height={TOPO} className="fill-muted/60" />
          <text x={10} y={TOPO / 2 + 4} className="fill-muted-foreground text-[11px] font-semibold uppercase">Atores</text>
          {pools.map((p) => {
            const rs = raias.filter((r) => r.pool === p.id)
            const y = TOPO + raiaIdx(rs[0].id) * RAIA
            const h = rs.length * RAIA
            return (
              <g key={p.id}>
                <rect x={0} y={y} width={POOL_W} height={h} fill={p.cor} opacity={0.9} />
                <text transform={`translate(${POOL_W / 2 + 4},${y + h / 2}) rotate(-90)`} textAnchor="middle" className="fill-white text-[11px] font-semibold">{p.nome}</text>
              </g>
            )
          })}
          {raias.map((r, i) => (
            <g key={r.id} className="cursor-pointer" onClick={() => setAtor(ator === r.id ? 'todos' : r.id)}>
              <rect x={POOL_W} y={TOPO + i * RAIA} width={RAIA_W} height={RAIA} fill={poolDe(r.id).cor} opacity={ator === r.id ? 0.22 : 0.08} />
              <line x1={0} x2={ESQ} y1={TOPO + (i + 1) * RAIA} y2={TOPO + (i + 1) * RAIA} className="stroke-border" />
              {linhas(r.nome, 16).map((l, k, arr) => (
                <text key={k} x={POOL_W + 10} y={TOPO + i * RAIA + RAIA / 2 + 4 + (k - (arr.length - 1) / 2) * 14} className="fill-foreground text-[12px] font-medium">{l}</text>
              ))}
            </g>
          ))}
        </svg>

        {/* Diagrama (rola na horizontal) */}
        <div ref={area} style={{ height: ALT * zoom }} className="min-w-0 flex-1 overflow-x-auto">
          <svg width={LARG * zoom} height={ALT * zoom} viewBox={`0 0 ${LARG} ${ALT}`} className="block shrink-0 select-none">
            <defs>
              <pattern id="processo-fora-hachura" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <rect width="8" height="8" fill="var(--card)" />
                <path d="M0 0 V8" stroke="var(--muted-foreground)" strokeWidth="2" opacity="0.28" />
              </pattern>
              <marker id="seta" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" className="fill-foreground/70" /></marker>
              <marker id="seta-aberta" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" className="fill-card stroke-foreground/60" /></marker>
              <marker id="bolinha" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6"><circle cx="5" cy="5" r="4" className="fill-card stroke-foreground/60" /></marker>
            </defs>
            {/* Raias e fases */}
            {raias.map((r, i) => (
              <g key={r.id}>
                <rect x={0} y={TOPO + i * RAIA} width={LARG} height={RAIA} fill={poolDe(r.id).cor} opacity={ator === r.id ? 0.1 : i % 2 ? 0.03 : 0.015} />
                <line x1={0} x2={LARG} y1={TOPO + (i + 1) * RAIA} y2={TOPO + (i + 1) * RAIA} className="stroke-border" />
              </g>
            ))}
            {faixas.map((f, i) => {
              const x = f.de * COL + 10
              // A faixa termina onde a próxima começa, sem sobrepor seu título.
              const w = ((faixas[i + 1]?.de ?? f.ate + 1) - f.de) * COL
              return (
                <g key={f.id}>
                  <rect x={x + 2} y={4} width={w - 4} height={TOPO - 8} rx={6} className={i % 2 ? 'fill-muted' : 'fill-muted/60'} />
                  <text x={x + w / 2} y={TOPO / 2 + 4} textAnchor="middle" className="fill-foreground text-[12px] font-semibold">{i + 1}. {f.nome}</text>
                  {i > 0 && <line x1={x} x2={x} y1={TOPO} y2={ALT} className="stroke-border" strokeDasharray="4 4" />}
                </g>
              )
            })}

            {/* Fluxos: sequência (mesmo pool, linha cheia) e mensagem (entre pools, tracejada) */}
            {arestas.map((e, i) => {
              const a = porId[e.de]
              const b = porId[e.para]
              const msg = poolDe(a.raia).id !== poolDe(b.raia).id
              const { d, lx, ly, linhaY } = caminho(a, b)
              const fraco = apagado(a) && apagado(b)
              const rotulo = e.rotulo ? linhas(e.rotulo, 24) : []
              const rotuloW = Math.max(36, ...rotulo.map((linha) => linha.length * 6 + 12))
              const rotuloH = rotulo.length * 12 + 4
              const tagDecisao = a.tipo === 'decisao'
              const rotuloTopo = tagDecisao ? linhaY - rotuloH - 7 : ly - rotuloH + 2
              return (
                <g key={i} opacity={fraco ? 0.15 : 1}>
                  <path d={d} fill="none" className={tagDecisao ? 'stroke-foreground' : msg ? 'stroke-foreground/50' : 'stroke-foreground/70'} strokeWidth={1.4} strokeDasharray={msg ? '6 4' : undefined} markerEnd={`url(#${msg ? 'seta-aberta' : 'seta'})`} markerStart={msg ? 'url(#bolinha)' : undefined} />
                  {rotulo.length > 0 && <g aria-label={e.rotulo}>
                    <rect x={lx - rotuloW / 2} y={rotuloTopo} width={rotuloW} height={rotuloH} rx={4} className={tagDecisao ? 'fill-foreground' : 'fill-background stroke-border'} strokeWidth={tagDecisao ? undefined : 0.7} />
                    {rotulo.map((linha, j) => <text key={j} x={lx} y={tagDecisao ? rotuloTopo + 12 + j * 12 : ly - (rotulo.length - 1 - j) * 12} textAnchor="middle" className={tagDecisao ? 'fill-background text-[10px] font-medium' : 'fill-muted-foreground text-[10px] italic'}>{linha}</text>)}
                  </g>}
                </g>
              )
            })}

            {/* Etapas */}
            {nos.map((n) => {
              const x = cx(n)
              const y = cy(n)
              const cor = poolDe(n.raia).cor
              const ativo = sel?.id === n.id
              const communicationColor = n.tipo === 'email' ? 'var(--process-email)' : n.tipo === 'notificacao' ? 'var(--process-notification)' : cor
              const conflitosMacro = macroConflicts[n.id] ?? []
              const markers = markersByProcess.get(n.id) ?? []
              const markerBox = n.tipo === 'tarefa' || n.tipo === 'email' || n.tipo === 'notificacao'
              const communication = n.tipo === 'email' || n.tipo === 'notificacao'
              const ls = linhas(n.rotulo, communication ? 17 : 22)
              return (
                <g key={n.id} data-no className="cursor-pointer" opacity={apagado(n) ? 0.2 : 1} onClick={() => setSel(n)}>
                  {n.fora && <title>Fora do sistema: {n.rotulo}</title>}
                  {(n.tipo === 'tarefa' || n.tipo === 'email') && (
                    <>
                      <rect x={x - TAREFA.w / 2} y={y - TAREFA.h / 2} width={TAREFA.w} height={TAREFA.h} rx={n.tipo === 'email' ? 2 : 10} fill={n.fora ? 'url(#processo-fora-hachura)' : undefined} className={n.fora ? undefined : n.tipo === 'email' ? 'fill-[var(--process-email-bg)]' : 'fill-card'} stroke={communicationColor} strokeWidth={ativo ? 3 : n.tipo === 'tarefa' ? 1.5 : 1} />
                      {n.tipo === 'email' && <g transform={`translate(${x - TAREFA.w / 2 + 16} ${y - 5})`}>
                        <title>Etapa de envio de e-mail</title>
                        <rect x={0} y={0} width={14} height={10} rx={2} fill="none" stroke={communicationColor} strokeWidth={1.4} />
                        <path d="M1,1.5 L7,6 L13,1.5" fill="none" stroke={communicationColor} strokeWidth={1.2} />
                      </g>}
                      {ls.map((l, k) => <text key={k} x={x - TAREFA.w / 2 + (communication ? 40 : 14)} y={y + 4 + (k - (ls.length - 1) / 2) * 14} textAnchor="start" className="fill-foreground text-[12px] font-medium">{l}</text>)}
                      {n.tela && <g aria-label="Tela vinculada no protótipo">
                        <title>Tela vinculada no protótipo</title>
                        <Monitor x={x + TAREFA.w / 2 - 20} y={y - TAREFA.h / 2 + 5} width={13} height={13} stroke={communicationColor} strokeWidth={1.8} />
                      </g>}
                    </>
                  )}
                  {n.tipo === 'notificacao' && (
                    <>
                      <rect x={x - TAREFA.w / 2} y={y - TAREFA.h / 2} width={TAREFA.w} height={TAREFA.h} fill="transparent" />
                      <g aria-label={n.notificacao?.canal === 'sino' ? 'Notificação no sino' : 'Aviso dentro da tela'}>
                        <title>{n.notificacao?.canal === 'sino' ? 'Notificação no sino' : 'Aviso dentro da tela'}</title>
                        <rect x={x - TAREFA.w / 2 + 4} y={y - 20} width={40} height={40} rx={6} fill="none" stroke={communicationColor} strokeWidth={ativo ? 2.5 : 1.5} />
                        <Bell x={x - TAREFA.w / 2 + 13} y={y - 11} width={22} height={22} stroke={communicationColor} strokeWidth={1.8} />
                      </g>
                      {ls.map((l, k) => <text key={k} x={x - 38} y={y + 4 + (k - (ls.length - 1) / 2) * 14} textAnchor="start" className="fill-foreground text-[12px] font-medium">{l}</text>)}
                      {n.tela && <g aria-label="Tela vinculada no protótipo">
                        <title>Tela vinculada no protótipo</title>
                        <Monitor x={x + TAREFA.w / 2 - 20} y={y - TAREFA.h / 2 + 5} width={13} height={13} stroke={communicationColor} strokeWidth={1.8} />
                      </g>}
                    </>
                  )}
                  {(n.tipo === 'decisao' || n.tipo === 'paralelo') && (
                    <>
                      <rect x={x - 15} y={y - 15} width={30} height={30} transform={`rotate(45 ${x} ${y})`} fill={n.fora ? 'url(#processo-fora-hachura)' : undefined} className={n.fora ? undefined : 'fill-card'} stroke={cor} strokeWidth={ativo ? 3 : 1.5} />
                      <text x={x} y={y + 5} textAnchor="middle" className="fill-foreground text-[15px] font-bold">{n.tipo === 'paralelo' ? '+' : '×'}</text>
                    </>
                  )}
                  {(n.tipo === 'inicio' || n.tipo === 'fim' || n.tipo === 'tempo') && (
                    <>
                      <circle cx={x} cy={y} r={16} fill={n.fora ? 'url(#processo-fora-hachura)' : undefined} className={n.fora ? undefined : 'fill-card'} stroke={cor} strokeWidth={n.tipo === 'fim' ? 4 : ativo ? 3 : 1.5} />
                      {n.tipo === 'tempo' && (
                        <>
                          <circle cx={x} cy={y} r={12} fill="none" stroke={cor} strokeWidth={1} />
                          <path d={`M${x},${y - 7} V${y} H${x + 5}`} fill="none" stroke={cor} strokeWidth={1.4} />
                        </>
                      )}
                    </>
                  )}
                  {n.tipo !== 'tarefa' && n.tipo !== 'email' && n.tipo !== 'notificacao' && n.rotulo && linhas(n.rotulo, 16).map((l, k) => (
                    <text key={k} x={x} y={y + 32 + k * 12} textAnchor="middle" className="fill-foreground text-[10px]">{l}</text>
                  ))}
                  {markers.length > 0 && <g aria-label={`Marcadores: ${markers.map((marker) => marker.name).join(', ')}`} transform={`translate(${n.tipo === 'notificacao' ? x + 12 : markerBox ? x - TAREFA.w / 2 + 18 : x - 7} ${markerBox ? y - TAREFA.h / 2 + 12 : y - 6})`}>
                    <title>{markers.map((marker) => marker.name).join(', ')}</title>
                    {markers.slice(0, markerBox ? 5 : 3).map((marker, index) => {
                      const Icon = marker.icon ? markerIcons[marker.icon]?.Icon : undefined
                      const cx = index * (markerBox ? 10 : 7)
                      return Icon ? <Icon key={marker.id} x={cx - 4} y={-4} width={8} height={8} color={marker.color} strokeWidth={2.5}><title>{marker.name}</title></Icon> : <circle key={marker.id} cx={cx} cy={0} r={3} fill={marker.color}><title>{marker.name}</title></circle>
                    })}
                    {markerBox && markers.length > 5 && <text x={52} y={3} textAnchor="start" className="fill-foreground text-[8px]">+{markers.length - 5}</text>}
                  </g>}
                  {conflitosMacro.length > 0 && <g transform={`translate(${x + (n.tipo === 'tarefa' || n.tipo === 'email' || n.tipo === 'notificacao' ? TAREFA.w / 2 - 24 : 18)} ${y - (n.tipo === 'tarefa' || n.tipo === 'email' || n.tipo === 'notificacao' ? TAREFA.h / 2 - 22 : 18)}`}>
                    <title>{`Conflito com o mapa macro: ${conflitosMacro.map((conflict) => conflict.title).join('; ')}`}</title>
                    <circle r={9} fill="#fef2f2" stroke="#dc2626" strokeWidth={1.5} />
                    <path d="M0,-5.5 L5.5,4.5 H-5.5 Z" fill="#dc2626" />
                    <text x={0} y={3} textAnchor="middle" fill="white" fontSize={7} fontWeight="bold">!</text>
                  </g>}
                </g>
              )
            })}
          </svg>
        </div>
      </div>

        {/* Detalhes da etapa */}
        {sel && (
          <aside aria-label="Detalhes da etapa" className="z-10 h-full min-h-0 w-80 max-w-[40vw] shrink-0 overflow-y-auto overscroll-contain border-l bg-background p-4 shadow-lg max-sm:w-64 max-sm:max-w-[55vw]">
            <div className="mb-2 flex items-start gap-2">
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold">{sel.rotulo || tipoNome[sel.tipo]}</h3>
              </div>
              <Button size="icon-sm" variant="ghost" aria-label="Fechar" tooltip="Fechar" onClick={() => setSel(null)}><X /></Button>
            </div>
            <DetalheEtapa no={sel} macroConflicts={macroConflicts[sel.id]} verTemplate={setTemplateEmailId} />
            {cenariosDaEtapa(sel) && <Button className="mt-2 w-full" onClick={() => { const c = cenariosDaEtapa(sel)!; abrirTela(c.scenarios, c.title, c.profile, sel.id) }}><ExternalLink /> Abrir tela no protótipo</Button>}
          </aside>
        )}
      </div>
      <EmailTemplateDialog templateId={templateEmailId} onClose={() => setTemplateEmailId(null)} />

      {/* Legenda */}
      <div className={cn('flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted-foreground', !cheia && 'mt-4')}>
        <Legenda><svg width="34" height="20"><rect x="1" y="1" width="32" height="18" rx="5" className="fill-card stroke-foreground/60" /></svg> Tarefa no sistema</Legenda>
        <Legenda><svg width="34" height="20"><defs><pattern id="legenda-fora-hachura" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="var(--card)" /><path d="M0 0 V8" stroke="var(--muted-foreground)" strokeWidth="2" opacity="0.28" /></pattern></defs><rect x="1" y="1" width="32" height="18" rx="5" fill="url(#legenda-fora-hachura)" className="stroke-foreground/60" /></svg> Tarefa fora do sistema</Legenda>
        <Legenda><svg width="20" height="20"><circle cx="10" cy="10" r="8" className="fill-card stroke-foreground/60" /></svg> Início</Legenda>
        <Legenda><svg width="20" height="20"><circle cx="10" cy="10" r="7" className="fill-card stroke-foreground/70" strokeWidth={3} /></svg> Fim</Legenda>
        <Legenda><svg width="20" height="20"><circle cx="10" cy="10" r="8" className="fill-card stroke-foreground/60" /><path d="M10,5 V10 H14" fill="none" className="stroke-foreground/60" /></svg> Prazo / alerta</Legenda>
        <Legenda><svg width="22" height="22"><rect x="5" y="5" width="12" height="12" transform="rotate(45 11 11)" className="fill-card stroke-foreground/60" /></svg> Decisão (×) · Paralelo (+)</Legenda>
        <Legenda><svg width="40" height="10"><path d="M2,5 H36" className="stroke-foreground/70" strokeWidth={1.4} markerEnd="url(#seta)" /></svg> Sequência</Legenda>
        <Legenda><svg width="40" height="10"><path d="M2,5 H36" className="stroke-foreground/50" strokeWidth={1.4} strokeDasharray="5 3" /></svg> Ligação entre organizações</Legenda>
        <Legenda><svg width="10" height="10"><circle cx="5" cy="5" r="3.5" className="fill-foreground/60" /></svg> Tem tela no protótipo</Legenda>
        <Legenda><svg width="18" height="14"><rect x="1" y="2" width="15" height="10" rx="2" className="fill-card stroke-foreground/70" /><path d="M2,3 L8.5,8 L15,3" fill="none" className="stroke-foreground/70" /></svg> Etapa com e-mail previsto</Legenda>
        <Legenda><Bell className="size-4" /> Notificação no sino ou aviso na tela (detalhes na etapa)</Legenda>
      </div>
      </div>
    </>
  )
}

function Legenda({ children }: { children: React.ReactNode }) {
  return <span className={cn('inline-flex items-center gap-2')}>{children}</span>
}
