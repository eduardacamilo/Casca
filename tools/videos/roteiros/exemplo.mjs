// Vídeo de exemplo: Exemplo de Página Genérica (src/pages/produtos.tsx). Troque fala e ação por um
// roteiro das telas do seu próprio protótipo; o motor desta pasta (narração, cursor, gravação) continua igual.
export default {
  perfil: 'Perfil Exemplo A',
  rota: '/produtos',
  passos: [
    {
      fala: 'Olá! Este é um vídeo de exemplo do ProtoShell, gravado na tela de exemplo genérica do protótipo.',
    },
    {
      fala: 'Cada item de exemplo aparece como um cartão, com categoria e responsável.',
      acao: async (c) => { await c.destacar({ sel: 'button[aria-pressed]', n: 0 }, 1800) },
    },
    {
      fala: 'Ao clicar em um cartão, a coluna da direita mostra o formulário de detalhes do item selecionado.',
      acao: async (c) => { await c.clicar({ sel: 'button[aria-pressed]', n: 1 }); await c.destacar({ sel: 'input', n: 0 }, 1800) },
    },
    {
      fala: 'O botão Novo item, no topo da tela, cria um item de exemplo e já abre o formulário para edição.',
      acao: async (c) => { await c.clicar({ sel: 'button', texto: 'Novo item' }); await c.esperar(800) },
    },
    {
      fala: 'Depois de ajustar os campos, Salvar alterações grava os dados no protótipo.',
      acao: async (c) => { await c.destacar({ sel: 'button', texto: 'Salvar alterações' }, 1800) },
    },
    {
      fala: 'É só isso. Troque este roteiro pelo das telas do seu próprio protótipo. Até a próxima!',
    },
  ],
}
