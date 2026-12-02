# Plano de implementação — Pesquisas de satisfação (Pesquisas e Feedback)

Figma: "Espaço do Estudante - EducaUI", seção **Pesquisas de satisfação** (nó `96862:7338`). Objetivo: telas idênticas ao
Figma, com a navegação do protótipo. Hoje `/pesquisas-satisfacao` abre a tela "em construção"; o menu Mais opções da Home
e as configurações de Notificações já levam até ela (rota `pesquisas` em `telas/rotas-estudante.ts`).

## 1. Mapa do fluxo (quadros do Figma)

| Quadro | Conteúdo | Leva a |
|---|---|---|
| **Pesquisas e Feedback** `7339` (lista; componente `[template]` `7531` Type=Default) | fundo #F2F4F6; Voltar; cabeçalho de destaque (ícone de balão com "?", "Pesquisas e Feedback", "Ajude a melhorar a qualidade dos nossos cursos e serviços através de pesquisas."); filtro **Todas matrículas ▾**; grupos com título Bold: **Pesquisa de Entrada** (Psicologia - Graduação, 10/05/2025 a 30/08/2025, Aguardando), **Pesquisa de Saida** (Administração de empresas - Graduação, 10/06/2025 a 30/08/2025, Em andamento), **Feedback sobre Serviços** (Pesquisa de satisfação SENAI, {data} a {data}, Aguardando · Pesquisa de satisfação SESI, 08/02/2025 a 30/02/2025, Concluído, com a faixa "Temos respostas pra você!" e o contador 02) | Voltar → Home (o Figma usa "sai pela esquerda"); Todas matrículas → menu `7629`; Psicologia → Pesquisa de Entrada `7429`; SENAI → Pesquisa de satisfação `7340`; "Temos respostas pra você!" → Resposta ao feedback `7639` (todos entram pela direita) |
| **Dropdown matrícula** `7629` | menu com rádio: Todas as matrículas · 1141766 Técnico em Desenvolvimento de Sistemas · 123123 Ensino Médio | filtra a lista (sem reação no Figma) |
| **Pesquisa de satisfação SENAI** `7340` (passo 1, "Em rascunho") · `7361` (mesmo passo, "Salvando...") | topo branco: Voltar, título "Pesquisa de satisfação SENAI" (cortado) e a situação do rascunho à direita; "Atendimento e infraestrutura" (22/28); bloco com barra lateral: **Atendimento SESI SENAI** / "Qual sei nível de satisfação em relação..."; 3 perguntas com escala de emojis (Novo_7_Reposta_Interação_Feedback: Muito insatisfeito, Insatisfeito, Neutro, Satisfeito, Muito satisfeito, Resposta8, Não se aplica; o escolhido fica colorido e a faixa de baixo fica verde com o nome da resposta; antes: faixa azul clara "Selecione um valor"); barra inferior fixa ([local] Botton bar pesquisa): voltar (desativado no início), barra de progresso rosa (0/25/50/75/100%) e próximo | Voltar → lista (sai pela direita); emoji → marca a resposta; próximo → passo 2 `7383` |
| **Pesquisa de satisfação SENAI** `7383` (passo 2, 1570 de altura) | "Atendimento e infraestrutura" / **Complementar**; perguntas com rádio: "Como você classifica a qualidade desse curso?" (Abaixo / Dentro / Acima do esperado) com o campo "Detalhe sua resposta" (0/300); "Você se sente preparado para o ENEM / Vestibulares?" (Pouco / Preparado / Muito); "Seus pais/responsáveis costumam participar das reuniões?" (5 opções); "Você considera que houve melhorias…" (Sim / Não); a mesma pergunta com campo de texto; barra inferior com o progresso cheio | voltar da barra → passo 1 `7340`; próximo → diálogo "Enviar feedback" `7633` (seta no Figma); Voltar → lista |
| **Pesquisa de Entrada** `7429` (1486 de altura, "Em rascunho") | "Psicologia - Graduação" / **Perguntas complementares**; "Qual sua idade" (Abaixo de 18 / 18 a 20 / 21 a 24 anos); "Qual a sua nacionalidade?" (com as opções Pouco preparado / Preparado / Muito preparado, copiadas de outra pergunta); as mesmas perguntas de reuniões, melhorias e texto do passo 2; barra inferior | Voltar → lista; próximo → (sem destino; ver pontos) |
| **Enviar feedback** `7633` | "Você confirma o envio das suas respostas para a pesquisa?"; **Enviar** (cheio) e **Cancelar** (contorno, texto vermelho) | Enviar → Conclusão `7457` (entra pela direita); Cancelar → lista (Figma: navega para a lista) |
| **Conclusão** `7457` | ilustração grande (lista com checks e pessoa), "Obrigada pelo feedback!", "Sua resposta foi enviada!", cartão cinza "Pesquisas e Feedback" com Data 15/10/2024 e Hora 15:00 horas (Responsável André Luiz Pereira, oculto), **Sair** (contorno) | Sair → lista (sai pela direita) |
| **Resposta ao feedback** `7639` | topo com Voltar e "Pesquisa de satisfação SESI"; cartões das respostas (Card_Info_Details_Feedback, aberto/fechado com a seta): André Henrique Carlos de Souza · Colaborador(a) · 05/07/2025 (aberto: texto e o anexo **Resultados** 100 KB) e Luísa Fernandes de Moura · 02/07/2025 (fechado) | seta/cartão → abre e fecha (troca de variante); Voltar → lista; anexo → `10472` (folha "Período" do Desempenho, ligação errada no Figma) |
| **Estados vazios** (componente `7531`: Type=Empty `7550`, Type=Empty All `7572`) | grupo sem pesquisa: linha branca com emoji 😑 "Sem pesquisas disponíveis"; lista inteira vazia: ilustração e "Nenhuma pesquisa disponível" | — |
| **Especificações** `7648` / `7610` | lista com o aviso laranja "**A pesquisa de satisfação do responsável é diferente do dependente.** Caso ambas estejam disponíveis, cada uma deverá ser respondida separadamente." (perfil Responsável) | — |
| Etiquetas "Início", "Pesq. de satisfação", "Pesq. de entrada", "Concluído Feedback", "Resposta ao Feedback" | anotações do Figma | não implementar |

