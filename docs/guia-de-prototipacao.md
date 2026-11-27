# Guia de prototipação

Regras de arquitetura para qualquer protótipo construído sobre o ProtoShell. Leia este guia antes de escrever código.

## 1. Casca única (zero aninhamento)

O ProtoShell já tem Navbar e Sidebar (`src/layouts/app-shell.tsx`). **É proibido importar ou recriar sidebars, headers ou wrappers de layouts externos.** O protótipo deve usar apenas a área de conteúdo central.

- Uma tela começa em `PageHeader` e termina no último bloco de conteúdo: tabelas, formulários, abas e modais.
- Ao trazer um protótipo de outro projeto, aproveite as regras, os campos e os fluxos. O layout do projeto de origem (barra superior, menu lateral, provedores de modal) fica de fora.
- Itens de menu do projeto de origem que não têm tela no protótipo não entram no menu.

## 2. Navegação nativa

Links e rotas devem ser inseridos **exclusivamente nos arquivos nativos do ProtoShell**:

| O que | Onde |
|---|---|
| Rota e item do menu lateral | `src/screens.ts` |
| Setores e agrupamento do menu | `src/lib/menu.ts` |

Telas que não aparecem no menu (cadastro, detalhe, redirecionamento) são registradas em `src/screens.ts` com `hidden: true`. Nenhuma página cria menu próprio.

## 3. Bibliotecas externas e CSS

O uso de bibliotecas de UI externas é permitido, desde que elas **não sobrescrevam o CSS global da casca de forma destrutiva**.

- Sempre que possível, priorize o Tailwind e o shadcn nativos (`src/components/ui` e `src/components/wf`).
- Alinhe o tema às variáveis globais do `src/index.css` (`--primary`, `--accent`, `--border`, `--ring`, `--sidebar-*` e demais tokens), para manter a consistência visual.
- Não use cores soltas em hexadecimal nas telas. Use os tokens.
- Estilos de uma biblioteca externa não podem alterar elementos da Navbar, da Sidebar nem das demais telas.

## 4. Telas de celular

A casca tem dois modos, escolhidos pelo botão de celular na barra de ferramentas: **Desktop** (padrão) e **Mobile**, que roda o protótipo na tela de um aparelho (aparelho escolhido no dropdown: Android Small 360 × 640, Android Large 360 × 800 (padrão), iPhone SE 375 × 667, iPhone 13 & 14 390 × 844 ou iPhone 14 & 15 Pro Max 430 × 932). Não recrie a casca nem crie telas duplicadas por dispositivo:

- **Telas do sistema** (as mesmas para desktop e celular): use as classes responsivas do Tailwind. No modo mobile o menu lateral vira gaveta automaticamente.
- **Telas exclusivas de celular** (ex.: app do estudante): use `TelaMobile` (`src/components/wf/tela-mobile.tsx`). No modo Desktop ela aparece dentro de uma moldura de celular; no modo Mobile ocupa a tela, sem moldura. Copie `src/pages/exemplo-mobile.tsx` como ponto de partida e registre a rota em `src/screens.ts` com `telaCheiaMobile: true` (no modo Mobile ela abre como app, sem o menu lateral e o topo do sistema). Na jornada, use `dispositivo: 'mobile'` para a casca abrir direto no modo Mobile.

Substitua as telas de exemplo mobile pelas reais, como as demais.

## 5. Rastreabilidade por HU
A lateral **Requisitos** (Análise → Requisitos da tela) lê o registro `src/traceability.ts`, com o contrato em `src/adapters/traceability.ts`:
- **HUs** (`stories`) com itens `<HU>-RF01`, `-RN01`, `-CA01`, `-RNF01`; **telas** (`screens`, mesmo `path` de `src/screens.ts`) com documentação e "o que a tela faz"; **elementos** (`elements`); **fluxos**; **relações** item da HU → elemento ou tela (`comprovada` ou `sugerida`); **lacunas** (`gaps`).
- Cada elemento recebe `data-ref="<id>"` no JSX da tela. Ao escolher uma HU, a casca contorna e numera esses elementos no protótipo; elemento que só aparece num estado (`state`) ganha o botão "Abrir estado".
- Marque a natureza de cada afirmação (`documentado`, `interpretacao`, `implementado`, `simulado`, `visual`, `nao-implementado`, `lacuna`) para não confundir o produto esperado com o protótipo.
- O conteúdo atual é exemplo da Página Genérica (`/produtos`). Troque pelas HUs reais; tela sem registro mostra só as etapas de jornada.
## 6. Casca e projetos
A casca e os projetos ficam separados: tudo o que é do projeto (telas, perfis, jornadas, estados, rastreabilidade e identidade) vive em `src/projetos/<id>/`; o resto de `src/` é a casca, com as telas de exemplo como modelo. O projeto ativo é escolhido no botão **Projeto:**, ao lado de **Perfil:** acima do protótipo, ou por `?projeto=<id>`. Detalhes, criação de projeto novo e o modelo de um repositório por projeto: `src/projetos/README.md`.
- Tela nova de projeto vai para `src/projetos/<id>/telas/` e é registrada em `src/projetos/<id>/telas.ts`, não em `src/screens.ts`.
- Jornadas, perfis e HUs do projeto ficam em `src/projetos/<id>/dados.ts`.
## 7. Substituição

**Sempre substitua as telas de exemplo, nunca as esconda em submenus.**

- Ao iniciar um protótipo, troque as telas de exemplo do ProtoShell pelas telas reais, junto com seus dados mockados e referências (rotas, jornadas, documentos).
- Não deixe telas de exemplo escondidas em submenus ou com `hidden: true` "para depois".
