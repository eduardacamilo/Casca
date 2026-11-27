import type { CSSProperties, HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'
import type { Icone } from '@/components/icons'
import { iconesEduca, type NomeEmoji, type NomeIconeEduca } from './catalogo'
import { categoriasAgenda, type CategoriaAgenda } from './agenda-categorias'

// Ícones próprios do EducaUI (Figma "EducaUI - Design System", página Ícones). Os ícones de interface são
// Material Symbols e vêm de '@/components/icons'; aqui ficam os ícones desenhados no arquivo e os componentes
// de ícone com fundo (Icon_Circle, Icon_Highlight, Landing_Icon e as categorias da Agenda Digital).

const svgs = import.meta.glob<string>('./svg/*.svg', { eager: true, query: '?raw', import: 'default' })
const emojis = import.meta.glob<string>('./emojis/*.svg', { eager: true, query: '?url', import: 'default' })
const porNome = new Map<string, (typeof iconesEduca)[number]>(iconesEduca.map((item) => [item.nome, item]))

type IconeEducaProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'> & {
  nome: NomeIconeEduca
  /** Lado maior em px. Sem tamanho, usa o tamanho original do Figma. */
  tamanho?: number
  /** Rótulo para leitor de tela. Sem rótulo, o ícone é decorativo. */
  rotulo?: string
}

/** Ícone próprio do EducaUI. Os monocromáticos (redes, menu, Agenda Digital) usam a cor do texto (currentColor). */
export function IconeEduca({ nome, tamanho, rotulo, className, style, ...props }: IconeEducaProps) {
  const item = porNome.get(nome)
  const svg = svgs[`./svg/${nome}.svg`]
  if (!item || !svg) return null
  const escala = tamanho ? tamanho / Math.max(item.largura, item.altura) : 1
  return <span
    role={rotulo ? 'img' : undefined}
    aria-label={rotulo}
    aria-hidden={rotulo ? undefined : true}
    data-icone-educa={nome}
    className={cn('inline-flex shrink-0 [&>svg]:size-full', className)}
    style={{ width: item.largura * escala, height: item.altura * escala, ...style }}
    dangerouslySetInnerHTML={{ __html: svg }}
    {...props}
  />
}

/** Emoji do EducaUI (Noto e ilustrações do arquivo), 16px no Figma. */
export function Emoji({ nome, tamanho = 16, rotulo, className }: { nome: NomeEmoji; tamanho?: number; rotulo?: string; className?: string }) {
  const src = emojis[`./emojis/${nome}.svg`]
  if (!src) return null
  return <img src={src} width={tamanho} height={tamanho} alt={rotulo ?? ''} aria-hidden={rotulo ? undefined : true} data-emoji={nome} className={cn('inline-block shrink-0', className)} />
}

// ── Icon_Circle: ícone dentro de um círculo ──
const estiloCirculo = {
  brand: { fundo: '#F2F4F6', cor: 'var(--edu-p-600, #1932D4)' },
  neutro: { fundo: '#F2F4F6', cor: '#444655' },
  secundario: { fundo: '#F9E0F1', cor: '#F86EAB' },
} as const
const tamanhoCirculo = { xs: { caixa: 20, icone: 16 }, sm: { caixa: 24, icone: 16 }, md: { caixa: 32, icone: 24 } } as const
export type EstiloIconeCirculo = keyof typeof estiloCirculo

/** Icon_Circle do Figma: xs 20px, sm 24px, md 32px; estilos brand, neutro e secundário. */
export function IconeCirculo({ icone: Icon, estilo = 'brand', tamanho = 'sm', rotulo, className }: { icone: Icone; estilo?: EstiloIconeCirculo; tamanho?: keyof typeof tamanhoCirculo; rotulo?: string; className?: string }) {
  const e = estiloCirculo[estilo]
  const t = tamanhoCirculo[tamanho]
  return <span role={rotulo ? 'img' : undefined} aria-label={rotulo} className={cn('inline-flex shrink-0 items-center justify-center rounded-full', className)} style={{ width: t.caixa, height: t.caixa, background: e.fundo, color: e.cor }}>
    <Icon aria-hidden="true" style={{ width: t.icone, height: t.icone }} />
  </span>
}

// ── Icon_Highlight: ícone em quadrado arredondado ──
const hierarquiaDestaque = {
  primaria: { fundo: 'var(--edu-p-100, #E1E7F8)', cor: 'var(--edu-p-600, #1932D4)' },
  secundaria: { fundo: '#F9E0F1', cor: '#F86EAB' },
  neutra: { fundo: '#F2F4F6', cor: 'var(--edu-p-600, #1932D4)' },
  branca: { fundo: 'rgba(255, 255, 255, 0.1)', cor: '#FFFFFF' },
} as const
const tamanhoDestaque = { sm: { padding: 6, icone: 18, raio: 4 }, md: { padding: 8, icone: 24, raio: 8 } } as const
export type HierarquiaIconeDestaque = keyof typeof hierarquiaDestaque

