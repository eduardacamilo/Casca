// Documentos lidos pela casca (Análise, Base de conhecimento, Atores e Permissões). Cada projeto pode ter os seus em
// src/projetos/<id>/docs/ com o mesmo nome de arquivo (ex.: fluxo.md); sem a versão do projeto, vale o exemplo
// da casca em docs/. "Somente a casca" usa sempre os exemplos.
import { projetoAtivo } from './registro'

const daCasca = import.meta.glob<string>('/docs/*.md', { query: '?raw', import: 'default', eager: true })
const dosProjetos = import.meta.glob<string>('/src/projetos/*/docs/*.md', { query: '?raw', import: 'default', eager: true })

/** Caminho do documento em uso (do projeto ativo, se existir; senão, o exemplo da casca). */
export function caminhoDocumento(nome: string) {
  const doProjeto = `/src/projetos/${projetoAtivo.id}/docs/${nome}`
  return (doProjeto in dosProjetos ? doProjeto : `/docs/${nome}`).replace(/^\//, '')
}
/** Conteúdo do documento em uso. */
export function documento(nome: string): string {
  return dosProjetos[`/src/projetos/${projetoAtivo.id}/docs/${nome}`] ?? daCasca[`/docs/${nome}`] ?? ''
}
