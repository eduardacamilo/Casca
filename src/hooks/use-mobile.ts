// O protótipo é desktop por padrão. A casca pode abri-lo no modo mobile (seletor Desktop/Mobile na barra de
// ferramentas), que carrega o iframe com ?mobile=1 numa largura de celular. Nesse modo o menu lateral vira gaveta.
export const modoMobile = typeof location !== 'undefined' && new URLSearchParams(location.search).has('mobile')

export function useIsMobile() {
  return modoMobile
}