/** Icon_Highlight do Figma: sm (30px, raio 4) e md (40px, raio 8). "branca" é para fundos escuros. */
export function IconeDestaque({ icone: Icon, hierarquia = 'primaria', tamanho = 'md', rotulo, className }: { icone: Icone; hierarquia?: HierarquiaIconeDestaque; tamanho?: keyof typeof tamanhoDestaque; rotulo?: string; className?: string }) {
  const h = hierarquiaDestaque[hierarquia]
  const t = tamanhoDestaque[tamanho]
  return <span role={rotulo ? 'img' : undefined} aria-label={rotulo} className={cn('inline-flex shrink-0 items-center justify-center', className)} style={{ padding: t.padding, borderRadius: t.raio, background: h.fundo, color: h.cor }}>
    <Icon aria-hidden="true" style={{ width: t.icone, height: t.icone }} />
  </span>
}

// ── Landing_Icon: ícone de conteúdo (padrão, imagem, vídeo, documento) ──
const tipoLanding = {
  padrao: { cor: 'var(--edu-p-600, #1932D4)', borda: false },
  imagem: { cor: '#27862C', borda: true },
  video: { cor: '#FF7352', borda: true },
  documento: { cor: 'var(--edu-p-700, #0D2ACF)', borda: true },
} as const
const tamanhoLanding = { sm: { padding: 4, icone: 16 }, bg: { padding: 8, icone: 16 }, lg: { padding: 12, icone: 24 } } as const
export type TipoIconeLanding = keyof typeof tipoLanding

/** Landing_Icon do Figma: fundo #F2F4F6, raio 8; imagem, vídeo e documento têm borda #E1E7F8. */
export function IconeLanding({ icone: Icon, tipo = 'padrao', tamanho = 'bg', rotulo, className }: { icone: Icone; tipo?: TipoIconeLanding; tamanho?: keyof typeof tamanhoLanding; rotulo?: string; className?: string }) {
  const c = tipoLanding[tipo]
  const t = tamanhoLanding[tamanho]
  return <span role={rotulo ? 'img' : undefined} aria-label={rotulo} className={cn('inline-flex shrink-0 items-center justify-center rounded-lg bg-[#F2F4F6]', c.borda && 'border border-[#E1E7F8]', className)} style={{ padding: c.borda ? t.padding - 1 : t.padding, color: c.cor }}>
    <Icon aria-hidden="true" style={{ width: t.icone, height: t.icone }} />
  </span>
}

// ── Agenda Digital: categorias com cor própria ──
// Sem fundo (Icons_Types_AgendaDigital): glifo de 12, 16, 20 ou 24px. Com fundo (Icons_Types_Categories): círculo de 20, 32, 40 ou 52px.
const tamanhoAgenda = { xs: { glifo: 12, circulo: 20, glifoNoCirculo: 12 }, sm: { glifo: 16, circulo: 32, glifoNoCirculo: 16 }, md: { glifo: 20, circulo: 40, glifoNoCirculo: 20 }, lg: { glifo: 24, circulo: 52, glifoNoCirculo: 24 } } as const

/**
 * Ícone de categoria da Agenda Digital. fundo "nenhum" = só o glifo colorido; "claro" = círculo no tom claro
 * com glifo colorido (State=false); "escuro" = círculo colorido com glifo branco (State=true).
 */
export function IconeAgenda({ categoria, tamanho = 'sm', fundo = 'nenhum', rotulo, className }: { categoria: CategoriaAgenda; tamanho?: keyof typeof tamanhoAgenda; fundo?: 'nenhum' | 'claro' | 'escuro'; rotulo?: string; className?: string }) {
  const c = categoriasAgenda[categoria]
  const t = tamanhoAgenda[tamanho]
  const nome = `agenda-${categoria}` as NomeIconeEduca
  const texto = rotulo ?? c.rotulo
  if (fundo === 'nenhum') return <IconeEduca nome={nome} tamanho={t.glifo} rotulo={texto} className={className} style={{ color: c.cor, '--icone-recorte': '#FFFFFF' } as CSSProperties} />
  const escuro = fundo === 'escuro'
  return <span role="img" aria-label={texto} className={cn('inline-flex shrink-0 items-center justify-center rounded-full', className)} style={{ width: t.circulo, height: t.circulo, background: escuro ? c.cor : c.claro, color: escuro ? '#FFFFFF' : c.cor, '--icone-recorte': escuro ? c.cor : c.claro } as CSSProperties}>
    <IconeEduca nome={nome} tamanho={t.glifoNoCirculo} />
  </span>
}
