# Ferramentas externas de rastreabilidade (exemplo)

Estas ferramentas pertencem à casca de apresentação, fora da navegação do protótipo propriamente dito. Elas consultam as fontes existentes (código do projeto e documentos em `docs/`) e não alteram telas, regras ou dados mockados do protótipo.

Os exemplos abaixo usam o perfil e a tela de exemplo do ProtoShell (**Exemplo de Página Genérica**, `/produtos`). Ao validar um protótipo real, as mesmas ferramentas passam a ler as telas, os perfis e os documentos do seu produto — não é preciso alterar o código delas, só o conteúdo de `docs/` e das telas.

## Restauração da navegação

- A casca guarda, por aba do navegador, a rota completa do protótipo, incluindo parâmetros de seção e filtro, no `sessionStorage`. Recarregar a página restaura essa rota quando o perfil, a jornada e a etapa continuam os mesmos.
- A atualização do código sem nova intenção de navegação preserva a tela atual. Trocar explicitamente de jornada, etapa ou perfil continua abrindo o destino escolhido.

## Entenda o processo

- **Entenda o processo** é um guia animado por fases, com decisões exploráveis e o botão "Ver etapas reais desta fase", que lista as etapas registradas no componente e abre a tela relacionada. Hoje ele traz um **processo de exemplo** de quatro fases (Solicitação, Revisão, Execução e Conclusão) com os perfis do ProtoShell — substitua pelas fases do processo real em `src/trace/process-story.tsx`; o mecanismo (navegação por fases, barra de progresso, decisões e detalhes) continua igual.
- A leitura em Markdown do processo (fases, decisões e tabelas) fica em [`mapa-de-processos.md`](./mapa-de-processos.md); os dois não são gerados um a partir do outro — ao mudar o processo real, atualize ambos.

## Mapa da solução

- **Mapa da solução** é montado automaticamente a partir do projeto: telas (`src/pages`, `src/screens.ts`), perfis (`src/journey/profiles.ts`), jornadas (`src/journeys.ts`) e regras de `docs/fluxo.md`. Nada é cadastrado à mão; o que não dá para comprovar fica como **Inferido** ou **Não definido** — nunca vira fato.
- Mostra nós (telas, jornadas, etapas, entidades, dados, ações, regras, requisitos, atores, integrações) com relações e evidência (arquivo/linha ou documento/seção). Busca e filtros limitam a exploração; selecionar um nó abre suas conexões e, quando existir, a tela relacionada.
- **Sugestões para análise** lista as lacunas encontradas (dado sem origem, ação sem efeito comprovado, regra sem tela associada etc.), por prioridade. **Visão geral** resume a cobertura por tipo de nó.
- A análise lê estaticamente os arquivos do projeto no navegador. Associações por semelhança de texto são inferidas e precisam de revisão; não é um rastreador de dependências completo e não detecta toda alteração automaticamente.

## Malha de Conhecimento

- Sobrepõe, na própria tela do protótipo em execução, os nós do Mapa da solução relacionados à rota atual (dados, entidades, telas de origem e de consumo), sem um painel lateral separado — selecionar um ponto abre as relações diretamente sobre a tela.
- É uma camada experimental e somente leitura: nunca grava nas coleções do protótipo.

## Inspetor e requisitos

- O **Inspetor** reaproveita a seleção de elemento já oferecida pela casca e apresenta perspectivas de Análise, Design e Desenvolvimento para o elemento clicado. Campos sem evidência aparecem como não mapeados/pendentes. Metadados editados no balão do inspetor ficam salvos neste navegador, sem autoria autenticada nem sincronização entre pessoas.
- **Requisitos** lista os itens extraídos de `docs/fluxo.md` (uma entrada por item de lista de cada seção de regra, fora da lista "Fluxos" e das seções "Percurso"/"Pendências"); comentários de revisão ficam salvos neste navegador.
- **Requisitos desta tela** reúne, para a rota atual, as regras ligadas no mapa e as notas de jornadas; requisitos não funcionais só aparecem quando houver registro explícito — a interface informa quando as fontes atuais não contêm nenhum para a tela.
- Anotações e pinos (perguntas e regras marcadas diretamente sobre o protótipo) continuam no Supabase configurado em `src/annotations/store.ts`, com as permissões já documentadas no projeto. Essa persistência não se estende aos metadados do inspetor nem aos comentários de requisitos, que ficam só neste navegador.

## Aderência ao mapa macro

- Compara um conjunto de itens de exemplo (`src/trace/macro-alignment.ts`) com o que está representado no protótipo (jornadas e telas), com status **Conflito**, **Ausente** ou **Parcial** e evidências próprias. É um mecanismo ilustrativo — substitua os itens pelos do seu processo real; cada um pode abrir a etapa de jornada ou a tela relacionada sem sair da comparação.
- A revisão de cada item (confirmado como alinhado, ajustar o projeto, revisar o documento de referência, decisão necessária) fica salva neste navegador.

## Templates de e-mail

- Mostra, ao lado de uma moldura de dispositivo, os textos de referência para os envios previstos nas etapas do processo. É só leitura — não envia e-mails de fato.

## Jornada

Trocar de jornada, etapa ou perfil pela casca (ver `PROJECT.md`) permanece a forma principal de percorrer o protótipo; as ferramentas acima são complementares, para análise e revisão.
