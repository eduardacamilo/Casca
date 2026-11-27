import { Download, Eye, FileSpreadsheet, FileText, Trash2 } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type DocumentoItemProps = {
  nome: string
  descricao?: string
  onVisualizar?: () => void
  onBaixar?: () => void
  onRemover?: () => void
  className?: string
}

/** Linha padrão para arquivos exibidos no protótipo. Ações aparecem no hover e no foco. */
export function DocumentoItem({ nome, descricao, onVisualizar, onBaixar, onRemover, className }: DocumentoItemProps) {
  const Icone = nome.toLowerCase().endsWith('.xlsx') ? FileSpreadsheet : FileText
  return <div data-component="documento-item" className={cn('group flex min-w-0 items-center gap-2.5 px-3 py-2.5 text-sm', className)}>
    <Icone className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
    <div className="min-w-0 flex-1">
      {onVisualizar ? <button type="button" className="block max-w-full truncate text-left font-medium underline-offset-2 hover:underline" onClick={onVisualizar}>{nome}</button> : <span className="block truncate font-medium">{nome}</span>}
      {descricao && <span className="block text-xs text-muted-foreground">{descricao}</span>}
    </div>
    <div className="flex shrink-0 items-center gap-0.5 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100">
      <Button type="button" size="icon-xs" variant="outline" aria-label={`Visualizar ${nome}`} title="Visualizar" disabled={!onVisualizar} motivo="Prévia indisponível para este arquivo" onClick={onVisualizar}><Eye /></Button>
      <Button type="button" size="icon-xs" variant="outline" aria-label={`Baixar ${nome}`} title="Baixar" disabled={!onBaixar} motivo="Arquivo indisponível para download no protótipo" onClick={onBaixar}><Download /></Button>
    </div>
    {onRemover && <Button type="button" size="icon-xs" variant="destructive-ghost" aria-label={`Remover ${nome}`} onClick={onRemover}><Trash2 /></Button>}
  </div>
}
