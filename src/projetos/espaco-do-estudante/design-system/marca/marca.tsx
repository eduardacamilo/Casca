import { cn } from '@/lib/utils'

// Marcas e imagens do EducaUI (Figma Foundations → Brand e Imagery). Logos exportados em SVG para ./svg.
//   Marca  = Logo-senai, logo-sesi, logo-sesi-senai (cor, branco e preto), logos do Espaço do Estudante e da Escola SESI.
//   Imagem = Image_Size: sm 52px e md 76px (quadrado raio 8 ou círculo), grande 196x126 raio 8; a foto cobre a área.
const arquivos = import.meta.glob<string>('./svg/*.svg', { eager: true, query: '?url', import: 'default' })

const marcas = {
  'senai': { figma: 'Logo-senai', largura: 124, altura: 32, rotulo: 'SENAI', variantes: true },
  'sesi': { figma: 'logo-sesi', largura: 87, altura: 32, rotulo: 'SESI', variantes: true },
  'sesi-senai': { figma: 'logo-sesi-senai', largura: 219, altura: 32, rotulo: 'SESI SENAI', variantes: true },
  'espaco-estudante-vertical': { figma: 'Logo EE-vertical', largura: 371, altura: 57, rotulo: 'Espaço do Estudante', variantes: false },
  'espaco-estudante-horizontal': { figma: 'Logo EE-horizontal', largura: 291, altura: 140, rotulo: 'Espaço do Estudante', variantes: false },
  'logo': { figma: 'Logo', largura: 254, altura: 44, rotulo: 'Logo', variantes: false },
  'escola-sesi': { figma: 'Escola SeSI', largura: 191, altura: 72, rotulo: 'Escola SESI', variantes: false },
} as const
type NomeMarca = keyof typeof marcas
export const nomesMarcas = Object.keys(marcas) as NomeMarca[]

/** Logo. `cor`: versão colorida, branca (fundo escuro) ou preta, para SENAI, SESI e SESI SENAI. `altura` em px (padrão 32). */
export function Marca({ nome, cor = 'cor', altura = 32, className }: { nome: NomeMarca; cor?: 'cor' | 'branco' | 'preto'; altura?: number; className?: string }) {
  const m = marcas[nome]
  const arquivo = m.variantes ? `${nome}-${cor}` : nome
  const src = arquivos[`./svg/${arquivo}.svg`]
  if (!src) return null
  return <img src={src} alt={m.rotulo} height={altura} width={Math.round((m.largura / m.altura) * altura)} data-marca={arquivo} className={cn('inline-block shrink-0', className)} />
}

const tamanhosImagem = { sm: 'size-[52px]', md: 'size-[76px]', grande: 'h-[126px] w-[196px]' } as const

/** Imagem com recorte (Image_Size). Sem `src`, mostra o fundo neutro do Figma. */
export function Imagem({ src, alt, tamanho = 'md', circulo, className }: { src?: string; alt: string; tamanho?: keyof typeof tamanhosImagem; circulo?: boolean; className?: string }) {
  return <span className={cn('inline-block shrink-0 overflow-hidden bg-[#E1E3E5]', tamanhosImagem[tamanho], circulo && tamanho !== 'grande' ? 'rounded-full' : 'rounded-lg', className)}>
    {src && <img src={src} alt={alt} className="size-full object-cover" />}
  </span>
}
