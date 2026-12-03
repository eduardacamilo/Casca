// SENAI BR: identidade, perfis, jornadas, estados de preview e rastreabilidade do projeto.
// As telas ficam em ./telas.ts (registradas em src/projetos/telas.ts).
import type { DadosProjeto } from '../tipos'

export const senaiBr: DadosProjeto = {
  id: 'senai-br',
  nome: 'SENAI BR',
  descricao: 'Protótipo SENAI BR',
  identidade: {
    appProduct: 'SENAI BR',
    appHost: 'senai.br',
    storageNamespace: 'senai-br',
    rotaInicialCelular: '/',
    apresentacao: { versao: '0.1', situacao: 'Em desenvolvimento' },
  },
  // Sem designSystem: usa o tema neutro da casca (shadcn/ui padrão).
  // Adicione perfis, jornadas e estados conforme o projeto evoluir.
  perfis: [
    { name: 'Usuário Padrão', color: '#E30613', user: { nome: 'Usuário Exemplo', email: 'usuario@senai.br', cargo: 'Visitante' } },
  ],
  jornadas: [],
  estados: { query: [], routes: [] },
}
