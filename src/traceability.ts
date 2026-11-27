// Registro de rastreabilidade do projeto, consultado pela lateral de Requisitos da Casca. Como src/screens.ts,
// é o ponto de ligação entre a Casca e o projeto: as ferramentas usam só `projectTraceability`.
// O contrato (tipos e derivações) está em src/adapters/traceability.ts.
// Projetos maiores podem separar os dados em arquivos (historias, telas, elementos, fluxos, relacoes, lacunas)
// e apenas montar o objeto aqui. Os elementos aparecem no DOM do protótipo como data-ref="<id>".
//
// Conteúdo abaixo: EXEMPLO da casca para a Página Genérica (/produtos). As HUs reais ficam no projeto.
import type { ProjectTraceability } from '@/adapters/traceability'
import { projetoAtivo } from '@/projetos/registro'

const rastreabilidadeCasca: ProjectTraceability = {
  stories: [
    {
      id: 'HU 1.1',
      key: '1.1',
      title: 'Manter itens de exemplo',
      objective: 'Permitir que a pessoa usuária cadastre, consulte, edite e exclua itens, para manter a lista sempre atualizada.',
      source: 'Exemplo do ProtoShell (substituir pela HU real)',
      items: [
        { ref: '1.1-RF01', kind: 'RF', text: 'O sistema deve listar os itens cadastrados com nome, categoria, responsável e status.' },
        { ref: '1.1-RF02', kind: 'RF', text: 'O sistema deve permitir criar um novo item a partir da lista.' },
        { ref: '1.1-RF03', kind: 'RF', text: 'O sistema deve permitir editar os dados do item selecionado.' },
        { ref: '1.1-RF04', kind: 'RF', text: 'O sistema deve permitir excluir o item selecionado.' },
        { ref: '1.1-RN01', kind: 'RN', text: 'O nome do item é obrigatório.' },
        { ref: '1.1-RN02', kind: 'RN', text: 'A exclusão exige confirmação.' },
        { ref: '1.1-CA01', kind: 'CA', text: 'Sem itens cadastrados, a tela mostra um estado vazio com a ação de criar item.' },
        { ref: '1.1-RNF01', kind: 'RNF', text: 'A lista deve continuar legível com até 200 itens.' },
      ],
    },
  ],
  screens: [
    {
      id: 'produtos',
      path: '/produtos',
      name: 'Exemplo de Página Genérica',
      objective: 'Listar os itens e editar o item selecionado na coluna de detalhes.',
      documentation: [
        {
          title: 'Visão geral',
          topics: [
            { text: 'A lista fica à esquerda e o formulário do item selecionado à direita.', nature: 'implementado', refs: ['1.1-RF01', '1.1-RF03'] },
            { text: 'O primeiro item da lista vem selecionado ao abrir a tela.', nature: 'interpretacao' },
          ],
        },
        {
          title: 'Dados',
          topics: [
            { text: 'Os itens são fictícios e ficam salvos no navegador (src/lib/mock.ts).', nature: 'simulado' },
          ],
        },
      ],
      behavior: {
        actions: [
          { text: 'Criar item pelo botão "Novo item".', nature: 'implementado', refs: ['1.1-RF02'] },
          { text: 'Editar e salvar o item selecionado.', nature: 'implementado', refs: ['1.1-RF03'] },
          { text: 'Excluir o item selecionado, com confirmação.', nature: 'implementado', refs: ['1.1-RF04', '1.1-RN02'] },
        ],
        howItWorks: [
          { text: 'Trocar de item descarta as edições não salvas do formulário.', nature: 'implementado' },
        ],
        rules: [
          { text: 'O nome é obrigatório.', nature: 'visual', refs: ['1.1-RN01'], gap: 'G1' },
        ],
        limitations: [
          { text: 'Não há busca nem paginação na lista.', nature: 'nao-implementado', refs: ['1.1-RNF01'] },
        ],
        prototype: [
          { text: 'O estado "Sem itens" mostra a tela vazia sem apagar os dados.', nature: 'simulado', refs: ['1.1-CA01'] },
        ],
      },
    },
  ],
  elements: [
    { id: 'produtos.novo-item', screen: 'produtos', description: 'Botão "Novo item" no cabeçalho', kind: 'botao' },
    { id: 'produtos.lista', screen: 'produtos', description: 'Lista de itens', kind: 'secao' },
    { id: 'produtos.detalhes', screen: 'produtos', description: 'Formulário de detalhes do item', kind: 'card' },
    { id: 'produtos.excluir', screen: 'produtos', description: 'Botão "Excluir"', kind: 'botao' },
    { id: 'produtos.vazio', screen: 'produtos', description: 'Estado vazio da lista', kind: 'estado', state: 'vazio' },
  ],
  flows: [
    {
      id: 'manter-item',
      name: 'Manter item',
      description: 'Criar, editar e excluir um item de exemplo.',
      steps: [
        { action: 'Clicar em "Novo item"', result: 'Um item em rascunho é criado e selecionado.', screen: 'produtos', elements: ['produtos.novo-item'], refs: ['1.1-RF02'] },
        { action: 'Editar os campos e salvar', result: 'Os dados do item são atualizados na lista.', screen: 'produtos', elements: ['produtos.detalhes'], refs: ['1.1-RF03'], gap: 'G1' },
        { action: 'Clicar em "Excluir"', condition: 'Há um item selecionado', result: 'Após confirmar, o item sai da lista.', screen: 'produtos', elements: ['produtos.excluir'], refs: ['1.1-RF04', '1.1-RN02'] },
      ],
    },
  ],
  relations: [
    { ref: '1.1-RF01', element: 'produtos.lista', status: 'comprovada' },
    { ref: '1.1-RF02', element: 'produtos.novo-item', status: 'comprovada' },
    { ref: '1.1-RF03', element: 'produtos.detalhes', status: 'comprovada' },
    { ref: '1.1-RN01', element: 'produtos.detalhes', status: 'sugerida', note: 'O campo tem marca de obrigatório, mas o protótipo não bloqueia o salvamento.' },
    { ref: '1.1-RF04', element: 'produtos.excluir', status: 'comprovada' },
    { ref: '1.1-RN02', element: 'produtos.excluir', status: 'comprovada' },
    { ref: '1.1-CA01', element: 'produtos.vazio', status: 'comprovada' },
    { ref: '1.1-RNF01', screen: 'produtos', status: 'sugerida', note: 'Vale para a lista inteira; não há elemento específico.' },
  ],
  gaps: [
    {
      id: 'G1',
      kind: 'duvida',
      title: 'Salvar com nome vazio',
      description: 'O protótipo permite salvar o item sem nome.',
      reason: 'Falta decidir se o botão fica desabilitado ou se aparece mensagem de erro no campo.',
      owner: 'design',
      status: 'pendente',
      source: 'Exemplo do ProtoShell',
      refs: ['1.1-RN01'],
      screens: ['produtos'],
      elements: ['produtos.detalhes'],
    },
  ],
  gapsSource: 'src/traceability.ts (exemplo)',
}
// Rastreabilidade do projeto ativo (src/projetos/<id>/dados.ts, campo `rastreabilidade`) somada ao exemplo da casca.
const doProjeto = projetoAtivo.rastreabilidade ?? {}
export const projectTraceability: ProjectTraceability = {
  stories: [...(doProjeto.stories ?? []), ...rastreabilidadeCasca.stories],
  summaries: { ...rastreabilidadeCasca.summaries, ...doProjeto.summaries },
  screens: [...(doProjeto.screens ?? []), ...rastreabilidadeCasca.screens],
  elements: [...(doProjeto.elements ?? []), ...rastreabilidadeCasca.elements],
  flows: [...(doProjeto.flows ?? []), ...rastreabilidadeCasca.flows],
  relations: [...(doProjeto.relations ?? []), ...rastreabilidadeCasca.relations],
  gaps: [...(doProjeto.gaps ?? []), ...(rastreabilidadeCasca.gaps ?? [])],
  gapsSource: doProjeto.gapsSource ?? rastreabilidadeCasca.gapsSource,
}
