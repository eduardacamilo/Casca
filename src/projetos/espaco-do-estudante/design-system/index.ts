// Design System do Espaço do Estudante: EducaUI (Figma "EducaUI - Design System", coleção M3, Light e Dark).
// Os estilos ficam em ./educaui.css (classe ds-educaui no <html> do protótipo) e os ícones próprios em ./icones.
// A vitrine da casca (menu Design System) lê estes dados. Documentação completa: ../docs/design-system.md.
import type { DesignSystemProjeto } from '../../tipos'
import { coresFigmaEducaUI } from './cores-figma'

export const educaUI: DesignSystemProjeto = {
  nome: 'EducaUI',
  classe: 'ds-educaui',
  figma: 'https://www.figma.com/design/qmgrSQPA0ZvIhykZNkmYm8/EducaUI---Design-System',
  fonte: 'Roboto',
  descricao: 'Material 3 adaptado para SESI/SENAI: tokens Light e Dark, botões em pílula, campos com contorno Outline Variant, ícones Material Symbols e ícones próprios do arquivo.',
  documentacao: 'src/projetos/espaco-do-estudante/docs/design-system.md',
  base: 'Material 3 (componentes e diretrizes em m3.material.io), adaptado no Figma EducaUI, com ícones Material Symbols',
  referencias: [
    { rotulo: 'Material 3 · componentes', url: 'https://m3.material.io/components' },
    { rotulo: 'Material Symbols · ícones', url: 'https://fonts.google.com/icons' },
    { rotulo: 'Figma · EducaUI', url: 'https://www.figma.com/design/qmgrSQPA0ZvIhykZNkmYm8/EducaUI---Design-System' },
  ],
  tokens: [
    { name: '--primary', use: 'Ação principal (Schemes/Primary)' },
    { name: '--primary-foreground', use: 'Texto sobre a ação principal (On Primary)' },
    { name: '--secondary', use: 'Contorno de ação secundária (On Surface)' },
    { name: '--secondary-foreground', use: 'Texto de ação secundária' },
    { name: '--accent', use: 'Destaque suave (Primary Fixed)' },
    { name: '--accent-foreground', use: 'Texto sobre destaque (Primary Container)' },
    { name: '--foreground', use: 'Texto principal (On Surface)' },
    { name: '--muted-foreground', use: 'Texto de apoio (Outline)' },
    { name: '--destructive', use: 'Alerta destrutivo (Feedback/Error)' },
    { name: '--border', use: 'Borda de cartões e divisores (Outline Variant)' },
    { name: '--ring', use: 'Anel de foco (Primary Fixed Dim)' },
    { name: '--background', use: 'Superfície base do tema' },
  ],
  escalas: [
    { nome: 'Azul (primária)', tons: ['#E1E7F8', '#C0C6FE', '#98A4FF', '#5166FF', '#3449E6', '#1932D4', '#0D2ACF', '#001EB8', '#00117D', '#000533'] },
    { nome: 'Erro', tons: ['#FFEBEB', '#FFCACA', '#FF9090', '#FF6262', '#F63333', '#D41F1F', '#B20F0F', '#900303', '#6E0000', '#4C0000'] },
    { nome: 'Sucesso', tons: ['#D0FFD2', '#ADFFB0', '#86F78B', '#6DDA72', '#57BD5B', '#43A047', '#27862C', '#256829', '#1D5620', '#154617'] },
    { nome: 'Atenção (âmbar)', tons: ['#FFEDE0', '#FFD4B9', '#FFB689', '#FF9959', '#EE7326', '#D7641D', '#AA4607', '#883400', '#562201', '#401901'] },
    { nome: 'Aqua', tons: ['#EFFFFB', '#CEF5ED', '#7CF2D8', '#60E6CA', '#3FCAAC', '#29AD91', '#3A9A87', '#1A9278', '#0A6954', '#01382C'] },
    { nome: 'Neutros (cinza frio)', tons: ['#F8FAFC', '#F2F4F6', '#D9DBDC', '#ABAAB4', '#8B8B97', '#757687', '#444655', '#3A3B43', '#242429', '#15161F'] },
  ],
  tipografia: [
    ['display-lg', '57 / 64'], ['display-md', '45 / 52'], ['display-sm', '36 / 44'],
    ['headline-lg', '32 / 40'], ['headline-md', '28 / 36'], ['headline-sm', '24 / 32'],
    ['title-lg', '22 / 28'], ['title-md', '16 / 24'], ['title-sm', '14 / 20'],
    ['body-lg', '16 / 24'], ['body-md', '14 / 20'], ['body-sm', '12 / 16'],
    ['label-xl', '16 / 20'], ['label-lg', '14 / 20'], ['label-md', '12 / 16'], ['label-sm', '11 / 16'],
  ],
  raios: [{ rotulo: 'Card', valor: '12 px' }, { rotulo: 'Campo', valor: '8 px' }, { rotulo: 'Botão e tag', valor: 'pílula' }],
  coresNomeadas: coresFigmaEducaUI,
  // Figma "Cores - Perfis": cor principal por tipo de curso (estilos em ./educaui.css, bloco de temas)
  temas: [
    { nome: 'Padrão', cor: '#1932D4' },
    { id: 'aprendizagem', nome: 'Aprendizagem Industrial', cor: '#D7641D' },
    { id: 'profissionais', nome: 'Cursos Profissionais', cor: '#5F4F9C' },
    { id: 'unisenai', nome: 'Uni Senai', cor: '#005CA9' },
    { id: 'tecnico', nome: 'Técnico', cor: '#3A9A87' },
    { id: 'cooperativa', nome: 'Educação Cooperativa', cor: '#107CD1' },
    { id: 'responsavel', nome: 'Responsável', cor: '#1A9278' },
  ],
}
