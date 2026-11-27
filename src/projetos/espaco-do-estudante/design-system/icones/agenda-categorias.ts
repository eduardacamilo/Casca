// Categorias da Agenda Digital (Figma EducaUI, Icons Agenda Digital): cor do glifo e tom claro do círculo.
export const categoriasAgenda = {
  avisos: { rotulo: 'Avisos', cor: '#3A9A87', claro: '#CEF5ED' },
  alimentacao: { rotulo: 'Alimentação', cor: '#D7641D', claro: '#FFEDE0' },
  banheiro: { rotulo: 'Banheiro', cor: '#6F3FCF', claro: '#EEE4FF' },
  sono: { rotulo: 'Sono', cor: '#C243B5', claro: '#FFE9FC' },
  'atividade-e-avaliacoes': { rotulo: 'Atividade e avaliações', cor: '#27862C', claro: '#D0FFD2' },
  medicamento: { rotulo: 'Medicamento', cor: '#107CD1', claro: '#D6EDFF' },
  'entradas-e-saidas': { rotulo: 'Entradas e saídas', cor: '#C48709', claro: '#FFF6E5' },
  ocorrencias: { rotulo: 'Ocorrências', cor: '#900303', claro: '#FFCACA' },
  cardapio: { rotulo: 'Cardápio', cor: '#AA4607', claro: '#FFEDE0' },
} as const
export type CategoriaAgenda = keyof typeof categoriasAgenda
