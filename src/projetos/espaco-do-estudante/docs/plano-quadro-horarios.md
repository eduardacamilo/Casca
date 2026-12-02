# Plano de implementação — Quadro de horários
Figma: "Espaço do Estudante - EducaUI", seção **Quadro de horários** (nó `96862:7667`). Hoje `/quadro-horarios` abre a tela
"em construção"; a Home chega nela pelo cartão "Quadro de horário" (`GrupoQuadroHorario`, `onAbrirQuadro`) e o cartão já
existe em `componentes/quadro-horario.tsx`. A seção tem duas versões das telas: a principal (SESI/SENAI) e a **Unisenai**
(graduação), com os mesmos modais.
## 1. Mapa do fluxo (quadros do Figma)
| Bloco | Quadros | Conteúdo | Leva a |
|---|---|---|---|
| **Quadro do dia** | Quadro de horarios `96862:7668` (ter 6) · Unisenai `97574:95002` (seg 5) | barra "Voltar / Quadro de horários / ícone Cursos (capelo) / ícone baixar"; "Terça 6 de Setembro ▾" e a faixa de dias (Dom 4 a Sab 10, o dia escolhido em azul); linha do tempo de 06:00 a 23:00 com a **linha vermelha da hora atual (08:30)**; cartões de aula coloridos (amarelo, vermelho, roxo, azul) com horário, "Horário Local / de Brasília", "UC: …", Local, Docente e, quando há, ícone Presencial / Síncrono mediado | Voltar → Home (sai pela direita); Cursos → folha Cursos; baixar → folha Baixar; cartão → Modal detalhes; ▾ → calendário do mês; dia sem aula → Tela sem aula |
| **Dia sem aula** | Tela Sem Aula `96862:7710` (qua 7) | mesma tela com um bloco cinza "Sem aula" de 07:00 a 12:00 e a linha da hora; a barra de cima é a de 2 ícones | tocar noutro dia volta ao quadro |
| **Calendário do mês** | variante Expand `97578:96475` do Resume_Full_Calendar | "Setembro ▾" (chip), X, semana Dom a Sab, o dia 5 em pílula azul, o dia de hoje (15) em negrito, dias com eventos marcados com dois traços e "+3" | toca no dia → seleciona o dia; X fecha |
| **Sem matrícula** | Empty State `96862:7755` | barra "Voltar / Quadro de horários / Cursos" (cinza), ilustração de calendário com alerta e "Nenhuma matrícula com status Matriculado/Regular disponível" | — |
| **Detalhes da aula** | Modal detalhes `7771` (402-414) · `7797` (462) · `8237` (402) · Unisenai `95089` `95115` `95187` | título "UC: …", "Docente: …", Modalidade, Horário (+ "Horário Local"), Sala de aula, Polo, Encontro e o cartão **Observação**; o `7797` tem o aviso "Avaliação aplicada" (vermelho) e o botão "Solicitar segunda chamada"; o de AVA troca a sala pelo link "Ambiente Virtual de Aprendizagem" | fechar |
| **Cursos em exibição** | Modal Cursos `96862:7827` | "Selecionar tudo" + "Limpar" e dois cursos com caixa de seleção (Técnico em Desenvolvimento de Sistemas - SENAI; Ensino Médio Integrado - SESI) | fechar |
| **Baixar quadro** | ModalSheet - baixar `7859` · menu `8236` · visualizador `7858` | "Baixar quadro de horário": campos **Curso** e **Visualização** (menu Mensal / Semanal) e **Salvar**; o visualizador mostra o A4 (SESI SENAI, nome, curso, período, grade) com o botão de baixar e "Enviar por e-mail" | Salvar → visualizador; fechar |
| **A4 para imprimir** | semanal `97567:95992` e mensal `97567:96147` (e `97574:…` sem o 2º logo) | folha paisagem com a grade semanal (Domingo a Sábado, cartões com a cor da aula) ou mensal (dias com até 3 eventos e "+4 eventos") | é o conteúdo do visualizador |
| Etiquetas | "Início", "Graduação", "Sem aula", "Quadro de Horários Empty State" | anotações do Figma | não implementar |
## 2. Componentes
Reaproveitar: `BarraTopoApp`, `FolhaModal`, `VisualizadorArquivo` e os diálogos de baixar/sucesso de Documentos, `Etiqueta`,
caixa de seleção do `FolhaModal` de período, `MenuSelecaoAjuda`/`CampoSelecaoAjuda` (campos Curso e Visualização), o
`EmptyState` de ilustração e as cores de aula do `CartaoCalendarioDia` da Home.
Novos em `design-system/componentes/quadro-horarios.tsx` (com vitrine): `CabecalhoQuadro` (título do dia + faixa de dias),
`GradeHoras` (linhas de 06:00 a 23:00 e a linha vermelha da hora), `CartaoAula`, `BlocoSemAula`, `CalendarioMes`,
`DetalheAula` (folha), `FolhaCursosQuadro`, `FolhaBaixarQuadro` e `FolhaA4Quadro` (semanal e mensal).
## 3. Rotas, estados e dados
- `/quadro-horarios` (sai da lista "em construção"); estado `?status=` para a versão **sem matrícula**; perfil Uni Senai usa as
  telas da versão Unisenai.
- Dados em `telas/quadro-horarios/dados.ts`: cursos, aulas por dia (os 3 dias do Figma), detalhes de cada aula e o dia/hora
  "de hoje".
