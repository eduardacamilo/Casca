// Plataforma Habilita: identidade, perfis, jornadas, estados de preview e rastreabilidade do projeto.
// As telas ficam em ./telas.ts (registradas em src/projetos/telas.ts).
import type { DadosProjeto } from '../tipos'

export const plataformaHabilita: DadosProjeto = {
  id: 'plataforma-habilita',
  nome: 'Plataforma Habilita',
  descricao: 'Protótipo Plataforma Habilita',
  identidade: {
    appProduct: 'Plataforma Habilita',
    appHost: 'habilita.app',
    storageNamespace: 'plataforma-habilita',
    rotaInicialCelular: '/',
    apresentacao: { versao: '0.1', situacao: 'Em desenvolvimento' },
  },
  // Sem designSystem: usa o tema neutro da casca (shadcn/ui padrão).
  // Adicione perfis, jornadas e estados conforme o projeto evoluir.
  perfis: [
    { name: 'Usuário Padrão', color: '#6366F1', user: { nome: 'Usuário Exemplo', email: 'usuario@habilita.app', cargo: 'Visitante' } },
  ],
  jornadas: [],
  estados: { query: [], routes: [] },
}
