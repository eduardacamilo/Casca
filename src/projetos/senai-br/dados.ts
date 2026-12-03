// SENAI BR: identidade, perfis, jornadas, estados de preview e rastreabilidade do projeto.
// As telas ficam em ./telas.ts (registradas em src/projetos/telas.ts).
import type { DadosProjeto } from '../tipos'
import { designSystemSenaiBr } from './design-system'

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
  designSystem: designSystemSenaiBr,
  perfis: [
    { name: 'Usuário Padrão', color: '#E84910', user: { nome: 'Usuário Exemplo', email: 'usuario@senai.br', cargo: 'Visitante' } },
  ],
  jornadas: [],
  estados: { query: [], routes: [] },
}
