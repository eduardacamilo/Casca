# ProtoShell — Casca de prototipação

Template genérico e reutilizável para iniciar protótipos navegáveis de alta fidelidade em código. A casca (jornadas, perfis, Design System, documentação e anotações) já vem pronta; cada novo projeto clonado do ProtoShell substitui os dados de exemplo, os perfis e as telas pelos do protótipo que está sendo validado.
Dados de exemplo são **fictícios**. Respostas em pt-BR, curtas.

## Stack
Vite + React 19 + TS, Tailwind v4, shadcn/ui **base-nova** (Base UI), React Router **HashRouter**.
- Base UI: use `render={<Link …/>}` em vez de `asChild`; Button com Link precisa `nativeButton={false}`.
- Alias de import `@/` → `src/` (configurado em `vite.config.ts`, `tsconfig.json` e `components.json`); prefira-o a caminhos relativos longos.
- Dev: `npm run dev` (porta 5173; configuração de debug opcional em `.vscode/launch.json`). Repositório: aponte o remoto para o repositório Git do novo projeto e ajuste a branch principal conforme a convenção do time; build, deploy e verificações do pipeline em `docs/deploy.md`.

## Como trabalhar
- Verificar só com `npx tsc -b`. **Não rodar o projeto nem testar no navegador** — nem em lógica arriscada — a menos que peçam explicitamente. Avisar "não testei no navegador".
- Regras de negócio, requisitos e decisões do protótipo específico (o produto sendo prototipado, não a casca) ficam documentadas em `docs/`; `docs/guia-das-fontes.md` explica a organização e a prioridade sugeridas para essas fontes. Mantenha os documentos de domínio atualizados a cada mudança de comportamento — não registre ali detalhes visuais nem nada da casca de jornadas.
- **Push somente quando o usuário pedir explicitamente.** Antes de um push solicitado, buscar e conciliar a branch remota, resolver conflitos e rodar `npx tsc -b`.
- A **casca de jornadas** (`src/journey/journey-shell.tsx`) nunca pode ser removida. Ela abre o protótipo nos modos Desktop e Mobile (botão de celular na barra de ferramentas; o modo Mobile carrega `?frame=1&mobile=1`). Se testar no navegador, fazer pela casca (`/`), não por `?frame=1`.

## Estrutura
- `src/projeto.ts` — identidade do projeto: `appProduct` (nome no cabeçalho e na aba), `appHost` (domínio da barra simulada), `addressPath` (caminho legível na barra) e `storageNamespace` (toda chave do navegador vira `<namespace>:<nome>` via `storageKey()`, de `src/lib/storage-key.ts`; use um valor único por projeto).
- **Modo de apresentação** (`?modo=apresentacao`, botão "Abrir link de apresentação para o cliente" na barra da casca): interface para o cliente com o protótipo, as Jornadas e a barra de etapas (Anterior, Próxima, Explicar na tela), sem ferramentas internas. Versão, situação e senha de demonstração opcional em `apresentacao` (`src/projeto.ts`); a senha **não é segurança**.
- `src/projetos/` — **projetos carregados na casca** (o atual: `espaco-do-estudante`). Cada projeto tem telas, perfis, jornadas, estados, rastreabilidade e identidade próprios; os registros abaixo somam casca + projeto ativo. Ver `src/projetos/README.md`.
- `src/screens.ts` — registro de telas (rota + menu). `hidden` tira do menu; `profiles` limita a quais perfis a tela aparece no menu; `telaCheiaMobile` faz a tela abrir como app no modo Mobile (sem menu lateral nem topo do sistema).
- `src/journeys.ts` — jornadas/fluxos (etapas `path`/`note`/`focus`, perfil por etapa; opcionais `action` = o que fazer, `result` = o que acontece, `availability` = implementado, simulado ou previsto, e `gap` = lacuna; `description` da jornada = objetivo). O painel de Jornadas e o cartão do tour mostram esses campos. `note` vira o texto do Guia; `focus` (seletor CSS ou `text=Texto`) é o que o Guia destaca na tela. `dispositivo: 'mobile' | 'desktop'` faz a casca trocar de modo ao abrir a jornada. **A ordem do array é a ordem dos fluxos** (ordem em que acontecem no protótipo; a casca numera dentro de cada perfil inicial).
- `src/traceability.ts` — rastreabilidade por HU (HUs, telas, elementos `data-ref`, fluxos, relações e lacunas) lida pela lateral Requisitos; contrato em `src/adapters/traceability.ts`. Ver `docs/guia-de-prototipacao.md`, seção 5.
- `screenStates` (em `src/screens.ts`) — estados de preview de cada tela, trocados pelo seletor de estado da barra da casca: por `?status=` na mesma rota (a tela lê com `useScreenStatus()`, de `src/hooks/use-screen-status.ts`) ou por rotas diferentes. Exemplo: Página Genérica com e sem itens.
- `src/journey/profiles.ts` — perfis (nome, cor, usuário do avatar, grupo e caixa/subperfil opcional). Traz um pequeno conjunto de perfis de exemplo para ilustrar grupos e caixas — substitua pelos perfis reais do novo protótipo. Nome do perfil = `Grupo: Caixa` quando houver caixa. Os perfis são mantidos no código-fonte, não pela interface.
- `src/lib/mock.ts` — seeds + `useCollection` (`src/lib/db.ts`, localStorage). Ao mudar o formato de uma coleção, trocar o sufixo de versão da chave (ex.: `'tarefas-v1'` → `'tarefas-v2'`) para descartar dados antigos.
- `src/components/wf/` — DataTable, PageHeader, RowAction, EmptyState etc.
- `src/annotations/` — pinos de anotação, salvos no Supabase (tabela `pins`: leitura, criação e exclusão públicas; edição e reposicionamento no protótipo substituem o registro para respeitar a RLS sem UPDATE).

## Padrões de frontend

As regras de interface, campos, máscaras, filtros, formulários, tabelas, feedback e navegação estão organizadas por tipo em [`docs/padroes-frontend.md`](docs/padroes-frontend.md). Esse é o documento de referência para decisões reutilizáveis de frontend; ao alterar um padrão, atualizar o documento e o componente compartilhado. Os fundamentos visuais estão em [`docs/design-system.md`](docs/design-system.md), e os tokens em uso ficam em `html.ds-educaui` no fim de `src/index.css`.
