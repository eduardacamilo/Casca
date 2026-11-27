// Coloca o cartão de inspeção ao lado do elemento, sem cobri-lo: direita, esquerda, abaixo ou acima.
// Só um elemento que não deixa espaço em nenhum lado usa a posição do cursor.
const CARD_WIDTH = 320
const CARD_HEIGHT = 280 // altura típica; o cartão fixado rola por dentro
const GAP = 12
const MARGIN = 12

type Rect = { left: number; top: number; right: number; bottom: number }
type Point = { x: number; y: number }
type Size = { width: number; height: number }

const clamp = (value: number, max: number) => Math.max(MARGIN, Math.min(value, max))

export function inspectCardPosition(target: Rect, pointer: Point, viewport: Size) {
  const maxLeft = viewport.width - CARD_WIDTH - MARGIN
  const maxTop = viewport.height - CARD_HEIGHT - MARGIN
  const right = target.right + GAP
  const left = target.left - GAP - CARD_WIDTH
  const below = target.bottom + GAP
  const above = target.top - GAP - CARD_HEIGHT
  if (right <= maxLeft) return { left: right, top: clamp(target.top, maxTop) }
  if (left >= MARGIN) return { left, top: clamp(target.top, maxTop) }
  if (below <= maxTop) return { left: clamp(target.left, maxLeft), top: below }
  if (above >= MARGIN) return { left: clamp(target.left, maxLeft), top: above }
  return { left: clamp(pointer.x + 16, maxLeft), top: clamp(pointer.y + 16, maxTop) }
}
