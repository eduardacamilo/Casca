// Espaço do Estudante: identidade, perfis, jornadas, estados de preview e rastreabilidade do projeto.
// As telas ficam em ./telas.ts (registradas em src/projetos/telas.ts). Figma de referência:
// "Espaço do Estudante - EducaUI" (telas) e "EducaUI - Design System" (componentes, aplicado pela casca).
import type { DadosProjeto } from '../tipos'
import { educaUI } from './design-system'

export const espacoDoEstudante: DadosProjeto = {
  id: 'espaco-do-estudante',
  nome: 'Espaço do Estudante',
  descricao: 'App e portal do estudante SESI/SENAI',
  identidade: {
    appProduct: 'Espaço do Estudante',
    appHost: 'espacodoestudante.app',
    storageNamespace: 'espaco-do-estudante',
    rotaInicialCelular: '/home-estudante-mobile',
    apresentacao: { versao: '0.1', situacao: 'Em validação' },
  },
  designSystem: educaUI,
  perfis: [
    // Estudante: usa o app do estudante no celular (jornada abre no modo Mobile).
    { name: 'Estudante', grupo: 'Estudante', color: '#1932D4', user: { nome: 'Talya Fernandes', email: 'talya.fernandes@example.com', cargo: 'Matrícula 123321' } },
  ],
  jornadas: [
    {
      id: 'home-estudante-mobile',
      title: 'Home do Estudante',
      profile: 'Estudante',
      dispositivo: 'mobile',
      steps: [
        { title: 'Home no celular', path: '/home-estudante-mobile', profile: 'Estudante', note: 'Tela de teste reproduzida do Figma (Espaço do Estudante - EducaUI, Home - Main): cabeçalho azul com busca e atalhos, quadro de horário, acessos, notas e blog, com barra de navegação inferior de 5 itens.' },
      ],
    },
  ],
  // estados: { query: [], routes: [] },        estados de preview das telas do projeto (ver src/screens.ts)
  // rastreabilidade: { stories: [], ... },      HUs, telas, elementos, fluxos e lacunas (ver src/traceability.ts)
}
