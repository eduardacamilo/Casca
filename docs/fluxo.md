# Regras do fluxo — exemplo

Registro das regras de negócio do protótipo e do percurso decidido. Atualizar a cada decisão nova (sem detalhes visuais nem da casca). A leitura da sequência fica em [`mapa-de-processos.md`](./mapa-de-processos.md); para contexto consolidado de entidades, relacionamentos e divergências, consulte [`nucleo-sistema.md`](./nucleo-sistema.md). Este arquivo continua sendo o registro detalhado das regras e decisões datadas.

**Este arquivo é um exemplo de formato, claramente fictício.** Ao iniciar um protótipo real a partir do ProtoShell, substitua os fluxos, perfis e regras abaixo pelos do seu produto, mantendo a mesma estrutura (fluxos numerados, perfis, regras por seção, "Pendências" e "Percurso") — a casca e as ferramentas de análise descritas em [`ferramentas-rastreabilidade.md`](./ferramentas-rastreabilidade.md) leem este documento por essas seções.

## Fluxos (na ordem em que acontecem no sistema)
0. **Acesso à casca** (Geral) — perfil padrão/visitante; só consulta a tela de exemplo, sem autenticação.
1. **Criação do item de exemplo** (Perfil Exemplo A) — Exemplo de Página Genérica → Novo item → item criado como Rascunho.
2. **Revisão do item** (Perfil Exemplo B: Caixa 1) — abre o item em Rascunho e decide se ele segue para execução ou volta com um motivo.
3. **Execução do item** (Perfil Exemplo B: Caixa 2) — marca o item Em revisão enquanto realiza o trabalho descrito.
4. **Conclusão** (Administrador) — confere o item executado e marca como Publicado, encerrando o processo.

Novos fluxos entram nesta lista na posição em que acontecem (e na mesma ordem em `src/journeys.ts`).

## Perfis
Perfis de exemplo deste protótipo, cadastrados em `src/journey/profiles.ts`: **Geral**, **Perfil Exemplo A**, **Perfil Exemplo B** (com as caixas **Caixa 1** e **Caixa 2**) e **Administrador**. Nome do perfil = `Grupo: Caixa` quando houver caixa (ex.: `Perfil Exemplo B: Caixa 1`).
- **Geral** — perfil padrão/visitante, sem caixa; só consulta.
- **Perfil Exemplo A** — cria o item de exemplo e inicia o processo.
- **Perfil Exemplo B: Caixa 1** — revisa o item antes de liberar a execução.
- **Perfil Exemplo B: Caixa 2** — executa o trabalho descrito pelo item aprovado.
- **Administrador** — confere e publica o item; também administra o cadastro de exemplo.

## Item de exemplo (ciclo de vida)
- Um **item de exemplo** (`src/lib/mock.ts`, coleção `itens-exemplo-v1`) tem nome, categoria, responsável, status e uma descrição opcional.
- **Status**: **Rascunho** (criado pelo Perfil Exemplo A) → **Em revisão** (aprovado pela Caixa 1 e em execução pela Caixa 2) → **Publicado** (confirmado pelo Administrador). A revisão também pode devolver o item para **Rascunho**, com um motivo.
- Qualquer perfil consulta a lista de itens na tela de exemplo; a regra de que só o perfil responsável por cada etapa altera o status correspondente é descritiva — a tela de exemplo não implementa essa trava de acesso.
- Excluir um item exige confirmação e está disponível para qualquer item na tela de exemplo.

## Pendências
- **Motivo da devolução**: hipótese a confirmar — se o motivo da revisão que devolve o item para Rascunho deve ser um campo obrigatório ou permanecer de preenchimento livre.
- **Papel do Administrador**: a definir se o Administrador também poderia criar itens diretamente, sem passar pela etapa de Solicitação.
- Pendência de exemplo: este bloco mostra o formato esperado (frases curtas, claramente marcadas como hipótese, a confirmar, a definir ou pendência) — substitua pelos pontos em aberto reais do seu protótipo.

## Percurso (histórico de decisões)
- 2026-01-12 — **Exemplo de entrada do percurso:** registre aqui, por ordem cronológica, cada decisão nova sobre o protótipo (data e um resumo curto). As decisões mais recentes prevalecem sobre as anteriores.
- 2026-01-05 — **Criação do fluxo de exemplo:** fluxo inicial (Solicitação → Revisão → Execução → Conclusão) definido para ilustrar o formato deste documento no ProtoShell.
