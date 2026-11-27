import { useState, type ReactNode } from 'react'
import { Check, Copy } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { designTokens } from '@/lib/design-tokens'
import { cssSnippet, spacing, tokenFor, type ElementStyles } from '@/annotations/element-styles'

// Propriedades reais do elemento inspecionado, no espírito do Dev Mode do Figma (trazido da Casca do Optimiz.ai):
// dimensões, layout, espaçamento (caixa de margem e preenchimento), tipografia, aparência com o nome do token EducaUI
// e o CSS para copiar. Lido em repouso (sem :hover/:focus).
const Row = ({ label, children }: { label: string; children: ReactNode }) => <div className="flex items-baseline justify-between gap-3 py-0.5">
  <dt className="shrink-0 text-muted-foreground">{label}</dt>
  <dd className="min-w-0 break-words text-right font-mono text-[11px]">{children}</dd>
</div>
function Color({ value }: { value: string }) {
  const hex = value.split(' ')[0]
  const token = tokenFor(hex, designTokens)
  return <span className="inline-flex flex-wrap items-center justify-end gap-1.5">
    <span className="size-3 rounded-sm border border-white/30" style={{ background: hex }} aria-hidden="true" />{value}
    {token && <span className="text-muted-foreground">{token}</span>}
  </span>
}
const Group = ({ title, children }: { title: string; children: ReactNode }) => <div>
  <h4 className="mb-1 text-[11px] font-semibold">{title}</h4>
  <dl className="text-xs">{children}</dl>
</div>
// Margem, preenchimento e conteúdo em caixas aninhadas, como no Dev Mode do Figma.
function BoxModel({ styles }: { styles: ElementStyles }) {
  const { box, margin, padding } = styles
  const side = (values: number[], index: number) => <span className="font-mono text-[10px]">{values[index]}</span>
  return <div role="img" aria-label={`Margem ${spacing(margin)}, preenchimento ${spacing(padding)}, conteúdo ${box.width} por ${box.height}`} className="rounded border border-dashed border-orange-400/60 bg-orange-400/10 p-1 text-center text-orange-200">
    <div>{side(margin, 0)}</div>
    <div className="flex items-center gap-1">
      {side(margin, 3)}
      <div className="min-w-0 flex-1 rounded border border-emerald-400/60 bg-emerald-400/10 p-1 text-emerald-200">
        <div>{side(padding, 0)}</div>
        <div className="flex items-center gap-1">
          {side(padding, 3)}
          <div className="min-w-0 flex-1 rounded bg-sky-400/20 py-1 font-mono text-[10px] text-sky-100">{box.width} × {box.height}</div>
          {side(padding, 1)}
        </div>
        <div>{side(padding, 2)}</div>
      </div>
      {side(margin, 1)}
    </div>
    <div>{side(margin, 2)}</div>
  </div>
}
export function ElementProperties({ styles }: { styles: ElementStyles }) {
  const [copied, setCopied] = useState(false)
  const { box, layout, text } = styles
  const css = cssSnippet(styles)
  const copy = async () => {
    try { await navigator.clipboard.writeText(css); setCopied(true); setTimeout(() => setCopied(false), 1500) } catch { setCopied(false) }
  }
  const hasLook = styles.fill || styles.border || styles.radius || styles.shadow || styles.opacity
  return <section className="space-y-3 rounded-xl border bg-card p-3" aria-label="Propriedades do elemento">
    <h3 className="text-xs font-semibold">Propriedades</h3>
    <Group title="Dimensões">
      <Row label="Largura">{box.width}px</Row>
      <Row label="Altura">{box.height}px</Row>
      <Row label="Posição">x {box.x} · y {box.y}</Row>
    </Group>
    <Group title="Layout">
      <Row label="Exibição">{layout.display}</Row>
      <Row label="Posicionamento">{layout.position}</Row>
      {layout.direction && <Row label="Direção">{layout.direction}</Row>}
      {layout.gap && <Row label="Espaço entre itens">{layout.gap}</Row>}
      {layout.align && <Row label="Alinhar itens">{layout.align}</Row>}
      {layout.justify && <Row label="Distribuir itens">{layout.justify}</Row>}
    </Group>
    <div>
      <h4 className="mb-1 text-[11px] font-semibold">Espaçamento</h4>
      <BoxModel styles={styles} />
    </div>
    {text && <Group title="Tipografia">
      <Row label="Fonte">{text.family}</Row>
      <Row label="Peso">{text.weight}</Row>
      <Row label="Tamanho">{text.size}</Row>
      <Row label="Altura da linha">{text.lineHeight}</Row>
      <Row label="Espaço entre letras">{text.letterSpacing}</Row>
      <Row label="Alinhamento">{text.align}</Row>
      {text.transform !== 'none' && <Row label="Transformação">{text.transform}</Row>}
      <Row label="Cor"><Color value={text.color} /></Row>
    </Group>}
    {hasLook && <Group title="Aparência">
      {styles.fill && <Row label="Preenchimento"><Color value={styles.fill} /></Row>}
      {styles.border && <Row label="Borda">{styles.border.width} {styles.border.style}</Row>}
      {styles.border && <Row label="Cor da borda"><Color value={styles.border.color} /></Row>}
      {styles.radius && <Row label="Raio">{styles.radius}</Row>}
      {styles.shadow && <Row label="Sombra">{styles.shadow}</Row>}
      {styles.opacity && <Row label="Opacidade">{styles.opacity}</Row>}
    </Group>}
    <div>
      <div className="mb-1 flex items-center justify-between gap-2">
        <h4 className="text-[11px] font-semibold">CSS</h4>
        <Button type="button" size="xs" variant="ghost" onClick={copy}>{copied ? <Check /> : <Copy />}{copied ? 'Copiado' : 'Copiar'}</Button>
      </div>
      <pre className="overflow-x-auto rounded-md bg-muted p-2 font-mono text-[10px] leading-relaxed">{css}</pre>
    </div>
  </section>
}
