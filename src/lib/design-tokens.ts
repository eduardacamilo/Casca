// Cores nomeadas do Design System do projeto ativo (DesignSystemProjeto.coresNomeadas), usadas pela inspeção da casca
// para mostrar o nome do token ao lado do hex (lateral Inspecionar → Propriedades). Tema neutro: nenhuma.
import { designSystemAtivo } from '@/projetos/design-system-neutro'
export type DesignToken = { name: string; value: string }
export const designTokens: DesignToken[] = designSystemAtivo.coresNomeadas ?? []
