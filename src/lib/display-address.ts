// Endereço fictício exibido na barra do navegador simulada da casca (trazido da Casca do Optimiz.ai).
// Converte o caminho interno da tela em /<perfil>/<página>. É só a URL APRESENTADA: as rotas internas,
// o roteador e a comunicação com a casca continuam usando o caminho real.
//
// Regras gerais: minúsculas, sem acentos, sem espaços, hífens quando necessário; sem query nem hash.
// O projeto informa seus perfis (segmento inicial da rota), os prefixos de versão, os segmentos que não aparecem
// e, se quiser, como nomear a página (src/projeto.ts exporta o resultado como `addressPath`).
export type DisplayAddressRules = {
  profiles: string[]
  versions?: string[]
  hiddenSegments?: string[]
  pageName?: (rest: string[]) => string
}
export const plainSegment = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9/-]+/g, '-')
const defaultPageName = (rest: string[]) => (rest.length === 0 ? 'inicio' : rest.join('-'))
// Retorna uma função que converte o caminho, começando por "/" (sem domínio).
export function createDisplayPath({ profiles, versions = [], hiddenSegments = [], pageName = defaultPageName }: DisplayAddressRules) {
  return function displayPath(path: string): string {
    const segments = plainSegment(path.split(/[?#]/)[0]).split('/').filter(Boolean)
    if (versions.includes(segments[0])) segments.shift()
    const profile = segments[0]
    // Fora de um perfil (acesso público, por exemplo): sem perfil na URL.
    if (!profiles.includes(profile)) return `/${segments.join('-')}`
    const rest = segments.slice(1).filter((segment) => !hiddenSegments.includes(segment))
    return `/${profile}/${pageName(rest)}`
  }
}
