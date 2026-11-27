export type PinKind = 'requisito' | 'regra' | 'observacao'
export type PinScope = 'elemento' | 'tela' | 'modal'

export type Pin = {
  id: string
  projeto?: string // projeto em que o comentário foi criado (sem ele: o primeiro projeto da lista, anotações antigas)
  screen: string // padrão da rota (ex.: /itens/:id), para valer em todas as instâncias da tela
  selector: string // elemento clicado (só registro; a posição usa px/py)
  scope?: PinScope // ausente em anotações antigas, que continuam sendo de elemento
  context?: string // nome da modal quando a anotação não aponta para um elemento
  x: number // posição relativa dentro do elemento (0–1)
  y: number
  px?: number // posição na página (px) — é o que posiciona o pino
  py?: number
  kind: PinKind
  text: string
  author?: string // nome digitado por quem anotou
  createdAt: string
  editedAt?: string
}

export const kinds: Record<PinKind, { label: string; color: string }> = {
  requisito: { label: 'Requisito', color: 'bg-blue-600' },
  regra: { label: 'Regra', color: 'bg-violet-600' },
  observacao: { label: 'Observação', color: 'bg-amber-500' },
}

export type Mode = 'add' | 'inspect' | 'components' | 'view' | 'off'
export type PinAnchor = Pick<Pin, 'selector' | 'x' | 'y' | 'px' | 'py'>
export type PinMoveResult = { src: 'protoshell-shell'; type: 'pin-move-result'; id: string; error?: string }
export type InspectCard = { origin?: string; rule?: string; screens?: { title: string; path: string }[]; evidence?: string[]; unknown?: string[] }

// Mensagens entre casca (shell) e protótipo (iframe).
export type ToFrame = { src: 'protoshell-shell'; profile: string; mode: Mode; pins: (Pin & { n: number })[]; active: string | null; highlights?: { label: string; lacuna: boolean }[]; inspectCards?: Record<string, InspectCard>; inspectTarget?: { path: string; label: string } | null; inspectShortcutEnabled?: boolean; componentTarget?: { kind: 'library' | 'project'; id: string } | null; traceTargets?: TraceTargets | null }
// Elementos ligados à HU selecionada na lateral de Requisitos (data-ref no DOM do protótipo); `active` recebe destaque forte.
export type TraceTargets = { items: { id: string; label: string }[]; active: string | null }
export type ToShell =
  | { src: 'protoshell-frame'; type: 'route'; path: string; screen: string }
  | { src: 'protoshell-frame'; type: 'pick'; selector: string; x: number; y: number; px: number; py: number }
  | { src: 'protoshell-frame'; type: 'orphans'; ids: string[] }
  | { src: 'protoshell-frame'; type: 'select'; id: string }
  | { src: 'protoshell-frame'; type: 'dismiss-pin' }
  | { src: 'protoshell-frame'; type: 'pin-move'; id: string; screen: string; anchor: PinAnchor }
  | { src: 'protoshell-frame'; type: 'inspect'; selector: string; label: string; tag: string; text: string; path: string; auto?: InspectCard; styles?: import('./element-styles').ElementStyles }
  | { src: 'protoshell-frame'; type: 'inspect-open-screen'; path: string; label: string }
  | { src: 'protoshell-frame'; type: 'inspect-toggle' }
  | { src: 'protoshell-frame'; type: 'component-select'; kind: 'library' | 'project'; id: string }
  | { src: 'protoshell-frame'; type: 'switch-dr'; profile: string; path: string }
  | { src: 'protoshell-frame'; type: 'cancel' }
