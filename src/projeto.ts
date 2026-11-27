import { createDisplayPath } from '@/lib/display-address'

// Identidade do projeto carregado na casca. Ao iniciar um novo protótipo a partir do ProtoShell, troque estes valores.
// Fica num arquivo sem dependências de telas (src/screens.ts reexporta), para poder ser usado em qualquer módulo.

// Nome do produto: aparece no cabeçalho da casca e no título da aba do navegador.
export const appProduct = 'ProtoShell'

// Domínio fictício mostrado na barra do navegador simulada da casca.
export const appHost = 'protoshell.app'

// Namespace do armazenamento do navegador (localStorage/sessionStorage): toda chave vira "<namespace>:<nome>"
// (ver src/lib/storage-key.ts). Use um valor único por projeto: projetos diferentes rodando no mesmo endereço
// (ex.: localhost:5173) não compartilham dados nem preferências.
export const storageNamespace = 'protoshell'

// Caminho legível na barra simulada (ex.: /produtos?status=vazio → /produtos). `profiles` lista os segmentos iniciais
// de rota que são perfis (ex.: ['aluno', 'professor'] mostra /aluno/inicio); `hiddenSegments` some da URL.
export const addressPath = createDisplayPath({ profiles: [] })

// Tela que abre quando o site é acessado de um celular de verdade (protótipo em tela cheia, sem a casca).
export const rotaInicialCelular = '/'

// Modo de apresentação para o cliente (?modo=apresentacao; botão "Abrir link de apresentação" na barra da casca).
// versao e situacao aparecem numa pílula do topo. senhaHash (opcional): SHA-256, em hexadecimal, da senha de
// demonstração; sem ele a apresentação abre direto. Para gerar: no console do navegador,
//   crypto.subtle.digest('SHA-256', new TextEncoder().encode('minha-senha')).then(b => console.log([...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('')))
// A senha NÃO é segurança: roda no navegador (ver src/journey/presentation-mode.ts).
export const apresentacao: { versao?: string; situacao?: string; senhaHash?: string } = {
  versao: '0.1',
  situacao: 'Em validação',
}
