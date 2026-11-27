# Núcleo do sistema (exemplo)

Memória consolidada das regras de negócio, processos, entidades e relações do protótipo. Este documento oferece o panorama do domínio para entender o sistema e preparar análises; não substitui as fontes detalhadas nem transforma hipótese em regra aprovada. É exibido na casca em **Base de conhecimento → Guia das fontes → Núcleo do sistema**.

**Revisado em:** exemplo — registre aqui a data da última revisão do seu protótipo real.
**Escopo:** conteúdo de exemplo, claramente fictício. Ao iniciar um protótipo real a partir do ProtoShell, substitua o panorama abaixo pelo do seu produto, mantendo as mesmas seções (participantes, entidades, processo, regras por domínio e pendências).

## Escopo e fontes

Este arquivo resume participantes, relações, processo e divergências do protótipo. A ordem das fontes, os critérios de evidência e as orientações de manutenção ficam no [Guia das fontes](./guia-das-fontes.md). Para regras específicas e decisões datadas, consulte [`fluxo.md`](./fluxo.md). Hipóteses e pendências não se tornam regras por constarem deste resumo.

## Participantes e papéis

- **Geral:** perfil padrão/visitante da casca, sem caixa; só consulta.
- **Perfil Exemplo A:** cria o item de exemplo e inicia o processo (fase Solicitação).
- **Perfil Exemplo B:** tem duas caixas (subperfis). **Caixa 1** revisa o item antes de liberar a execução; **Caixa 2** executa o trabalho descrito pelo item aprovado.
- **Administrador:** confere e publica o item, encerrando o processo; também administra o cadastro de exemplo.

Fonte detalhada: [`fluxo.md` — Perfis](./fluxo.md#perfis).

## Entidades e relações de negócio

```text
Item de exemplo (coleção "itens-exemplo-v1", src/lib/mock.ts)
  └─ nome, categoria, responsável, status, descrição (opcional)
       └─ Status: Rascunho → Em revisão → Publicado
```

- **Item de exemplo:** única entidade deste protótipo de exemplo, mockada em `src/lib/mock.ts` e exibida em `src/pages/produtos.tsx`. Ao descrever um protótipo real, substitua este bloco pela hierarquia das entidades do seu domínio, no mesmo formato (um bloco de texto com a relação principal entre elas).

## Processo ponta a ponta

A sequência, as decisões e os ramos principais do processo de exemplo estão em [Mapa de processos](./mapa-de-processos.md). Regras detalhadas e decisões datadas permanecem em [`fluxo.md`](./fluxo.md).

## Regras centrais por domínio

### Ciclo de vida do item de exemplo

- Todo item novo começa como **Rascunho**, criado pelo Perfil Exemplo A.
- A revisão (Perfil Exemplo B: Caixa 1) decide se o item segue para execução ou volta para **Rascunho**, com um motivo.
- A execução (Perfil Exemplo B: Caixa 2) marca o item como **Em revisão** enquanto o trabalho é feito.
- O Administrador publica o item (**Publicado**), encerrando o processo.
- Qualquer perfil pode consultar a lista de itens na tela de exemplo; a tela não impõe quem altera cada status — isso é uma regra descritiva deste documento, não uma trava implementada no protótipo de exemplo.

## Como usar o núcleo para inferir aderência

- Uma hipótese deve citar **documento ou item do núcleo + seção**, **etapa/decisão** do processo e **tela/rota** encontrada no protótipo. Mostre o nome da tela e a situação/ação concreta, não só o caminho de código.
- Se uma fonte antiga contradiz `fluxo.md`, a inferência deve apontar a divergência e perguntar qual versão prevalece; não deve elevar confiança só por repetição textual entre documentos.
- Confiança é uma estimativa heurística, não probabilidade validada. Mais fontes podem revelar discrepâncias e diminuir a aderência calculada; não aumentar percentuais por volume de informação.
- Decisões confirmadas atualizam apenas o registro de rastreabilidade, a menos que o usuário peça explicitamente alteração do produto e seus impactos sejam apresentados antes.

## Decisões pendentes e hipóteses

Consultar a lista completa em [`fluxo.md` — Pendências](./fluxo.md#pendências). Este exemplo não traz pendências reais — ao substituir pelo protótipo do seu produto, registre aqui os pontos ainda não fechados e as hipóteses em aberto que valem para todo o núcleo (pendências específicas de uma regra ficam só em `fluxo.md`).
