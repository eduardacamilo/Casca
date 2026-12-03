// Design System do SENAI BR
// Fonte: Open Sans | Cores: Primary (laranja #E84910), Secondary (azul #164194)
// Os estilos ficam em ./senai-br.css (classe ds-senai-br no <html> do protótipo).
// A vitrine da casca (menu Design System) lê estes dados.
import type { DesignSystemProjeto } from '../../tipos'
import { coresFigmaSenaiBr } from './cores-figma'

export const designSystemSenaiBr: DesignSystemProjeto = {
  nome: 'SENAI BR Design System',
  classe: 'ds-senai-br',
  figma: '', // Adicione o link do Figma quando disponível
  fonte: 'Open Sans',
  descricao: 'Design System institucional SENAI Brasil. Cores primárias em laranja (#E84910) e secundárias em azul (#164194). Tipografia Open Sans com escala responsiva.',
  documentacao: 'src/projetos/senai-br/docs/design-system.md',
  base: 'Sistema próprio SENAI BR, com tokens de cor, tipografia e espaçamento padronizados',
  referencias: [
    { rotulo: 'Google Fonts · Open Sans', url: 'https://fonts.google.com/specimen/Open+Sans' },
  ],
  tokens: [
    { name: '--primary', use: 'Cor principal da marca (Primary 600 - Laranja #E84910)' },
    { name: '--primary-foreground', use: 'Texto sobre fundo primário (branco)' },
    { name: '--secondary', use: 'Cor secundária para destaques (Azul)' },
    { name: '--secondary-foreground', use: 'Texto sobre fundo secundário' },
    { name: '--brand-text', use: 'Cor do texto institucional (Secondary 900 - #164194)' },
    { name: '--brand-accent', use: 'Cor de destaque da marca (Primary 600)' },
    { name: '--foreground', use: 'Texto principal (Neutral 950)' },
    { name: '--muted-foreground', use: 'Texto de apoio (Neutral 500)' },
    { name: '--destructive', use: 'Alerta destrutivo (Danger 600 - #E31A1A)' },
    { name: '--border', use: 'Borda padrão (Neutral 200)' },
    { name: '--ring', use: 'Anel de foco (Primary 500)' },
    { name: '--background', use: 'Fundo base (branco no light, escuro no dark)' },
    { name: '--radius', use: 'Raio padrão de bordas (8px)' },
  ],
  escalas: [
    { nome: 'Primary (Laranja)', tons: ['#FFF6ED', '#FEEAD6', '#FDD1AB', '#FBB076', '#F8833F', '#F5631A', '#E84910', '#BF340F', '#982B14', '#7A2614', '#421008'] },
    { nome: 'Secondary (Azul)', tons: ['#EEF7FF', '#D8EDFF', '#BAE0FF', '#8BCFFF', '#54B2FF', '#2D90FF', '#1670FA', '#0F59E6', '#1348BA', '#164194', '#122859'] },
    { nome: 'Neutral', tons: ['#FFFFFF', '#F5F5F5', '#E4E8E9', '#D4D7D9', '#B0B5B9', '#8A9095', '#6D7378', '#565B5F', '#464A4D', '#3D4448', '#22272A'] },
    { nome: 'Danger', tons: ['#FEF2F2', '#FEE2E2', '#FECACA', '#FCA5A5', '#F87171', '#EF4444', '#E31A1A', '#B91C1C', '#991B1B', '#7F1D1D'] },
    { nome: 'Success', tons: ['#ECFDF5', '#D1FAE5', '#A7F3D0', '#6EE7B7', '#34D399', '#10B981', '#059669', '#008257', '#065F46', '#064E3B'] },
  ],
  tipografia: [
    ['headline-4xl', '60 / 78'],
    ['headline-xxxl', '48 / 64'],
    ['headline-xxl', '34 / 48'],
    ['title-xl', '24 / 34'],
    ['title-l', '20 / 30'],
    ['body-m', '18 / 28'],
    ['body-s', '16 / 24'],
    ['body-xs', '14 / 20'],
    ['label-m', '12 / 18'],
    ['label-s', '10 / 14'],
  ],
  raios: [
    { rotulo: 'None', valor: '0px' },
    { rotulo: '4XS', valor: '2px' },
    { rotulo: 'XXXS', valor: '4px' },
    { rotulo: 'XXS (padrão)', valor: '8px' },
    { rotulo: 'XS', valor: '12px' },
    { rotulo: 'S', valor: '16px' },
    { rotulo: 'M', valor: '24px' },
    { rotulo: 'Full', valor: '9999px' },
  ],
  coresNomeadas: coresFigmaSenaiBr,
}
