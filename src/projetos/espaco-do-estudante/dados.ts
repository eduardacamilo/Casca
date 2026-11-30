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
    // Estudante: um subperfil por tipo de curso; cada um aplica o tema de cor do curso (Figma "Cores - Perfis").
    // 'Estudante' (Padrão) é o nome usado nas jornadas.
    { name: 'Estudante', grupo: 'Estudante', caixa: 'Padrão', color: '#1932D4', user: { nome: 'Talya Fernandes', email: 'talya.fernandes@example.com', cargo: 'Matrícula 123321' } },
    { name: 'Estudante: Aprendizagem Industrial', grupo: 'Estudante', caixa: 'Aprendizagem Industrial', tema: 'aprendizagem', color: '#D7641D', user: { nome: 'Talya Fernandes', email: 'talya.fernandes@example.com', cargo: 'Matrícula 123321' } },
    { name: 'Estudante: Cursos Profissionais', grupo: 'Estudante', caixa: 'Cursos Profissionais', tema: 'profissionais', color: '#6F3FCF', user: { nome: 'Talya Fernandes', email: 'talya.fernandes@example.com', cargo: 'Matrícula 123321' } },
    { name: 'Estudante: Uni Senai', grupo: 'Estudante', caixa: 'Uni Senai', tema: 'unisenai', color: '#005CA9', user: { nome: 'Talya Fernandes', email: 'talya.fernandes@example.com', cargo: 'Matrícula 123321' } },
    { name: 'Estudante: Técnico', grupo: 'Estudante', caixa: 'Técnico', tema: 'tecnico', color: '#3A9A87', user: { nome: 'Talya Fernandes', email: 'talya.fernandes@example.com', cargo: 'Matrícula 123321' } },
    { name: 'Estudante: Educação Cooperativa', grupo: 'Estudante', caixa: 'Educação Cooperativa', tema: 'cooperativa', color: '#107CD1', user: { nome: 'Talya Fernandes', email: 'talya.fernandes@example.com', cargo: 'Matrícula 123321' } },
    // Responsável: acompanha os dependentes (tema Responsável).
    { name: 'Responsável', grupo: 'Responsável', tema: 'responsavel', color: '#1A9278', user: { nome: 'Marina Fernandes', email: 'marina.fernandes@example.com', cargo: 'Responsável' } },
  ],
  jornadas: [
    {
      id: 'descubra-seu-futuro',
      title: 'Estudante novo: descubra seu futuro',
      description: 'Teste de interesses que recomenda cursos com desconto (Figma ↳ Estudante, Home: Perguntas).',
      profile: 'Estudante',
      dispositivo: 'mobile',
      steps: [
        { title: 'Banner na Home', path: '/home-estudante-mobile', profile: 'Estudante', note: 'No seletor de estado da casca, escolha "Estudante novo": o banner de desconto aparece no lugar das Notas.', action: 'Toque no banner "Descubra as possibilidades do seu futuro".', result: 'Abre o teste de interesses.', availability: 'simulado' },
        { title: 'Teste e cursos recomendados', path: '/descubra-seu-futuro', profile: 'Estudante', note: 'Início, 3 perguntas, análise automática (1 s) e cursos recomendados por área, com as animações de tela do protótipo do Figma.', action: 'Responda as perguntas e toque em Voltar nos resultados.', result: 'A Home passa a mostrar "Oportunidades de Aprendizado"; "Refazer teste" volta à 1ª pergunta.', availability: 'simulado' },
      ],
    },
    {
      id: 'desempenho',
      title: 'Desempenho do estudante',
      description: 'Boletim, notas, frequência e programas por tipo de curso (Figma ↳ Estudante, seção Desempenho). Em construção por fases: docs/plano-desempenho.md.',
      profile: 'Estudante',
      dispositivo: 'mobile',
      steps: [
        { title: 'Lista de cursos', path: '/desempenho', profile: 'Estudante', note: 'Filtro de situação e um cartão por curso (técnico, ensino médio, jovem aprendiz, graduação).', action: 'Toque num curso.', result: 'Abre o desempenho do curso, entrando pela direita.', availability: 'simulado' },
        { title: 'Desempenho do curso', path: '/desempenho/curso?curso=tecnico', profile: 'Estudante', note: 'Cabeçalho com os dados do curso e abas; seletor de período e "Baixar boletim do período". No seletor de estado, escolha o programa do ensino médio ou os cenários sem cartão.', action: 'Troque de aba e escolha um período.', result: 'A pílula mostra o período escolhido.', availability: 'simulado' },
      ],
    },
    {
      id: 'home-estudante-mobile',
      title: 'Home do Estudante',
      profile: 'Estudante',
      dispositivo: 'mobile',
      steps: [
        { title: 'Notificações', path: '/notificacoes', profile: 'Estudante', note: 'Abas Pendências, Avisos e Notícias (Figma ↳ Estudante, Notificações). Toque num aviso ou numa notícia para abrir o detalhe em folha.', action: 'Troque de aba e abra um aviso.', result: 'O aviso abre numa folha e fica marcado como lido.', availability: 'simulado' },
        { title: 'Home no celular', path: '/home-estudante-mobile', profile: 'Estudante', note: 'Tela de teste reproduzida do Figma (Espaço do Estudante - EducaUI, Home - Main): cabeçalho azul com busca e atalhos, quadro de horário, acessos, notas e blog, com barra de navegação inferior de 5 itens.' },
      ],
    },
  ],
  // Estados de preview das telas do projeto (seletor de estado da casca; ver src/screens.ts)
  estados: {
    query: [
      { entity: 'home do estudante', path: '/home-estudante-mobile', options: [{ value: 'com-notas', label: 'Com notas e destaques' }, { value: 'sem-notas', label: 'Estudante novo (sem notas, banner de curso)' }, { value: 'pos-teste', label: 'Depois do teste (oportunidades de aprendizado)' }] },
      { entity: 'notificações', path: '/notificacoes', options: [{ value: 'com-itens', label: 'Com notificações' }, { value: 'vazio', label: 'Sem notificações (estados vazios)' }] },
      { entity: 'desempenho', path: '/desempenho', options: [{ value: 'todos', label: 'Todos os cursos' }, { value: 'graduacao', label: 'Só graduação' }, { value: 'jovem-aprendiz', label: 'Só jovem aprendiz' }] },
      { entity: 'desempenho do curso', path: '/desempenho/curso', options: [{ value: 'padrao', label: 'Padrão' }, { value: 'boletim-indices', label: 'Boletim com IA e IAA (especificações)' }, { value: 'notas-vazio', label: 'Notas: folha sem notas' }, { value: 'aluno-conceito', label: 'Notas: aluno conceito (avaliação e habilidades)' }, { value: 'frequencia-inicial', label: 'Frequência: antes de filtrar' }, { value: 'frequencia-por-uc', label: 'Frequência por unidade curricular' }, { value: 'ra', label: 'Ensino médio: RA (recomposição)' }, { value: 'ra-vazio', label: 'Ensino médio: RA sem habilidades' }, { value: 'pei', label: 'Ensino médio: PEI' }, { value: 'regime', label: 'Ensino médio: Regime Domiciliar' }, { value: 'acompanhamento', label: 'Ensino médio: Acompanhamento pedagógico' }, { value: 'indice', label: 'Graduação: Índice Acadêmico' }, { value: 'competencia', label: 'Avaliação por competência' }] },
    ],
  },
  // rastreabilidade: { stories: [], ... },      HUs, telas, elementos, fluxos e lacunas (ver src/traceability.ts)
}
