import { cn } from '@/lib/utils'
// Cartão de curso recomendado do EducaUI (Figma Card_Body_CourseRecommendation): 266x141, raio 12, foto de fundo.
// Embaixo, o bloco do título na cor da área (padding 4/16/8/16, texto 12/16); acima dele, "tipo • modalidade" 12/16 Bold
// sobre uma faixa que vai do transparente (topo do cartão) à cor da área, para o texto ler bem sobre a foto.
export type CursoRecomendado = { tipo: string; modalidade: string; titulo: string; imagem: string; cor: string }
export function CartaoCursoRecomendado({ curso, onClick, className }: { curso: CursoRecomendado; onClick?: () => void; className?: string }) {
  return <button type="button" onClick={onClick} className={cn('relative flex h-[141px] w-[266px] shrink-0 snap-start flex-col overflow-hidden rounded-xl text-left text-white active:scale-[0.99]', className)} style={{ background: curso.cor }}>
    <img src={curso.imagem} alt="" draggable={false} className="absolute inset-0 size-full object-cover" />
    <span className="relative flex flex-1 items-end gap-1 px-4 text-xs leading-4 font-bold tracking-[0.4px]" style={{ background: `linear-gradient(to bottom, transparent, ${curso.cor})` }}>
      <span>{curso.tipo}</span><span aria-hidden>•</span><span>{curso.modalidade}</span>
    </span>
    <span className="relative px-4 pt-1 pb-2 text-xs leading-4 tracking-[0.4px]" style={{ background: curso.cor }}>{curso.titulo}</span>
  </button>
}
