import { createContext, useContext, useEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react'
import { MessageSquarePlus } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { AnnotationPanel } from './panel'
import { canEdit, usePins } from './store'
import type { Pin, ToFrame, ToShell } from './types'

const PreviewContext = createContext<ReturnType<typeof usePreviewAnnotations> | null>(null)

function usePreviewAnnotations(profile: string) {
  const frame = useRef<HTMLIFrameElement>(null)
  const [pins, addPin, removePin, movePin] = usePins()
  const [screen, setScreen] = useState('')
  const [path, setPath] = useState('')
  const [adding, setAdding] = useState(false)
  const [panel, setPanel] = useState(false)
  const [active, setActive] = useState<string | null>(null)
  const [orphans, setOrphans] = useState<string[]>([])
  const [draft, setDraft] = useState<Pick<Pin, 'selector' | 'x' | 'y' | 'px' | 'py'> | null>(null)
  const screenPins = pins.filter((pin) => pin.screen === screen).sort((a, b) => a.createdAt.localeCompare(b.createdAt)).map((pin, index) => ({ ...pin, n: index + 1 }))
  const framePins = screenPins.filter((pin) => !pin.scope || pin.scope === 'elemento')

  useEffect(() => {
    const receive = (event: MessageEvent<ToShell>) => {
      if (event.origin !== location.origin || event.source !== frame.current?.contentWindow || event.data?.src !== 'protoshell-frame') return
      const message = event.data
      if (message.type === 'route') {
        setScreen(message.screen)
        setPath(message.path)
        setDraft(null)
        setActive(null)
        setAdding(false)
        setOrphans([])
      } else if (message.type === 'pick') {
        setDraft({ selector: message.selector, x: message.x, y: message.y, px: message.px, py: message.py })
        setAdding(false)
        setPanel(true)
      } else if (message.type === 'pin-move') {
        const source = event.source as Window | null
        void movePin(message.id, message.screen, message.anchor).then((pin) => {
          setActive(pin.id)
          source?.postMessage({ src: 'protoshell-shell', type: 'pin-move-result', id: message.id }, location.origin)
        }).catch((error: unknown) => {
          source?.postMessage({ src: 'protoshell-shell', type: 'pin-move-result', id: message.id, error: error instanceof Error ? error.message : 'Não foi possível salvar a posição. Tente novamente.' }, location.origin)
        })
      } else if (message.type === 'select') {
        setActive(message.id)
        setPanel(true)
      } else if (message.type === 'dismiss-pin') {
        setActive(null)
      } else if (message.type === 'orphans') setOrphans(message.ids)
      else if (message.type === 'cancel') setAdding(false)
    }
    addEventListener('message', receive)
    return () => removeEventListener('message', receive)
  }, [])

  const send = () => {
    const draftPin = draft && { ...draft, id: 'draft', screen, kind: 'requisito' as const, text: '', createdAt: '', n: 0 }
    const message: ToFrame = { src: 'protoshell-shell', profile, mode: adding ? 'add' : 'view', pins: draftPin ? [...framePins, draftPin] : framePins, active }
    frame.current?.contentWindow?.postMessage(message, location.origin)
  }
  useEffect(send)

  return { frame, send, path, adding, panel, setPanel, toggle: () => { setAdding(!adding); setDraft(null) }, panelContent: panel && <AnnotationPanel screen={screen} pins={screenPins} orphans={orphans} drafting={!!draft} active={active} onSelect={setActive} onCreate={(kind, text, author, scope = 'elemento', context) => {
    const anchor = scope === 'elemento' ? draft : null
    const pin: Pin = { id: crypto.randomUUID(), screen, selector: anchor?.selector ?? (scope === 'modal' ? `modal:${context ?? ''}` : 'tela'), x: anchor?.x ?? 0, y: anchor?.y ?? 0, ...(anchor?.px !== undefined ? { px: anchor.px } : {}), ...(anchor?.py !== undefined ? { py: anchor.py } : {}), scope, ...(context ? { context } : {}), kind, text, author, createdAt: new Date().toISOString() }
    addPin(pin)
    setDraft(null)
    setActive(pin.id)
  }} onDelete={removePin} onCancelDraft={() => setDraft(null)} onClose={() => { setPanel(false); setDraft(null); setAdding(false) }} /> }
}

function usePreview() {
  const context = useContext(PreviewContext)
  if (!context) throw new Error('Prévia sem provedor de anotações')
  return context
}

export function PreviewAnnotations({ profile, children }: { profile: string; children: ReactNode }) {
  const annotations = usePreviewAnnotations(profile)
  return <PreviewContext.Provider value={annotations}>{children}</PreviewContext.Provider>
}

export function PreviewAnnotateButton({ iconOnly }: { iconOnly?: boolean }) {
  const { adding, toggle } = usePreview()
  return canEdit && <Button type="button" size={iconOnly ? 'icon-sm' : 'sm'} variant="outline" aria-pressed={adding} aria-label={adding ? 'Parar de anotar' : 'Anotar'} tooltip={adding ? 'Parar de anotar' : 'Anotar'} title={adding ? 'Parar de anotar' : 'Anotar'} onClick={toggle}><MessageSquarePlus />{!iconOnly && (adding ? 'Parar de anotar' : 'Anotar')}</Button>
}

export function usePreviewPath() {
  return usePreview().path
}

export function AnnotatedPreviewFrame(props: ComponentProps<'iframe'>) {
  const { frame, send } = usePreview()
  return <iframe {...props} ref={frame} onLoad={send} />
}

export function PreviewAnnotationPanel() {
  return usePreview().panelContent
}
