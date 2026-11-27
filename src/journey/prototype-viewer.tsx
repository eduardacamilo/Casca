import { useEffect, useRef, useState } from 'react'

// Página de "Abrir protótipo" (?largura=390&altura=844&mobile=1#/rota), trazida da Casca do Optimiz.ai: mostra o
// protótipo num iframe da largura escolhida na casca, porque os breakpoints dependem da largura real da tela.
// Sem a interface da casca, fundo escuro. Telas maiores que a janela são reduzidas para caber, como na casca.
// Serve também de link para compartilhar uma tela numa resolução específica.
export function PrototypeViewer() {
  const query = new URLSearchParams(location.search)
  const largura = Number(query.get('largura'))
  const alturaPedida = Number(query.get('altura')) || 0
  const mobile = query.has('mobile')
  const perfil = query.get('perfil')
  const frame = useRef<HTMLIFrameElement>(null)
  const [src] = useState(() => `./?frame=1${mobile ? '&mobile=1' : ''}${perfil ? `&perfil=${encodeURIComponent(perfil)}` : ''}${location.hash || '#/'}`)
  const [janela, setJanela] = useState({ w: innerWidth, h: innerHeight })
  useEffect(() => {
    const medir = () => setJanela({ w: innerWidth, h: innerHeight })
    addEventListener('resize', medir)
    return () => removeEventListener('resize', medir)
  }, [])
  // Mantém no endereço a tela atual: recarregar ou copiar o link abre onde a pessoa está.
  useEffect(() => {
    const id = setInterval(() => {
      const hash = frame.current?.contentWindow?.location.hash
      if (hash && hash !== location.hash) history.replaceState(null, '', `${location.pathname}${location.search}${hash}`)
    }, 500)
    return () => clearInterval(id)
  }, [])
  const margem = alturaPedida ? 32 : 0
  const escala = Math.min(1, (janela.w - margem) / largura, alturaPedida ? (janela.h - margem) / alturaPedida : 1)
  const altura = alturaPedida || janela.h / escala
  return (
    <main className="flex h-svh items-center justify-center overflow-hidden bg-[#0a0a0a]">
      <div style={{ width: largura * escala, height: altura * escala, flexShrink: 0 }} className={alturaPedida ? 'overflow-hidden rounded-[1.5rem] shadow-[0_20px_40px_-12px_rgb(0_0_0/0.6)]' : undefined}>
        <iframe ref={frame} src={src} title={`Protótipo em ${largura}px`} className="origin-top-left border-0 bg-white" style={{ width: largura, height: altura, transform: escala < 1 ? `scale(${escala})` : undefined }} />
      </div>
    </main>
  )
}
