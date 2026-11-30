import { useRef, useState, type ReactNode } from 'react'
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import IconAnterior from '~icons/material-symbols/arrow-back-ios-rounded'
import IconProximo from '~icons/material-symbols/arrow-forward-ios-rounded'
import { FabFechar } from '../design-system/componentes/acoes'
import { FolhaModal } from '../design-system/componentes/folha-modal'
import fotoPadrao from '../design-system/ilustracoes/img/aviso-clube-leitura.png'
import fotoAmpliadaPadrao from '../design-system/ilustracoes/img/aviso-clube-leitura-ampliada.png'
// Folha de detalhe de aviso/notícia (Figma ↳ Estudante › Home › "Modal sheet - Aviso", nó 96862:9972, e Notificações ›
// "Modal sheet - detalhes noticia"), montada na FolhaModal do EducaUI (sobe da base, raio 28, alça e fechar sobre a foto).
// Foto de 142px na largura toda; corpo com 16px de margem e 24px entre blocos: título 22/28 Regular, "há quanto tempo"
// 14/20 #8B8B97, texto 14/20 e, com `paginacao`, "1/8" entre botões contornados de 30px. A foto abre a visualização
// da imagem (ModalView_Image_File_Types).
export type Noticia = { id: string; titulo: string; quando: string; texto?: ReactNode; imagem?: string; imagemAmpliada?: string }
const textoPadrao = <>
  <p>Prepare-se para mais uma experiência literária incrível! No dia 31 de outubro, às 18h30, acontecerá o 8º Encontro do nosso Clube de Leitura, agora em formato online. Neste encontro, discutiremos a obra "Um Caminho para Liberdade", de Jojo Moyes.</p>
  <p>Participe desse momento especial e compartilhe suas reflexões sobre a leitura! Para acessar, basta clicar no link: <a href="#" onClick={(e) => e.preventDefault()} className="!text-[#15161F] underline">Participar do Encontro</a>.</p>
  <p>Estamos animados para continuar essa jornada literária com todos vocês. Não esqueça de compartilhar essa notícia!</p>
  <p>#rededebibliotecassesisenai #incentivoaleitura #clubedeleitura</p>
</>
const botaoPagina = 'grid size-[30px] place-items-center rounded-full border border-[#E1E7F8] bg-white text-[var(--edu-p-600)] disabled:opacity-40 active:bg-[#F2F4F6]'
export function FolhaNoticia({ noticia, onFechar, paginacao }: { noticia: Noticia | null; onFechar: () => void; paginacao?: { atual: number; total: number; onAnterior: () => void; onProxima: () => void } }) {
  const [ampliada, setAmpliada] = useState(false)
  const visualizador = useRef<HTMLDivElement>(null)
  const foto = noticia?.imagem ?? fotoPadrao
  const fotoAmpliada = noticia?.imagemAmpliada ?? (noticia?.imagem ?? fotoAmpliadaPadrao)
  return <>
    <FolhaModal aberto={!!noticia} onFechar={onFechar} rotulo={noticia?.titulo}>
      <button type="button" aria-label="Ampliar imagem" onClick={() => setAmpliada(true)} className="block h-[142px] w-full"><img src={foto} alt="" draggable={false} className="size-full object-cover" /></button>
      <div className="flex flex-col gap-6 p-4">
        <div className="flex flex-col gap-1">
          <p className="text-[22px] leading-7 text-[#15161F]">{noticia?.titulo}</p>
          <p className="text-sm leading-5 tracking-[0.3px] text-[#8B8B97]">{noticia?.quando}</p>
        </div>
        <div className="flex flex-col gap-5 text-sm leading-5 tracking-[0.3px] text-[#15161F]">{noticia?.texto ?? textoPadrao}</div>
        {paginacao && <div className="flex items-center justify-between gap-6">
          <button type="button" aria-label="Anterior" disabled={paginacao.atual <= 1} onClick={paginacao.onAnterior} className={botaoPagina}><IconAnterior className="size-[18px]" aria-hidden /></button>
          <span className="text-center text-sm leading-5 tracking-[0.3px] text-[#444655] tabular-nums">{paginacao.atual}/{paginacao.total}</span>
          <button type="button" aria-label="Próximo" disabled={paginacao.atual >= paginacao.total} onClick={paginacao.onProxima} className={botaoPagina}><IconProximo className="size-[18px]" aria-hidden /></button>
        </div>}
      </div>
    </FolhaModal>
    {/* Visualizar imagem (Figma ModalView_Image_File_Types): fundo preto 75%, imagem inteira (360x544) e fechar no canto */}
    <DialogPrimitive.Root open={ampliada} onOpenChange={setAmpliada}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Backdrop data-slot="imagem-ampliada-overlay" className="fixed inset-0 z-50 bg-black/75 duration-200 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
        <DialogPrimitive.Popup ref={visualizador} tabIndex={-1} initialFocus={visualizador} data-slot="imagem-ampliada" className="fixed inset-0 z-50 grid place-items-center outline-none duration-200 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" onClick={() => setAmpliada(false)}>
          <DialogPrimitive.Title className="sr-only">Imagem</DialogPrimitive.Title>
          <FabFechar className="absolute top-[calc(var(--safe-top,0px)+8px)] right-2" onClick={() => setAmpliada(false)} />
          <img src={fotoAmpliada} alt="" draggable={false} onClick={(e) => e.stopPropagation()} className="max-h-[544px] w-full max-w-[480px] object-contain" />
        </DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  </>
}
