import { useLocation } from 'react-router-dom'

// Estado da tela escolhido no seletor da casca, lido do endereço (ex.: #/produtos?status=vazio).
// A tela só simula o estado (em memória): não altera os dados. As opções ficam em `screenStates`, em src/screens.ts.
export function useScreenStatus() {
  return new URLSearchParams(useLocation().search).get('status') ?? ''
}
