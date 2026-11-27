import { createDisplayPath } from '@/lib/display-address'
import { projetoAtivo } from '@/projetos/registro'

// Identidade do projeto carregado na casca, lida do projeto ativo (src/projetos/registro.ts; cada projeto define a sua
// em src/projetos/<id>/dados.ts). Fica num arquivo sem dependências de telas, para poder ser usado em qualquer módulo.
const identidade = projetoAtivo.identidade

// Nome do produto: aparece no cabeçalho da casca e no título da aba do navegador.
export const appProduct = identidade.appProduct

// Domínio fictício mostrado na barra do navegador simulada da casca.
export const appHost = identidade.appHost

// Namespace do armazenamento do navegador (localStorage/sessionStorage): toda chave vira "<namespace>:<nome>"
// (ver src/lib/storage-key.ts). Use um valor único por projeto: projetos diferentes rodando no mesmo endereço
// (ex.: localhost:5173) não compartilham dados nem preferências.
export const storageNamespace = identidade.storageNamespace

// Caminho legível na barra simulada (ex.: /produtos?status=vazio → /produtos). `profiles` lista os segmentos iniciais
// de rota que são perfis (ex.: ['aluno', 'professor'] mostra /aluno/inicio); `hiddenSegments` some da URL.
export const addressPath = createDisplayPath({ profiles: identidade.perfisNaUrl ?? [] })

// Tela que abre quando o site é acessado de um celular de verdade (protótipo em tela cheia, sem a casca).
export const rotaInicialCelular = identidade.rotaInicialCelular

// Modo de apresentação para o cliente (?modo=apresentacao; botão "Abrir link de apresentação" na barra da casca).
// versao e situacao aparecem numa pílula do topo. senhaHash (opcional): SHA-256, em hexadecimal, da senha de
// demonstração; sem ele a apresentação abre direto. Para gerar: no console do navegador,
//   crypto.subtle.digest('SHA-256', new TextEncoder().encode('minha-senha')).then(b => console.log([...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('')))
// A senha NÃO é segurança: roda no navegador (ver src/journey/presentation-mode.ts).
export const apresentacao = identidade.apresentacao
export { projetoAtivo, opcoesProjeto, trocarProjeto } from '@/projetos/registro'
