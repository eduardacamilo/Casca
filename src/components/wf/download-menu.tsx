import { ChevronDown, Download, FileSpreadsheet, FileText } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

type DownloadMenuProps = {
  onExcel: () => void
  onPdf: () => void
  disabled?: boolean
  motivo?: string
  excelDisabled?: boolean
  pdfDisabled?: boolean
  className?: string
  rotulo?: string // texto do botão (padrão: Baixar)
}

/** Downloads gerados pelo sistema oferecem o formato antes de exportar. */
export function DownloadMenu({ onExcel, onPdf, disabled, motivo, excelDisabled, pdfDisabled, className, rotulo = 'Baixar' }: DownloadMenuProps) {
  return <DropdownMenu>
    <DropdownMenuTrigger render={<Button type="button" variant="outline-black" disabled={disabled} motivo={motivo} className={className} />}>
      <Download /> {rotulo} <ChevronDown className="size-3.5" />
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end" className="min-w-40">
      <DropdownMenuItem disabled={excelDisabled} onClick={onExcel}><FileSpreadsheet /> Excel (.xlsx)</DropdownMenuItem>
      <DropdownMenuItem disabled={pdfDisabled} onClick={onPdf}><FileText /> PDF</DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
}
