import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, ListTree, X } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { Dialog, DialogClose, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { cenariosDaEtapa, DetalheEtapa, etapasComTela, MapaProcesso } from '@/pages/processo'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { nos } from '@/lib/processo'
import { EmailTemplateDialog } from './email-templates-panel'
import { macroAlignmentItems } from './macro-alignment'
import { PrintButton } from '@/journey/print-button'
import { PreviewAnnotations, PreviewAnnotateButton, AnnotatedPreviewFrame, PreviewAnnotationPanel } from '@/annotations/preview'
import { PreviewStateSelect } from '@/journey/preview-state-select'
import { MarkerIcon, useProcessMarkers } from './process-markers'
import type { ModeloEmailId } from '@/trace/email-templates-panel'

const previewWidth = 1440
const previewHeight = 960

function PrototypePreview({ path, profile }: { path: string; profile: string }) {
  const viewport = useRef<HTMLDivElement>(null)
  const [bounds, setBounds] = useState({ width: 0, height: 0 })

  useEffect(() => {
    const element = viewport.current
    if (!element) return
    const resize = () => setBounds({ width: element.clientWidth, height: element.clientHeight })
    const observer = new ResizeObserver(resize)
    observer.observe(element)
    resize()
    return () => observer.disconnect()
  }, [])

  const fit = bounds.width && bounds.height ? Math.min(bounds.width / previewWidth, bounds.height / previewHeight, 1) : 0.5
  const scale = fit
  const route = path.startsWith('/') ? path : `/${path}`
  const src = `./?frame=1&mapPreview=1&perfil=${encodeURIComponent(profile)}#${route}`

  return <div ref={viewport} className="min-h-0 flex-1 overflow-hidden bg-muted/40 p-3">
    <div className="relative mx-auto shadow-lg" style={{ width: previewWidth * scale, height: previewHeight * scale }}>
      <AnnotatedPreviewFrame title={`Prévia do protótipo ${path}`} src={src} className="absolute top-0 left-0 origin-top-left border-0 bg-background" style={{ width: previewWidth, height: previewHeight, transform: `scale(${scale})` }} />
    </div>
  </div>
}

export function TruthCorePanel({ profile, toolbarTarget }: { profile: string; toolbarTarget?: HTMLElement | null }) {
  const markersByProcess = useProcessMarkers()
  const [query, setQuery] = useState('')
  const [preview, setPreview] = useState<null | { title: string; scenarios: { label: string; path: string; profile?: string }[]; active: number; profile: string; processId?: string; selectedPath?: string }>(null)
  const [detalheAberto, setDetalheAberto] = useState(false)
  const [emailTemplateId, setEmailTemplateId] = useState<ModeloEmailId | null>(null)
  const etapaAtual = preview?.processId ? etapasComTela.findIndex((n) => n.id === preview.processId) : -1
  const irParaEtapa = (index: number) => {
    const no = etapasComTela[index]
    const c = no && cenariosDaEtapa(no)
    if (c) setPreview({ title: c.title, scenarios: c.scenarios, active: 0, profile: c.scenarios[0]?.profile ?? c.profile ?? profile, processId: no.id })
  }
  const macroConflictsFor = (processId: string) => macroAlignmentItems.filter((item) => item.status === 'Conflito' && item.processNodes?.includes(processId))
  const macroConflictsByNode = Object.fromEntries(nos.flatMap((item) => {
    const conflicts = macroConflictsFor(item.id)
    return conflicts.length ? [[item.id, conflicts] as const] : []
  }))

  return <>
    <div className="flex min-h-0 flex-1 flex-col p-3">
      <MapaProcesso preencher toolbarTarget={toolbarTarget} macroConflicts={macroConflictsByNode} busca={query} onBuscaChange={setQuery} abrirTela={(scenarios, title, screenProfile, processId) => setPreview({ title, scenarios, active: 0, profile: scenarios[0]?.profile ?? screenProfile ?? profile, processId })} />
    </div>
    <Dialog open={preview !== null} onOpenChange={(open) => { if (!open) { setPreview(null); setDetalheAberto(false) } }}>
      <DialogContent showCloseButton={false} size="fullscreen" className="dark flex flex-col gap-0 p-0">
        <PreviewAnnotations key={preview ? `${preview.profile}:${preview.selectedPath ?? preview.scenarios[preview.active]?.path}` : "closed"} profile={preview?.profile ?? profile}>
        <div className="flex shrink-0 flex-wrap items-center gap-2 border-b px-4 py-3 pr-12">
          <div className="flex min-w-0 flex-1 flex-col items-start gap-0.5">
            <div className="flex max-w-full items-center gap-2"><DialogTitle className="truncate text-sm font-semibold">Protótipo · {preview?.title}</DialogTitle>
              {!!preview?.processId && !!markersByProcess.get(preview.processId)?.length && <span className="flex shrink-0 items-center gap-1" aria-label={`Marcadores: ${markersByProcess.get(preview.processId)!.map((marker) => marker.name).join(', ')}`}>
                {markersByProcess.get(preview.processId)!.map((marker) => <span key={marker.id} title={marker.name} className="flex"><MarkerIcon marker={marker} /></span>)}
              </span>}</div>
          </div>
          {preview && <PreviewStateSelect path={preview.selectedPath ?? preview.scenarios[preview.active]?.path ?? ''} profile={preview.profile} onSelect={(path) => setPreview((current) => current ? { ...current, selectedPath: path } : current)} />}
          {preview && preview.scenarios.length > 1 && <div className="flex flex-wrap gap-1 rounded-lg bg-muted p-1" aria-label="Caminhos da decisão">
              <span className="self-center px-1.5 text-xs text-muted-foreground">Caminho:</span>
            {preview.scenarios.map((scenario, index) => <Button key={`${scenario.label}-${index}`} type="button" size="sm" variant={preview.active === index ? 'secondary' : 'ghost'} className="h-7 px-2 text-xs" aria-pressed={preview.active === index} onClick={() => setPreview((current) => current ? { ...current, active: index, profile: scenario.profile ?? current.profile, selectedPath: undefined } : null)}>{scenario.label}</Button>)}
          </div>}
          {etapaAtual >= 0 && <Button type="button" size="icon-sm" variant="outline" aria-label="Detalhes da etapa" tooltip="Detalhes da etapa" title="Detalhes da etapa" aria-pressed={detalheAberto} onClick={() => setDetalheAberto((v) => !v)}><ListTree /></Button>}
          <PrintButton iconOnly />
          <PreviewAnnotateButton iconOnly />
          <DialogClose render={<Button type="button" size="icon-sm" variant="ghost" aria-label="Fechar prévia" tooltip="Fechar prévia"><X /></Button>} />
        </div>
        {preview && (() => { const scenario = preview.scenarios[preview.active]; return scenario ? <div className="flex min-h-0 flex-1 overflow-hidden"><PrototypePreview key={preview.selectedPath ?? scenario.path} path={preview.selectedPath ?? scenario.path} profile={preview.profile} /><PreviewAnnotationPanel /></div> : null })()}
        {etapaAtual >= 0 && <div className="flex shrink-0 items-center justify-between border-t px-4 py-2">
          <Button type="button" size="icon-sm" variant="outline" aria-label="Etapa anterior" tooltip="Etapa anterior" title="Etapa anterior" disabled={etapaAtual === 0} onClick={() => irParaEtapa(etapaAtual - 1)}><ChevronLeft /></Button>
          <span className="text-xs tabular-nums text-muted-foreground">{etapaAtual + 1}/{etapasComTela.length}</span>
          <Button type="button" size="icon-sm" variant="outline" aria-label="Próxima etapa" tooltip="Próxima etapa" title="Próxima etapa" disabled={etapaAtual === etapasComTela.length - 1} onClick={() => irParaEtapa(etapaAtual + 1)}><ChevronRight /></Button>
        </div>}
      </PreviewAnnotations>
      </DialogContent>
    </Dialog>
    {(() => { const no = etapaAtual >= 0 ? etapasComTela[etapaAtual] : undefined; return <Sheet open={detalheAberto && !!no} onOpenChange={setDetalheAberto}>
      <SheetContent className="dark w-full gap-0 bg-background text-foreground sm:max-w-md">
        <SheetHeader className="border-b px-6 py-4"><SheetTitle className="text-titulo font-semibold">{no?.rotulo}</SheetTitle></SheetHeader>
        {no && <div className="min-h-0 flex-1 overflow-y-auto px-6 py-4"><DetalheEtapa no={no} macroConflicts={macroConflictsFor(no.id)} verTemplate={setEmailTemplateId} /></div>}
      </SheetContent>
    </Sheet> })()}
    <EmailTemplateDialog templateId={emailTemplateId} onClose={() => setEmailTemplateId(null)} />
  </>
}