Camadas ocultas não entram (Responsável na Conclusão, listas "Unidades/Período" copiadas do Requerimento no componente).

## 2. Componentes

Reaproveitar: `CabecalhoTela`, `BarraTopoApp` (com ação à direita), `Etiqueta` (aviso / info / positivo), `AvisoInfo`
(aviso do Responsável), `FolhaModal`/menu, `DialogoCentral` (Enviar feedback), `CampoTextoLongo`/Textarea com contador,
rádio do EducaUI, `Emoji` (ícones do EducaUI), `CartaoArquivo`/anexo, ilustrações (vazio e conclusão), transições.

Novos em `design-system/componentes/pesquisas.tsx` (com vitrine):
- `CartaoPesquisa` (Card_Action_Date_Status): título, período, situação e a faixa "Temos respostas pra você!" com contador.
- `GrupoPesquisas` (título + cartões, ou a linha "Sem pesquisas disponíveis").
- `PerguntaEmojis` (Novo_7_Reposta_Interação_Feedback: 7 respostas, faixa "Selecione um valor" / resposta em verde).
- `PerguntaOpcoes` (rádio + campo de detalhe opcional com 0/300).
- `BarraPesquisa` ([local] Botton bar pesquisa: voltar, progresso 0–100%, próximo).
- `CartaoRespostaFeedback` (Card_Info_Details_Feedback aberto/fechado, com anexo).
- `ConclusaoPesquisa` (ilustração, título, cartão de data e hora, Sair) e o seletor de matrícula.

## 3. Rotas, estados e dados

- `/pesquisas-satisfacao` (lista, filtro de matrícula), `/pesquisas-satisfacao/responder?pesquisa=…` (passos da pesquisa),
  `/pesquisas-satisfacao/concluida` e `/pesquisas-satisfacao/respostas?pesquisa=…`.
- Dados em `telas/pesquisas/dados.ts`; respostas ficam guardadas enquanto o protótipo está aberto (rascunho); enviar muda a
  pesquisa para Concluído.
- Estados de preview: com pesquisas × grupo sem pesquisa (Type=Empty) × nenhuma pesquisa (Empty All).
- Substituir a entrada `pesquisas` em `telas/em-construcao`; registrar em `telas.ts`, jornada, `fluxo.md`, vitrine e
  `design-system.md`.

## 4. Fases

1. (feita) **Lista** (cabeçalho, filtro de matrícula, grupos, cartões, estados vazios, aviso do Responsável).
2. (feita) **Responder** (Pesquisa de satisfação em 2 passos e Pesquisa de Entrada: emojis, rádios, texto, barra de progresso,
   rascunho "Em rascunho / Salvando..."), **Enviar feedback** e **Conclusão**.
