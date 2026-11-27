// Propriedades reais do elemento, lidas do navegador, no espírito do Dev Mode do Figma.
export type ElementStyles = {
  box: { width: number; height: number; x: number; y: number }
  layout: { display: string; position: string; direction?: string; gap?: string; align?: string; justify?: string }
  padding: number[] // topo, direita, base, esquerda
  margin: number[]
  text?: { family: string; weight: string; size: string; lineHeight: string; letterSpacing: string; align: string; transform: string; color: string }
  fill?: string
  border?: { width: string; style: string; color: string }
  radius?: string
  shadow?: string
  opacity?: string
}

type Style = Pick<CSSStyleDeclaration,
  'display' | 'position' | 'flexDirection' | 'rowGap' | 'columnGap' | 'alignItems' | 'justifyContent' |
  'paddingTop' | 'paddingRight' | 'paddingBottom' | 'paddingLeft' | 'marginTop' | 'marginRight' | 'marginBottom' | 'marginLeft' |
  'fontFamily' | 'fontWeight' | 'fontSize' | 'lineHeight' | 'letterSpacing' | 'textAlign' | 'textTransform' | 'color' | 'backgroundColor' |
  'borderTopWidth' | 'borderRightWidth' | 'borderBottomWidth' | 'borderLeftWidth' | 'borderTopStyle' | 'borderTopColor' |
  'borderTopLeftRadius' | 'borderTopRightRadius' | 'borderBottomRightRadius' | 'borderBottomLeftRadius' | 'boxShadow' | 'opacity'>
type Box = { width: number; height: number; left: number; top: number }

const WEIGHTS: Record<string, string> = { 100: 'Thin', 200: 'ExtraLight', 300: 'Light', 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold', 800: 'ExtraBold', 900: 'Black' }
const px = (value: string) => Math.round(parseFloat(value) || 0)

export function toHex(color: string) {
  const parts = color.match(/[\d.]+%?/g)?.map(Number)
  if (!parts || parts.length < 3) return undefined
  const [r, g, b, alpha = 1] = parts
  if (alpha === 0) return undefined
  const hex = '#' + [r, g, b].map((part) => Math.round(part).toString(16).padStart(2, '0')).join('').toUpperCase()
  return alpha < 1 ? `${hex} ${Math.round(alpha * 100)}%` : hex
}

export function spacing([top, right, bottom, left]: number[]) {
  if (top === right && right === bottom && bottom === left) return top ? `${top}px` : '0'
  if (top === bottom && right === left) return `${top}px ${right}px`
  return `${top}px ${right}px ${bottom}px ${left}px`
}

function layoutOf(style: Style): ElementStyles['layout'] {
  const base = { display: style.display, position: style.position }
  if (!style.display.includes('flex') && !style.display.includes('grid')) return base
  const gap = style.rowGap === style.columnGap ? style.rowGap : `${style.rowGap} ${style.columnGap}`
  return { ...base, direction: style.flexDirection, gap: gap === 'normal' ? undefined : gap, align: style.alignItems, justify: style.justifyContent }
}

function radiusOf(style: Style) {
  const corners = [style.borderTopLeftRadius, style.borderTopRightRadius, style.borderBottomRightRadius, style.borderBottomLeftRadius]
  if (corners.every((corner) => !parseFloat(corner))) return undefined
  return new Set(corners).size === 1 ? corners[0] : corners.join(' ')
}

export function readElementStyles(style: Style, rect: Box, hasText: boolean): ElementStyles {
  const borders = [style.borderTopWidth, style.borderRightWidth, style.borderBottomWidth, style.borderLeftWidth]
  return {
    box: { width: Math.round(rect.width), height: Math.round(rect.height), x: Math.round(rect.left), y: Math.round(rect.top) },
    layout: layoutOf(style),
    padding: [style.paddingTop, style.paddingRight, style.paddingBottom, style.paddingLeft].map(px),
    margin: [style.marginTop, style.marginRight, style.marginBottom, style.marginLeft].map(px),
    text: hasText ? {
      family: style.fontFamily.split(',')[0].replace(/["']/g, '').trim(),
      weight: `${style.fontWeight} ${WEIGHTS[style.fontWeight] ?? ''}`.trim(),
      size: style.fontSize, lineHeight: style.lineHeight, letterSpacing: style.letterSpacing,
      align: style.textAlign, transform: style.textTransform, color: toHex(style.color) ?? style.color,
    } : undefined,
    fill: toHex(style.backgroundColor),
    border: borders.some((width) => parseFloat(width) > 0) ? { width: new Set(borders).size === 1 ? borders[0] : borders.join(' '), style: style.borderTopStyle, color: toHex(style.borderTopColor) ?? style.borderTopColor } : undefined,
    radius: radiusOf(style),
    shadow: style.boxShadow === 'none' ? undefined : style.boxShadow,
    opacity: style.opacity === '1' ? undefined : style.opacity,
  }
}

export const tokenFor = (hex: string | undefined, tokens: { name: string; value: string }[]) =>
  hex ? tokens.find((token) => token.value.toLowerCase() === hex.toLowerCase())?.name : undefined

export function cssSnippet(styles: ElementStyles) {
  const { box, layout, text } = styles
  const entries: [string, string | undefined][] = [
    ['width', `${box.width}px`], ['height', `${box.height}px`],
    ['display', layout.display], ['flex-direction', layout.direction], ['gap', layout.gap], ['align-items', layout.align], ['justify-content', layout.justify],
    ['padding', styles.padding.some(Boolean) ? spacing(styles.padding) : undefined],
    ['margin', styles.margin.some(Boolean) ? spacing(styles.margin) : undefined],
    ['font-family', text?.family], ['font-weight', text?.weight.split(' ')[0]], ['font-size', text?.size], ['line-height', text?.lineHeight],
    ['letter-spacing', text?.letterSpacing === 'normal' ? undefined : text?.letterSpacing],
    ['text-transform', text?.transform === 'none' ? undefined : text?.transform],
    ['color', text?.color],
    ['background', styles.fill],
    ['border', styles.border && `${styles.border.width} ${styles.border.style} ${styles.border.color}`],
    ['border-radius', styles.radius], ['box-shadow', styles.shadow], ['opacity', styles.opacity],
  ]
  return entries.filter(([, value]) => value).map(([name, value]) => `${name}: ${value};`).join('\n')
}
