# Mapa de processos (exemplo)

Leitura em Markdown da sequência, das decisões e dos ramos principais do processo deste protótipo — um complemento às regras detalhadas de [`fluxo.md`](./fluxo.md); este arquivo não cria uma segunda versão dessas regras. Na casca, a aba **Entenda o processo** mostra uma história guiada equivalente (hoje com um processo de exemplo próprio, em `src/trace/process-story.tsx`); os dois não são gerados um a partir do outro — ao adaptar o processo real, atualize ambos.

**Escopo:** processo representado neste protótipo. Uma rota no mapa identifica uma tela relacionada, mas não comprova que a ação, a integração ou a autorização funciona em produção.

**Este arquivo é um exemplo de formato, claramente fictício.** Ao iniciar um protótipo real a partir do ProtoShell, substitua as fases, as etapas e as tabelas abaixo pelas do processo do seu produto, mantendo a mesma estrutura (fases numeradas, tabela de etapas e tabela de decisões) para a casca continuar exibindo o documento do mesmo jeito.

## Fases do processo

O processo de exemplo conecta quatro fases, nos mesmos perfis cadastrados em `src/journey/profiles.ts`:

1. **Solicitação:** o Perfil Exemplo A cria o item de exemplo com os dados básicos (nome, categoria, responsável). Situação inicial: **Rascunho**.
2. **Revisão:** o Perfil Exemplo B: Caixa 1 abre o item e decide se ele segue para execução ou volta para ajuste, com um motivo.
3. **Execução:** o Perfil Exemplo B: Caixa 2 realiza o trabalho descrito pelo item aprovado e marca o item como **Em revisão**.
4. **Conclusão:** o Administrador confere o item executado e marca como **Publicado**, encerrando o processo.

### Etapas e telas relacionadas

| Etapa no mapa | Tela relacionada | Ação representada |
|---|---|---|
| Criar item de exemplo | `Exemplo de Página Genérica` (`/produtos`) | Perfil Exemplo A preenche nome, categoria e responsável e salva o item como Rascunho. |
| Revisar item de exemplo | `Exemplo de Página Genérica` (`/produtos`) | Perfil Exemplo B: Caixa 1 abre o item e decide se ele avança ou volta para ajuste. |
| Executar item de exemplo | `Exemplo de Página Genérica` (`/produtos`) | Perfil Exemplo B: Caixa 2 realiza o trabalho e atualiza o status do item. |
| Publicar item de exemplo | `Exemplo de Página Genérica` (`/produtos`) | Administrador confere o item executado e marca como Publicado. |

### Decisões e ramos já registrados

| Decisão | Saída registrada | Próximo nó/rota no mapa |
|---|---|---|
| Revisão aprova o item? | devolvido / aprovado | volta para Rascunho (`/produtos`) / segue para Execução (`/produtos`) |

A mesma rota (`/produtos`) em todos os ramos mostra que este protótipo de exemplo ilustra todas as fases numa única tela de exemplo. Ao substituir pelo processo real, relacione cada etapa à tela correspondente do seu protótipo — não invente telas ou estados que não existam nele.

## Manutenção

- Quando mudar sequência, participante, decisão, ramo ou rota do processo real, atualize este resumo e, se ela também representar esse processo, a história guiada da casca (`src/trace/process-story.tsx`).
- Quando mudar uma regra de negócio, atualize [`docs/fluxo.md`](./fluxo.md) e registre a decisão no "Percurso"; depois ajuste este mapa, se necessário.
- Para ações e limites por ator, consulte [`atores-e-permissoes.md`](./atores-e-permissoes.md). Para entidades e relações, consulte [`nucleo-sistema.md`](./nucleo-sistema.md).
