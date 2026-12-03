import type { Requerimento } from './dados'
/** Baixa o comprovante do requerimento concluído (arquivo de texto gerado no navegador; o protótipo não tem o PDF real). */
export function baixarComprovante(r: Requerimento) {
  const texto = `Requerimento ${r.id} - ${r.titulo}\nSituação: ${r.situacao}\nSolicitado em: ${r.solicitadoEm}\nContato: ${r.contato}\n`
  const url = URL.createObjectURL(new Blob([texto], { type: 'text/plain;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url
  a.download = `requerimento-${r.id}.txt`
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
