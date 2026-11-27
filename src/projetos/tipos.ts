// Contrato entre a casca e um projeto. Cada projeto fica em src/projetos/<id>/ e se registra em
// src/projetos/registro.ts (dados leves) e src/projetos/telas.ts (telas, que importam páginas).
// Ver src/projetos/README.md.
import type { ComponentType } from 'react'
import type { LucideIcon } from '@/components/icons'
import type { ScreenStateRegistry } from '@/journey/screen-state-match'
import type { Journey } from '@/journeys'
import type { ProfileDef } from '@/journey/profiles'
import type { ProjectTraceability } from '@/adapters/traceability'

// Tela registrada: vira rota do protótipo e item de menu.
export type Screen = {
  path: string
  title: string
  group: 'Telas' | 'Sistema'
  icon: LucideIcon
  component: ComponentType
  hidden?: boolean // rota existe mas não aparece no menu (ex.: detalhe)
  profiles?: string[] // perfis que veem no menu; sem isso, todos veem
  data?: string[] // coleções (src/lib/mock.ts, sem versão) que "Restaurar dados desta tela" apaga
  telaCheiaMobile?: boolean // no modo Mobile da casca, abre como app (sem o menu lateral e o topo do sistema)
}

export type IdentidadeProjeto = {
  /** Nome do produto: cabeçalho da casca e título da aba do navegador. */
  appProduct: string
  /** Domínio fictício mostrado na barra do navegador simulada. */
  appHost: string
  /** Namespace do armazenamento do navegador: cada projeto guarda seus dados e preferências separados. */
  storageNamespace: string
  /** Segmentos iniciais de rota que são perfis (ex.: ['aluno'] mostra /aluno/inicio na barra simulada). */
  perfisNaUrl?: string[]
  /** Tela que abre quando o site é acessado de um celular de verdade. */
  rotaInicialCelular: string
  /** Pílula de versão/situação e senha de demonstração do modo de apresentação (ver src/journey/presentation-mode.ts). */
  apresentacao: { versao?: string; situacao?: string; senhaHash?: string }
}

/**
 * Design System do projeto. `classe` vai no <html> do protótipo e ativa os estilos do projeto (CSS registrado em
 * src/projetos/estilos.ts, com todas as regras sob essa classe). Os valores dos tokens são lidos do CSS na vitrine.
 */
export type DesignSystemProjeto = {
  nome: string
  classe?: string
  figma?: string
  fonte: string
  descricao: string
  documentacao?: string
  /** Base de componentes do Design System, em uma frase (vitrine → Configuração do tema). */
  base: string
  /** Links de referência mostrados no topo da vitrine. */
  referencias: { rotulo: string; url: string }[]
  tokens: { name: string; use: string }[]
  escalas?: { nome: string; tons: string[] }[]
  tipografia?: [string, string][]
  raios?: { rotulo: string; valor: string }[]
  /** Variações de cor (data-tema no <html>), escolhidas pelo perfil (ProfileDef.tema). Sem id = tema padrão. */
  temas?: { id?: string; nome: string; cor: string }[]
  /** Cores com o nome do Figma, para a inspeção mostrar o token ao lado do hex. */
  coresNomeadas?: { name: string; value: string }[]
}

/** Dados do projeto sem telas: podem ser lidos por qualquer módulo sem importar páginas. */
export type DadosProjeto = {
  id: string
  nome: string
  descricao?: string
  identidade: IdentidadeProjeto
  /** Sem Design System, o protótipo usa o tema neutro da casca (shadcn/ui padrão). */
  designSystem?: DesignSystemProjeto
  perfis?: ProfileDef[]
  jornadas?: Journey[]
  estados?: Partial<ScreenStateRegistry>
  rastreabilidade?: Partial<ProjectTraceability>
}
