import { useRef, useState } from 'react'
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import IconBaixar from '~icons/material-symbols/download-rounded'
import { IconeEduca } from '../icones/icone-educa'
import iconePasta from '../ilustracoes/img/documentos/pasta.svg'
import { FabFechar } from './acoes'

// Componentes da área Documentos (Figma ↳ Estudante › Documentos, nó 96862:7262; componente Card_File_Folder 96862:3158):
//   CartaoPasta   = Type=Vertical Folder: pasta amarela 52×42 (Icon_Folder) e o título 16/24 Bold centralizado, 98px de
//                   largura, 12px entre os dois, sem fundo.
//   CartaoArquivo = Type=File Container: 56px de altura, branco, borda #E1E7F8, raio 16, padding 8, gap 12; ícone do tipo
//                   (PDF) em caixa #EDEFF1 raio 8 padding 8; título 16/24 Bold e "data • tamanho" 12/16 #8B8B97.

export function CartaoPasta({ titulo, onClick }: { titulo: string; onClick?: () => void }) {
  return <button type="button" onClick={onClick} className="flex w-[98px] shrink-0 flex-col items-center gap-3 rounded-lg text-center active:opacity-70">
    <img src={iconePasta} alt="" className="h-[41.9px] w-[52px]" />
    <span className="w-full text-base leading-6 font-bold tracking-[0.5px] text-[#15161F]">{titulo}</span>
  </button>
}

export function CartaoArquivo({ titulo, data, tamanho, onClick }: { titulo: string; data: string; tamanho: string; onClick?: () => void }) {
  return <button type="button" onClick={onClick} className="flex h-14 w-full items-center gap-3 rounded-2xl border border-[#E1E7F8] bg-white p-2 text-left active:bg-[#F8FAFC]">
    <span className="flex shrink-0 items-center justify-center rounded-lg bg-[#EDEFF1] p-2"><IconeEduca nome="arquivos-pdf-alt" tamanho={28.8} /></span>
    <span className="flex min-w-0 flex-1 flex-col justify-center">
      <span className="truncate text-base leading-6 font-bold tracking-[0.5px] text-[#15161F]">{titulo}</span>
      <span className="flex gap-0.5 text-xs leading-4 tracking-[0.4px] text-[#8B8B97]"><span>{data}</span><span>•</span><span>{tamanho}</span></span>
    </span>
  </button>
}

export type ArquivoVisualizado = { titulo: string; imagem: string; nomeDownload: string }
/** ModalView_Image_File_Types (96862:3022): sobreposição de tela cheia (preto 50%, sem animação, como o Overlay do
 *  protótipo). Fechar (Small FAB_Button_Close) no canto superior direito; linha do título (16/24 branco) com o botão
 *  de baixar (Button_Icon Filled Big Light: círculo branco 40, ícone download 24 na cor principal) a 64px do topo;
 *  imagem 360×544 (cover) a 130px do topo. Baixar simula o download salvando a imagem do documento. */
export function VisualizadorArquivo({ arquivo, onFechar }: { arquivo?: ArquivoVisualizado; onFechar: () => void }) {
  const [ultimo, setUltimo] = useState(arquivo)
  const caixa = useRef<HTMLDivElement>(null)
  if (arquivo && arquivo !== ultimo) setUltimo(arquivo)
  const baixar = () => {
    if (!ultimo) return
    const a = document.createElement('a')
    a.href = ultimo.imagem
    a.download = ultimo.nomeDownload
    document.body.appendChild(a)
    a.click()
    a.remove()
  }
  return <DialogPrimitive.Root open={!!arquivo} onOpenChange={(v) => !v && onFechar()}>
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop data-slot="visualizador-arquivo-overlay" className="fixed inset-0 z-50 bg-[rgba(0,0,0,0.5)]" />
      {/* No celular da casca, as posições do Figma contam a partir de baixo da barra de status (--safe-top). */}
      <DialogPrimitive.Popup ref={caixa} tabIndex={-1} initialFocus={caixa} data-slot="visualizador-arquivo" className="fixed inset-x-0 top-[var(--safe-top,0px)] bottom-0 z-50 text-white outline-none">
        {ultimo && <>
          <FabFechar className="absolute top-0 right-0.5 z-10" onClick={onFechar} />
          {/* a linha começa a 64px do topo (e não com padding a partir do 0) para não cobrir o botão fechar */}
          <div className="absolute inset-x-0 top-16 flex items-center justify-end gap-2 px-4">
            <DialogPrimitive.Title className="min-w-0 flex-1 text-base leading-6 !font-normal tracking-[0.5px] !text-white">{ultimo.titulo}</DialogPrimitive.Title>
            <button type="button" onClick={baixar} aria-label={`Baixar ${ultimo.titulo}`} title="Baixar" className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-[var(--edu-p-600)] active:bg-[#EDEFF1]"><IconBaixar className="size-6" aria-hidden /></button>
          </div>
          <img src={ultimo.imagem} alt={ultimo.titulo} className="absolute inset-x-0 top-[130px] h-[544px] w-full object-cover" />
        </>}
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>
}