- Registrar em `telas.ts`, `rotas-estudante.ts`, jornada, `fluxo.md`, vitrine e `design-system.md`.
## 4. Fases
1. (feita) **Quadro do dia**: tela, faixa de dias, linha da hora, cartões, dia sem aula, sem matrícula e o modal de detalhes.
2. (feita) **Calendário, cursos e download**: calendário do mês, folha Cursos (filtra o quadro), folha Baixar e visualizador A4
   (semanal e mensal) com "Enviar por e-mail".
## 5. Pontos para decidir
1. **Fases**: faço nessa ordem (dia primeiro, depois mês/cursos/download)?
2. **"Hoje"**: o Figma mostra terça 6 de setembro às 08:30 (a Home usa "Qua 23"). Fixo o quadro em **terça 6, 08:30** (dados
   fictícios, linha vermelha parada) ou uso a data e a hora reais do computador?
3. **Semana**: só segunda, terça e quarta têm tela no Figma. Crio aulas plausíveis para quinta e sexta e deixo domingo e
   sábado "Sem aula"?
4. **Trocar de dia**: tocar num dia da faixa muda o dia mostrado (com aulas ou "Sem aula"). Fora da semana 4 a 10, só pelo
   calendário do mês, que também navega entre os meses. Pode ser assim?
5. **Cursos**: a folha filtra de verdade (cada aula pertence a um dos dois cursos; "Selecionar tudo" e "Limpar")? E se o
   estudante desmarcar tudo, mostro o "Sem aula" do dia?
6. **Sem matrícula**: o Figma só tem a tela. Faço como estado de prévia (`?status=sem-matricula`), sem perfil próprio, como
   Inscrição no formulário de contato?
7. **Detalhes**: três modelos (presencial, dia de avaliação com "Avaliação aplicada" e "Solicitar segunda chamada", e AVA com o
   link). Qual aula usa cada um? Proponho: avaliação na 1ª aula de segunda (Engenharia de Requisitos), AVA na aula síncrona.
   "Solicitar segunda chamada" e o link do AVA ficam **sem ação** (o Figma não liga), ou "segunda chamada" leva a Requerimentos
   (ainda em construção)?
8. **Baixar**: Curso e Visualização são campos obrigatórios; Salvar abre o visualizador com o A4 **montado com os dados do
   quadro** (nome, curso, período, unidade) e não a imagem do Figma. O botão de baixar simula o download e "Enviar por
   e-mail" mostra uma confirmação de sucesso, como em Documentos. Pode ser?
9. **Calendário do mês**: o chip "Setembro ▾" abre a lista de meses e o X fecha. Tocar num dia seleciona e fecha o calendário?
   Os dias com eventos mostram os dois traços e "+n"?
10. **Unisenai**: a versão Unisenai troca os ícones da barra por texto "Cursos" e não mostra o ícone de baixar no quadro, mas
    o Figma liga o baixar nela. Mantenho o ícone de baixar nas duas e o texto "Cursos" só na Unisenai e na tela sem matrícula?
11. **"Unidades Curriculares Selecionadas" (Empty State)**: o quadro tem uma lista "Período 1 / Período 2" escondida e a
    folha "Período 1" (Mundo do Trabalho, Fundamentos de Sistemas, … 300 horas). Implemento isso na tela sem matrícula ou
    ignoro, já que o desenho final só tem a ilustração?
12. **Textos**: corrijo "Sab" para "Sáb", "Quadro de horarios" para "horários" e troco `{sala}`, `{polo}`, `{modalidade}`,
    `{unidade}`, `{nome do estudante}` e os períodos por dados plausíveis (Talya Fernandes, Unidade Florianópolis)?

## 6. Decisões
1. **Fases**: dia primeiro; depois mês, cursos e download.
2. **Hoje**: data e hora reais do computador (a faixa mostra a semana de hoje e a linha vermelha segue o relógio).
3. **Semana**: segunda, terça, quinta e sexta têm aulas (as de terça/segunda vêm do Figma, as outras são plausíveis); domingo,
   quarta e sábado são "Sem aula" (a quarta já é "Sem aula" no Figma).
4. **Trocar de dia**: tocar num dia da faixa muda o dia; outras semanas só pelo calendário do mês (fase 2).
5. **Cursos**: a folha filtra o quadro; nunca se desmarca tudo (sempre um curso selecionado).
6. **Sem matrícula**: só estado de prévia (`?status=sem-matricula`).
7. **Detalhes**: segue a navegação do Figma. 1ª aula de terça (avaliação) abre o modelo com "Avaliação aplicada" e
   "Solicitar segunda chamada" (leva a Requerimentos); 2ª aula presencial; AVA com o link (sem ação). Na Unisenai: 07:00
   avaliação, 09:10 presencial, 10:00 AVA.
8. **Baixar**: A4 montado com os dados do quadro; baixar simulado; "Enviar por e-mail" com confirmação.
9. **Calendário do mês**: tocar no dia seleciona e fecha; dias com eventos mostram os traços e "+n".
10. **Unisenai**: ícone de baixar nas duas versões; texto "Cursos" na Unisenai e na tela sem matrícula.
11. **Unidades Curriculares Selecionadas**: ignorado por enquanto.
12. **Textos**: "Sáb", "horários" corrigidos; placeholders trocados por dados plausíveis.