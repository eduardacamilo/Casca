import { useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from '@/components/icons'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { FabFechar } from '../design-system/componentes/acoes'

// Folha de detalhe de notícia/aviso com imagem no topo (Figma: "Modal sheet - detalhes noticia" e "Modal sheet - Aviso").
// Com `paginacao`, mostra "1/8" e as setas para passar entre os itens. A imagem é um degradê no lugar da foto.
export type Noticia = { id: string; titulo: string; quando: string; texto?: ReactNode }

const imagem = 'bg-gradient-to-br from-[var(--edu-p-900)] via-[var(--edu-p-600)] to-[#F86EAB]'

export function FolhaNoticia({ noticia, onFechar, paginacao }: { noticia: Noticia | null; onFechar: () => void; paginacao?: { atual: number; total: number; onAnterior: () => void; onProxima: () => void } }) {
  const [ampliada, setAmpliada] = useState(false)
  return <>
  <Dialog open={!!noticia} onOpenChange={(aberto) => !aberto && onFechar()}>
    <DialogContent showCloseButton={false} className="gap-0 overflow-hidden p-0">
      <div className={`relative h-36 ${imagem}`}>
        <button type="button" aria-label="Ampliar imagem" className="absolute inset-0" onClick={() => setAmpliada(true)} />
        <FabFechar className="absolute top-1 right-1" onClick={onFechar} />
      </div>
      <div className="space-y-1 px-4 pt-4 pb-6">
        <DialogTitle className="text-[22px] leading-7 font-normal !text-[#15161F]">{noticia?.titulo}</DialogTitle>
        <p className="text-sm leading-5 text-[#8B8B97]">{noticia?.quando}</p>
        <div className="space-y-3 pt-5 text-sm leading-5 text-[#15161F]">{noticia?.texto ?? <>
          <p>Prepare-se para mais uma experiência! O encontro acontece online, às 18h30. Participe e compartilhe suas reflexões.</p>
          <p>#rededebibliotecassesisenai #incentivoaleitura</p>
        </>}</div>
        {paginacao && <div className="flex items-center justify-between pt-6">
          <button type="button" aria-label="Anterior" disabled={paginacao.atual <= 1} onClick={paginacao.onAnterior} className="grid size-8 place-items-center rounded-full border border-[#E1E7F8] text-primary disabled:opacity-40"><ChevronLeft className="size-5" /></button>
          <span className="text-sm text-[#444655] tabular-nums">{paginacao.atual}/{paginacao.total}</span>
          <button type="button" aria-label="Próximo" disabled={paginacao.atual >= paginacao.total} onClick={paginacao.onProxima} className="grid size-8 place-items-center rounded-full border border-[#E1E7F8] text-primary disabled:opacity-40"><ChevronRight className="size-5" /></button>
        </div>}
      </div>
    </DialogContent>
  </Dialog>
  {/* Visualizar imagem (Figma ModalView_Image_File_Types): fundo escuro, imagem inteira e fechar */}
  <Dialog open={ampliada} onOpenChange={setAmpliada}>
    <DialogContent showCloseButton={false} className="grid h-[80vh] max-w-none place-items-center gap-0 rounded-none bg-[#15161F] p-0">
      <DialogTitle className="sr-only">Imagem</DialogTitle>
      <FabFechar className="absolute top-2 right-2" onClick={() => setAmpliada(false)} />
      <div className={`aspect-[5/2] w-full ${imagem}`} />
    </DialogContent>
  </Dialog>
  </>
}
