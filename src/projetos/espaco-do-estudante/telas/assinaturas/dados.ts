import { useSyncExternalStore } from 'react'
import miniatura from '../../design-system/ilustracoes/img/assinaturas/termo-miniatura.png'
import pagina from '../../design-system/ilustracoes/img/assinaturas/termo-pagina.png'

// Documentos para assinar (Figma ↳ Estudante › Assinatura de documentos, nó 96862:13312). O Figma tem um termo, a
// Rematrícula 2026; "{nome do estudante} - {matricula}" virou dado plausível. Assinar muda o documento para Assinado
// com a data e hora do momento e fica guardado enquanto o protótipo está aberto.
export type DocumentoAssinatura = { id: string; titulo: string; ano: string; curso: string; local: string; estudante: string; miniatura: string; paginas: string[]; tituloVisualizador: string; assinadoEm?: string }

const inicial: DocumentoAssinatura[] = [
  { id: 'rematricula-2026', titulo: 'Rematrícula', ano: '2026', curso: 'Técnico em Desenvolvimento de Sistemas', local: 'Tubarão (SC)', estudante: 'Talya Fernandes - 1809590', miniatura, paginas: [pagina, pagina], tituloVisualizador: 'Rematricula' },
]

let documentos = inicial
const ouvintes = new Set<() => void>()
const avisar = () => ouvintes.forEach((o) => o())

export function useDocumentosAssinatura() {
  return useSyncExternalStore((o) => { ouvintes.add(o); return () => ouvintes.delete(o) }, () => documentos)
}

/** Data e hora no formato do Figma: "10/03/2024 às 10:20". */
export function agoraFormatado(data = new Date()) {
  const d = (n: number) => String(n).padStart(2, '0')
  return `${d(data.getDate())}/${d(data.getMonth() + 1)}/${data.getFullYear()} às ${d(data.getHours())}:${d(data.getMinutes())}`
}

export function assinarDocumento(id: string) {
  documentos = documentos.map((doc) => (doc.id === id ? { ...doc, assinadoEm: agoraFormatado() } : doc))
  avisar()
}

/** Estado "depois de assinar" do Figma (Assinado, 10/03/2024 às 10:20), para o preview. */
export const documentosAssinados = inicial.map((doc) => ({ ...doc, assinadoEm: '10/03/2024 às 10:20' }))
