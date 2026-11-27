import { useState } from 'react'
import { Camera, Check } from '@/components/icons'
import { domToCanvas } from 'modern-screenshot'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

// Captura a área visível do iframe do protótipo (mesma origem) e copia como PNG para a área de transferência.
async function capturar(iframe: HTMLIFrameElement): Promise<Blob> {
  const win = iframe.contentWindow
  const doc = iframe.contentDocument
  if (!win || !doc) throw new Error('Protótipo indisponível')
  const largura = win.innerWidth, altura = win.innerHeight
  const escala = window.devicePixelRatio || 1
  const inteiro = await domToCanvas(doc.documentElement, { scale: escala, backgroundColor: '#FFFFFF' })
  const recorte = document.createElement('canvas')
  recorte.width = largura * escala
  recorte.height = altura * escala
  recorte.getContext('2d')!.drawImage(inteiro, win.scrollX * escala, win.scrollY * escala, recorte.width, recorte.height, 0, 0, recorte.width, recorte.height)
  return new Promise((resolve, reject) => recorte.toBlob((b) => (b ? resolve(b) : reject(new Error('Falha ao gerar imagem'))), 'image/png'))
}

export function PrintButton({ getFrame = () => document.querySelector<HTMLIFrameElement>('[data-slot="dialog-content"] iframe'), className, iconOnly }: { getFrame?: () => HTMLIFrameElement | null; className?: string; iconOnly?: boolean }) {
  const [estado, setEstado] = useState<'idle' | 'busy' | 'ok' | 'baixado' | 'erro'>('idle')
  const copiar = async () => {
    const iframe = getFrame()
    if (!iframe) return
    setEstado('busy')
    const imagem = capturar(iframe)
    try {
      // A promessa vai direto no ClipboardItem para manter o gesto do usuário (Safari).
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': imagem })])
      setEstado('ok')
    } catch {
      // Sem permissão de área de transferência: baixa o PNG para não perder o print.
      try {
        const url = URL.createObjectURL(await imagem)
        Object.assign(document.createElement('a'), { href: url, download: `print-prototipo-${Date.now()}.png` }).click()
        setTimeout(() => URL.revokeObjectURL(url), 1000)
        setEstado('baixado')
      } catch {
        setEstado('erro')
      }
    }
    setTimeout(() => setEstado('idle'), 1600)
  }
  return (
    <Button type="button" size={iconOnly ? 'icon-sm' : 'sm'} variant="outline" className={cn(!iconOnly && "h-7 gap-1.5 px-2 text-xs", className)} disabled={estado === 'busy'} title={iconOnly ? 'Print da tela' : 'Copia um print da tela atual para a área de transferência'} aria-label="Print da tela" tooltip="Print da tela" onClick={copiar}>
      {estado === 'ok' || estado === 'baixado' ? <Check /> : <Camera />}
      {!iconOnly && (estado === 'busy' ? 'Capturando…' : estado === 'ok' ? 'Copiado' : estado === 'baixado' ? 'Baixado' : estado === 'erro' ? 'Falhou' : 'Print')}
    </Button>
  )
}
