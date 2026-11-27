import { useRef, useState } from 'react'
import { Upload } from '@/components/icons'
import { DocumentoItem } from './documento-item'

// Padrão de anexo no wireframe (um único arquivo; a área some depois de anexar): clicar na área já simula um arquivo anexado (sem seletor de arquivos).
//   <AttachField value={docs} onChange={setDocs} />
const exemplos = ['Plano de trabalho.pdf', 'Planilha de custos.xlsx', 'Ofício de solicitação.pdf', 'Termo de referência.docx', 'Cronograma.pdf']

// Com `aceita` (ex.: '.pdf,.docx') abre o seletor de arquivos de verdade, só com essas extensões (o protótipo guarda só o nome).
export function AttachField({ value, onChange, label = 'Anexar documento', aceita }: { value: string[]; onChange: (v: string[]) => void; label?: string; aceita?: string }) {
  const entrada = useRef<HTMLInputElement>(null)
  const [erro, setErro] = useState('')
  const permitidas = aceita?.split(',').map((x) => x.trim().toLowerCase())
  const escolher = (arquivo?: File) => {
    if (!arquivo) return
    const ext = `.${arquivo.name.split('.').pop()?.toLowerCase()}`
    if (permitidas && !permitidas.includes(ext)) { setErro(`Formato não aceito: envie ${permitidas.map((x) => x.slice(1).toUpperCase()).join(' ou ')}.`); return }
    setErro('')
    onChange([arquivo.name])
  }
  const anexar = () => (aceita ? entrada.current?.click() : onChange([exemplos[0]]))
  return (
    <div data-component="attach-field" className="grid gap-2">
      {value.length === 0 && (
      <button
        type="button"
        onClick={anexar}
        className="flex items-center gap-4 rounded-lg border-2 border-dashed border-outline-variant p-4 text-left transition-colors hover:border-outline hover:bg-muted/50"
      >
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted">
          <Upload className="size-4 text-muted-foreground" />
        </span>
        <span className="min-w-0 text-sm">
          <span className="font-medium">{label}</span>
          <span className="block text-xs text-muted-foreground">{permitidas ? `Clique para escolher o arquivo · ${permitidas.map((x) => x.slice(1).toUpperCase()).join(' ou ')} até 10 MB` : 'Clique ou arraste o arquivo · PDF, DOCX ou XLSX até 10 MB'}</span>
        </span>
      </button>
      )}
      {aceita && <input ref={entrada} type="file" accept={aceita} className="hidden" onChange={(e) => { escolher(e.target.files?.[0]); e.target.value = '' }} />}
      {erro && <p role="alert" className="text-xs text-destructive">{erro}</p>}
      {value.length > 0 && (
        <div className="divide-y rounded-lg border bg-background">
          {value.map((d, i) => <DocumentoItem key={i} nome={d} onRemover={() => onChange(value.filter((_, j) => j !== i))} />)}
        </div>
      )}
    </div>
  )
}
