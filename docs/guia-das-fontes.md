# Guia das fontes do ProtoShell

**Comece aqui para saber onde procurar.** Este guia organiza os documentos do projeto e a prioridade entre eles; não repete regras de negócio. Ele é exibido na casca em **Base de conhecimento → Guia das fontes**. A opção **Arquivos Markdown** permite consultar todos os `.md` do projeto. As telas são somente leitura e mostram o conteúdo versionado no repositório.

## Papel de cada documento

| Documento | Use para |
|---|---|
| [`PROJECT.md`](../PROJECT.md) | Instruções de trabalho, estrutura do código e publicação. [`AGENTS.md`](../AGENTS.md) direciona os assistentes a ele. |
| [`README.md`](../README.md) | Apresentação breve e início rápido do protótipo. Não mantém regras de negócio nem padrões de implementação. |
| [`docs/fluxo.md`](./fluxo.md) | Regras de negócio detalhadas, pendências e decisões datadas em “Percurso”. As decisões explícitas mais recentes prevalecem; as demais descrições acompanham o protótipo em validação. |
| [`docs/nucleo-sistema.md`](./nucleo-sistema.md) | Panorama consolidado de participantes, entidades, relações, processo e divergências. É um índice de contexto, não uma segunda versão das regras detalhadas. |
| [`docs/mapa-de-processos.md`](./mapa-de-processos.md) | Leitura das oito fases, decisões e ramos principais. Nós, raias, arestas e rotas detalhados ficam em `src/lib/processo.ts`. |
| [`docs/atores-e-permissoes.md`](./atores-e-permissoes.md) | Matriz de ações previstas, acesso observado no protótipo e limites por ator. Ler junto com `fluxo.md`. |
| [`docs/padroes-frontend.md`](./padroes-frontend.md) | Padrões reutilizáveis de tela, formulário, componentes e interação. |
| [`docs/design-system.md`](./design-system.md) | Onde fica o Design System de cada projeto e o tema neutro da casca. O EducaUI (Espaço do Estudante) está em `src/projetos/espaco-do-estudante/docs/design-system.md`. Os tokens aplicados ficam em `html.ds-educaui` em `src/index.css`. |
| [`docs/ferramentas-rastreabilidade.md`](./ferramentas-rastreabilidade.md) | Funcionamento e limites das ferramentas de análise da casca. |
| [`docs/deploy.md`](./deploy.md) | Repositórios, build, verificações e publicação. |

## Prioridade ao interpretar o sistema

1. Siga as decisões explícitas mais recentes do usuário, registradas no “Percurso” de `docs/fluxo.md`; elas prevalecem sobre versões anteriores e devem ser refletidas no protótipo.
2. Para regras ainda em validação, use o protótipo atual como referência de trabalho. Confira telas, componentes e dados mockados para descrever o comportamento que o cliente está avaliando.
3. Consulte `docs/fluxo.md` para regras detalhadas, decisões datadas e pontos em aberto. Use `docs/nucleo-sistema.md` para localizar conceitos e relações.
4. Para atores e acesso, consulte também `docs/atores-e-permissoes.md`. A matriz descreve os controles da interface, não comprova autorização implementada.
5. Consulte `docs/mapa-de-processos.md` para a leitura da sequência e `src/lib/processo.ts` para os nós, participantes, ramos e rotas modelados. O mapa não comprova que todos os ramos funcionam.
6. Trate o mapa da solução histórico como visão inicial e fonte de hipóteses, sem fazê-lo prevalecer sobre decisões posteriores.

Uma diferença entre o protótipo e um texto anterior não é, por si só, um erro do protótipo. Registre o comportamento atual como referência de trabalho e preserve a decisão anterior como contexto. Se houver decisão explícita recente incompatível, identifique o ponto para correção. O protótipo não prova integração real, autorização de servidor ou operação em produção.

## Leitura e manutenção

- Para responder sobre um conceito do domínio (entidade, status ou regra do protótipo em validação), localize-o no núcleo, confira o comportamento no protótipo e consulte as decisões no “Percurso” de `fluxo.md`. Informe ator, condição, ação, resultado e ramos alternativos.
- Distinga **decisão já tomada**, **comportamento atual do protótipo**, **hipótese** e **ponto em validação**.
- Uma decisão nova ou mudança de comportamento atualiza a regra e acrescenta uma entrada datada ao “Percurso” de `docs/fluxo.md`. Atualize `docs/nucleo-sistema.md` quando mudar uma relação central, `docs/atores-e-permissoes.md` quando mudar ator ou limite de acesso, e `src/lib/processo.ts` com `docs/mapa-de-processos.md` quando mudar sequência, participante ou ramo.
- Altere este guia quando mudar a estrutura ou a prioridade das fontes. Mudanças apenas visuais da casca não são regras de fluxo.
- Não trate dados fictícios do protótipo como fatos operacionais nem converta uma dúvida ou inferência em decisão aprovada.
