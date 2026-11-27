import { cn } from '@/lib/utils'
import { ilustracoes, type NomeIlustracao } from './catalogo'

// Ilustrações do EducaUI (Figma "EducaUI - Design System", página Ilustrações), exportadas em SVG para ./svg.
// Use em estados vazios (<EmptyState ilustracao={<Ilustracao nome="vazio-arquivo" />} />), confirmações e feedback.

const arquivos = import.meta.glob<string>('./svg/*.svg', { eager: true, query: '?url', import: 'default' })

/** Ilustração do EducaUI. `tamanho` é o lado maior em px; sem ele, usa o tamanho do Figma. Decorativa por padrão. */
export function Ilustracao({ nome, tamanho, rotulo, className }: { nome: NomeIlustracao; tamanho?: number; rotulo?: string; className?: string }) {
  const item = ilustracoes[nome]
  const src = arquivos[`./svg/${nome}.svg`]
  if (!src) return null
  const escala = tamanho ? tamanho / Math.max(item.largura, item.altura) : 1
  return <img src={src} alt={rotulo ?? ''} aria-hidden={rotulo ? undefined : true} width={Math.round(item.largura * escala)} height={Math.round(item.altura * escala)} data-ilustracao={nome} className={cn('inline-block shrink-0', className)} />
}
