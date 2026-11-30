// Rotas do app do Estudante e as telas do Figma para onde cada interação leva (protótipo do Figma, seção Home).
// Telas sem protótipo ainda abrem a tela "em construção" (./em-construcao.tsx), para a navegação funcionar inteira.
export const rotasEstudante = {
  inicio: '/home-estudante-mobile',
  notificacoes: '/notificacoes',
  configNotificacoes: '/notificacoes/configuracoes',
  desempenho: '/desempenho',
  desempenhoCurso: '/desempenho/curso',
  desempenhoDetalhe: '/desempenho/detalhe',
  desempenhoHabilidade: '/desempenho/habilidade',
  desempenhoRaEnviado: '/desempenho/ra-enviado',
  desempenhoRegime: '/desempenho/regime',
  desempenhoAcompanhamento: '/desempenho/acompanhamento',
  financeiro: '/financeiro',
  perfil: '/perfil',
  requerimentos: '/requerimentos',
  certificados: '/certificados',
  assinaturas: '/assinatura-documentos',
  carteira: '/carteira-transporte',
  identificacao: '/identificacao-estudantil',
  documentos: '/documentos',
  pendencias: '/pendencia-documentacao',
  pesquisas: '/pesquisas-satisfacao',
  quadro: '/quadro-horarios',
  rematricula: '/rematricula',
  ajuda: '/central-ajuda',
  atendimento: '/central-ajuda/atendimento',
  descubra: '/descubra-seu-futuro',
} as const
export type DestinoEstudante = keyof typeof rotasEstudante

// Telas ainda não prototipadas: título, quadro correspondente no Figma (↳ Estudante) e aba ativa da barra inferior.
export const telasEmConstrucao: { id: DestinoEstudante; titulo: string; figma: string; aba?: string }[] = [
  { id: 'financeiro', titulo: 'Financeiro', figma: 'Financeiro - NOVO › Financeiro', aba: 'financeiro' },
  { id: 'perfil', titulo: 'Perfil', figma: 'Perfil › Perfil', aba: 'perfil' },
  { id: 'requerimentos', titulo: 'Requerimentos', figma: 'Requerimento - NOVO › Requerimento' },
  { id: 'certificados', titulo: 'Certificados', figma: 'Certificados › Certificado' },
  { id: 'assinaturas', titulo: 'Assinatura de documentos', figma: 'Assinatura de documentos' },
  { id: 'carteira', titulo: 'Carteira de transporte público', figma: 'Carteira de transporte púbico' },
  { id: 'identificacao', titulo: 'Identificação Estudantil', figma: 'Identificação estudantil' },
  { id: 'documentos', titulo: 'Documentos', figma: 'Documentos › [template] Documentos' },
  { id: 'pendencias', titulo: 'Pendência de Documentação', figma: 'Pendência de Documentação - NOVO' },
  { id: 'pesquisas', titulo: 'Pesquisa de satisfação', figma: 'Pesquisas de satisfação › Pesquisas e Feedback' },
  { id: 'quadro', titulo: 'Quadro de horários', figma: 'Quadro de horários › Quadro de horarios' },
  { id: 'rematricula', titulo: 'Rematrícula', figma: 'Rematricula - NOVO › Rematricula em andamento' },
  { id: 'configNotificacoes', titulo: 'Configurar notificações', figma: 'Notificações › Notificações (configurações)' },
  { id: 'ajuda', titulo: 'Central de ajuda', figma: 'Central de Ajuda - Novo › Central de ajuda - Tópicos' },
  { id: 'atendimento', titulo: 'Atendimento', figma: 'Central de Ajuda - Novo › Central de ajuda - Atendimento' },
]
