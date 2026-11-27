import type { ReactNode } from 'react'
import { toast } from 'sonner'

// Peças visuais da vitrine do Design System (fundo escuro da vitrine), compartilhadas entre a casca e as seções
// que cada projeto acrescenta (src/projetos/vitrines.ts).
export const normaliza = (valor: string) => valor.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR')
export const copiar = (texto: string) => { void navigator.clipboard?.writeText(texto).then(() => toast.success('Copiado', { description: texto })) }

export function Bloco({ titulo, nota, children }: { titulo: string; nota?: string; children: ReactNode }) {
  return <div className="space-y-3">
    <div><h4 className="text-sm font-semibold !text-[#eef2f3]">{titulo}</h4>{nota && <p className="mt-0.5 text-xs text-[#aab6bb]">{nota}</p>}</div>
    {children}
  </div>
}

export function Ladrilho({ rotulo, codigo, children }: { rotulo: string; codigo: string; children: ReactNode }) {
  return <button type="button" title={`Copiar: ${codigo}`} onClick={() => copiar(codigo)} className="flex min-h-20 flex-col items-center justify-center gap-2 rounded-xl bg-white p-2 text-[#15161F] transition-transform hover:ring-2 hover:ring-[#98A4FF] active:scale-95">
    <span className="flex min-h-10 items-center justify-center">{children}</span>
    <span className="w-full truncate text-center text-[10px] text-[#444655]">{rotulo}</span>
  </button>
}

export const grade = 'grid grid-cols-[repeat(auto-fill,minmax(6.5rem,1fr))] gap-2'
