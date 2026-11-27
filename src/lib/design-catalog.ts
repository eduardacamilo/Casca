// Inventário dos arquivos de componentes usados pelo protótipo.
// Os ids também são âncoras da página do Design System.
export const designSections = [
  { id: 'fundamentos', title: 'Fundamentos', description: 'Marca, tipografia, cores e superfícies', items: [] },
  { id: 'ui-acoes', title: 'Ações e identidade', description: 'Componentes da biblioteca visual', items: ['button', 'badge', 'card', 'avatar'] },
  { id: 'ui-formularios', title: 'Formulários', description: 'Componentes da biblioteca visual', items: ['input', 'textarea', 'label', 'checkbox', 'switch', 'radio-group', 'select'] },
  { id: 'ui-navegacao', title: 'Navegação', description: 'Componentes da biblioteca visual', items: ['tabs', 'breadcrumb', 'dropdown-menu', 'pagination', 'scroll-area', 'sidebar'] },
  { id: 'ui-feedback', title: 'Feedback e camadas', description: 'Componentes da biblioteca visual', items: ['alert', 'dialog', 'sheet', 'tooltip', 'sonner', 'progress', 'skeleton'] },
  { id: 'ui-estrutura', title: 'Estrutura', description: 'Componentes da biblioteca visual', items: ['table', 'separator'] },
  { id: 'wf-dados', title: 'Dados do projeto', description: 'Componentes próprios em src/components/wf', items: ['data-table', 'stat-card', 'dash', 'copia-texto'] },
  { id: 'wf-fluxo', title: 'Fluxos do projeto', description: 'Componentes próprios em src/components/wf', items: ['page-header', 'section-card', 'mensagem-balao', 'mensagem-status', 'download-menu', 'attach-field', 'seletor-data', 'documento-item', 'confirm-dialog', 'busca-rapida'] },
  { id: 'wf-suporte', title: 'Estados e apoio', description: 'Componentes próprios em src/components/wf', items: ['empty-state', 'carregando', 'erro', 'placeholder', 'annotations', 'required', 'menu-recolher'] },
] as const

export const libraryCount = designSections.filter((section) => section.id.startsWith('ui-')).reduce((n, section) => n + section.items.length, 0)
export const projectCount = designSections.filter((section) => section.id.startsWith('wf-')).reduce((n, section) => n + section.items.length, 0)
