import { rotaInicialCelular } from '@/projeto'

// Em celular de verdade, a raiz do site abre o protótipo em tela cheia (modo mobile), trazido da Casca do Optimiz.ai:
// a casca é um ambiente de apresentação para computador e, na tela do celular, mostraria tudo encolhido.
// Só vale para aparelho de toque com tela pequena; janela estreita no computador continua com a casca.
// `?casca` mantém a casca no celular. Um link de "Abrir protótipo" (?largura=) abre a mesma tela, em tela cheia.
export function openPrototypeOnPhone() {
  const query = new URLSearchParams(location.search)
  if (['frame', 'design', 'casca'].some((key) => query.has(key))) return false
  const celular = matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) <= 767
  if (!celular) return false
  const path = query.has('largura') && location.hash.startsWith('#/') ? location.hash.slice(1) : rotaInicialCelular
  const perfil = query.get('perfil')
  location.replace(`${location.pathname}?frame=1&mobile=1${perfil ? `&perfil=${encodeURIComponent(perfil)}` : ''}#${path}`)
  return true
}

// O protótipo está rodando num aparelho de toque de verdade (não na simulação da casca)?
// Nesse caso não se desenham a barra de status, o indicador de início e o teclado simulados: o aparelho tem os seus.
export const aparelhoReal = typeof window !== 'undefined' && matchMedia('(pointer: coarse)').matches && window.parent === window
