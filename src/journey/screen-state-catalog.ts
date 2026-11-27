import { useMemo } from 'react'
import { screens, screenStates } from '@/screens'
import { findScreenState, rotaDaTela } from './screen-state-match'

export type ScreenState = {
  entity: string
  value: string
  options: { value: string; label: string; path: string }[]
}
// Estados de preview de uma tela: as variações vêm de `screenStates`, em src/screens.ts (por rota diferente ou por
// ?status= na mesma rota). O seletor da barra da casca (src/components/wf/screen-state-select.tsx) troca entre elas
// sem alterar os dados. A tela lê o estado com useScreenStatus() (src/hooks/use-screen-status.ts).
export function useScreenState(path: string, _profile?: string): ScreenState | null {
  return useMemo(() => findScreenState(path, rotaDaTela(path.split('?')[0], screens.map((s) => s.path)), screenStates), [path])
}
