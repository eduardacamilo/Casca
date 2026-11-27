// Tema neutro da casca: usado quando o projeto ativo não declara Design System (ex.: "Somente a casca").
// É o tema padrão do shadcn/ui definido em :root e .dark de src/index.css, sem classe extra no <html>.
import type { DesignSystemProjeto } from './tipos'
import { projetoAtivo } from './registro'

export const designSystemNeutro: DesignSystemProjeto = {
  nome: 'Tema neutro (shadcn/ui)',
  fonte: 'Geist',
  descricao: 'Tema padrão do shadcn/ui, sem identidade de marca. Serve de base para começar um projeto novo antes de ele ter o próprio Design System.',
  documentacao: 'docs/design-system.md',
  base: 'shadcn/ui, com primitivas Base UI, Tailwind CSS e ícones Material Symbols',
  referencias: [
    { rotulo: 'shadcn/ui · catálogo de componentes', url: 'https://ui.shadcn.com/' },
    { rotulo: 'Base UI · primitivas', url: 'https://base-ui.com/' },
    { rotulo: 'Tailwind CSS · estilos', url: 'https://tailwindcss.com/' },
    { rotulo: 'Material Symbols · ícones', url: 'https://fonts.google.com/icons' },
  ],
  tokens: [
    { name: '--primary', use: 'Ação principal' },
    { name: '--primary-foreground', use: 'Texto sobre a ação principal' },
    { name: '--secondary', use: 'Ação secundária' },
    { name: '--accent', use: 'Destaque suave' },
    { name: '--foreground', use: 'Texto principal' },
    { name: '--muted-foreground', use: 'Texto de apoio' },
    { name: '--destructive', use: 'Ação destrutiva' },
    { name: '--border', use: 'Bordas e divisores' },
    { name: '--ring', use: 'Anel de foco' },
    { name: '--background', use: 'Superfície base' },
  ],
}

/** Design System em uso: o do projeto ativo ou, sem ele, o tema neutro. */
export const designSystemAtivo: DesignSystemProjeto = projetoAtivo.designSystem ?? designSystemNeutro