3. (feita) **Resposta ao feedback** (cartões abrir/fechar e anexo).

## 5. Pontos para decidir

1. **Voltar da lista**: o Figma sai "pela esquerda" (as outras áreas saem pela direita). Uso o mesmo das outras áreas?
2. **Filtro "Todas matrículas"**: o menu não tem reação no Figma. Faço o filtro funcionar (cada pesquisa ligada a uma
   matrícula) e com quais cursos: os do Figma (Técnico em Desenvolvimento de Sistemas, Ensino Médio) ou os do perfil?
3. **Pesquisa de Entrada**: só tem um passo e o "próximo" não leva a nada. Faço o próximo abrir o "Enviar feedback" (como o
   passo 2 da pesquisa SENAI)? E a pergunta "Qual a sua nacionalidade?" com as opções "Pouco preparado / Preparado / Muito
   preparado" (cópia de outra pergunta): troco por opções coerentes (ex.: Brasileira, Estrangeira, Naturalizada)?
4. **Pesquisa de Saida** (Administração, Em andamento) e **SESI** (Concluído): no Figma só a faixa do SESI abre algo. O cartão
   da Saída deve abrir uma pesquisa (reaproveitando os passos da SENAI) e o cartão SESI concluído deve abrir as respostas?
5. **Cancelar** no "Enviar feedback": o Figma volta à lista (perde a pesquisa). Mantenho, ou o Cancelar só fecha o diálogo?
6. **Rascunho**: mostro "Salvando..." por um instante a cada resposta e depois "Em rascunho", e a lista passa a mostrar a
   pesquisa como "Em andamento" quando há respostas guardadas?
7. **Validação**: o próximo/enviar exige todas as perguntas respondidas, ou deixa avançar sem responder (como no Figma)?
8. **Anexo "Resultados"** na Resposta ao feedback: o Figma abre a folha "Período" do Desempenho (ligação errada). Abro o
   visualizador de arquivo (como em Certificados) com uma imagem de exemplo?
9. **Textos do Figma**: "Qual **sei** nível", "Pesquisa de **Saida**", "30/**02**/2025", "Obrigad**a** pelo feedback!",
   "{data} a {data}" e o lorem ipsum das respostas. Corrijo ("seu", "Saída", data válida, "Obrigado(a)" ou manter
   "Obrigada"), troco os placeholders por dados plausíveis e o lorem ipsum por um texto de resposta real?
10. **Responsável**: além do tema verde, mostro o aviso laranja da especificação ("A pesquisa de satisfação do responsável é
    diferente do dependente…") só no perfil Responsável?

## 6. Decisões

1. **Voltar da lista**: sai pela direita, como nas outras áreas.
2. **Filtro de matrícula**: funciona. Cada pesquisa de curso fica ligada à matrícula do seu curso; o menu lista "Todas as matrículas" e as matrículas das pesquisas (no formato do Figma: número em cima, curso embaixo); o Feedback sobre Serviços aparece em qualquer matrícula. (Os cursos do menu do Figma, Técnico e Ensino Médio, não batem com as pesquisas; usei os cursos das pesquisas.)
3. **Pesquisa de Entrada**: o próximo abre o "Enviar feedback"; "Qual a sua nacionalidade?" ganha opções coerentes (Brasileira, Brasileira naturalizada, Estrangeira).
4. **Saída e SESI**: a Pesquisa de Saída abre uma pesquisa (os passos da SENAI); o cartão inteiro do SESI concluído abre as respostas.
5. **Cancelar** no Enviar feedback: mantém o Figma, volta à lista (as respostas ficam no rascunho).
6. **Rascunho**: "Salvando..." por um instante a cada resposta, depois "Em rascunho"; com respostas guardadas a pesquisa aparece como "Em andamento" na lista.
7. **Validação**: próximo e enviar só liberam com todas as perguntas do passo respondidas.
8. **Anexo Resultados**: abre o visualizador de arquivo com uma imagem de exemplo.
9. **Textos**: corrigir "seu nível", "Saída", data válida (28/02/2025), "Obrigado(a) pelo feedback!"; placeholders e lorem ipsum viram textos plausíveis.
10. **Responsável**: tema verde e o aviso laranja da especificação, só nesse perfil.
