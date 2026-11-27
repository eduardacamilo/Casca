# ProtoShell

Casca (shell) genérica e reutilizável para prototipação de alta fidelidade em código — o ponto de partida para novos protótipos navegáveis da empresa. Ao iniciar um projeto a partir do ProtoShell, a infraestrutura da casca (jornadas, Design System, documentação e anotações) já vem pronta; falta só anexar a história, subir as telas e os dados do protótipo específico.

O versionamento é feito via Git, com uma branch por funcionalidade/história. O repositório é a fonte única de verdade para o handoff de design para desenvolvimento: fluxos, dados de exemplo e telas ficam documentados e navegáveis direto no protótipo.

Os dados são fictícios e ficam no navegador; as anotações da casca usam Supabase. O protótipo não representa uma operação de produção.

## Comece por aqui

- [PROJECT.md](PROJECT.md): instruções de trabalho, stack e estrutura do código. Agentes de IA começam por [AGENTS.md](AGENTS.md).
- [Guia das fontes](docs/guia-das-fontes.md): papel e prioridade de cada documento Markdown do projeto.
- [Padrões de frontend](docs/padroes-frontend.md) e [Design System](docs/design-system.md): interface do protótipo.
- [Deploy e qualidade](docs/deploy.md): repositórios, build, verificações e publicação.

Ao começar um novo protótipo a partir do ProtoShell, documente as regras de negócio, os atores e os processos do produto específico em `docs/`, seguindo a organização sugerida no Guia das fontes. O menu **Base de conhecimento** da casca permite consultar esses arquivos Markdown em modo de leitura; alterações nos documentos são feitas no repositório.

## Como Prototipar
**Leitura obrigatória:** leia o [Guia de prototipação](docs/guia-de-prototipacao.md) antes de iniciar qualquer código. Ele define as regras de arquitetura do ProtoShell: casca única (sem recriar Navbar ou Sidebar), navegação apenas nos arquivos nativos (`src/screens.ts` e `src/lib/menu.ts`), uso de bibliotecas externas e CSS alinhado ao `src/index.css`, e substituição (nunca ocultação) das telas de exemplo.
## Início rápido

```bash
npm install
npm run dev
```

O projeto usa Vite, React 19, TypeScript, Tailwind v4, shadcn/ui com Base UI e React Router com `HashRouter`. O protótipo roda dentro da casca de jornadas, que serve à apresentação e validação das telas.

## Onde está o código

| Caminho | Papel |
|---|---|
| `src/journey/` e `src/journeys.ts` | Casca, perfis e jornadas de validação |
| `src/screens.ts` | Registro de telas e menu do protótipo |
| `src/pages/` | Telas do protótipo |
| `src/components/wf/` e `src/components/ui/` | Componentes de interface |
| `src/lib/mock.ts` e `src/lib/db.ts` | Dados fictícios e persistência local |
| `src/annotations/` | Anotações compartilhadas da casca |
