# Plano de implementação — Central de ajuda

Figma: "Espaço do Estudante - EducaUI", seção **Central de Ajuda - Novo** (nó `96898:49298`; a seção "Doc" guarda só o link
de Documentação de Requisitos). É a maior área até agora: FAQ, atendimento por conversas, formulário "Entrar em contato" e
conversas com atendente, IA, instituição e transmissão. Hoje `/central-ajuda` e `/central-ajuda/atendimento` abrem a tela
"em construção"; a Home leva ao FAQ pelo link "Ajuda" e ao atendimento pelo botão de suporte fixo (BotaoSuporte, contador 5).

## 1. Mapa do fluxo (quadros do Figma)

Duas abas na mesma tela, **FAQ** e **Atendimento e Suporte** (com ponto vermelho), sob o cabeçalho azul "Central de ajuda" /
"Como podemos ajudar você?" com a busca (no FAQ "Buscar no FAQ", no atendimento "Buscar atendimento"). Botão fixo
**Entrar em contato** (cheio) embaixo nas duas abas.

| Bloco | Quadros | Conteúdo | Leva a |
|---|---|---|---|
| **FAQ** | Tópicos `49300` | lista em cartão branco com sombra: Conta, Requerimentos, Certificados, Agenda digital, Pesquisa e feedback, Desempenho, Documentos, Rematrícula, Financeiro (ícone rosa, título Bold, apoio cinza, seta) | tópico → lista de perguntas `49450` (entra pela direita); aba Atendimento e Suporte → `49320`; Entrar em contato → formulário `49379` (entra pela direita); Voltar → Home (sai pela direita) |
| **Perguntas do tópico** | Conta `49450` | título "Conta" e as perguntas (Como editar meus dados pessoais?, Como acessar minhas notas?, Como posso redefinir minha senha?, Como fazer a minha rematrícula?, Como assinar documentos no aplicativo?, Onde posso achar o meu certificado?, Onde posso achar o manual do estudante?) | pergunta → folha com a resposta `49466` (sobe de baixo); Voltar → Tópicos (sai pela direita) |
| **Resposta** | Modal sheet `49466` | pergunta como título, texto da resposta e o par 👎 / 👍 ("Thumbs") | fechar; 👍/👎 trocam de estado |
| **Atendimento** | `49320` (com 5 conversas) · `49352` (variante com 3, filtro "Desempenho" ativo) | busca; filtro "Todas conversas ▾" (menu `49378`: Todas conversas, Abertas, Resolvidas, Transmissão) e chip **Não lidas**; "CONVERSAS 5" e a lista: **Acesso a conta** (#123 • Secretaria, 3 novas, 13:13), **Desempenho** (#456 • Pedagógico, 1, Ontem), **Transmissão {setor}** (#356, 1, Ontem), **Requerimentos** (#964, 13:13), **{assunto}** (Resolvido, Ontem) | conversa → a conversa certa (entra pela direita); Não lidas/filtro → `49352`; aba FAQ → `49300`; Entrar em contato → `49379`; Voltar → Home |
| **Conversas** | Aberta `49517` (Acesso a conta) · IA `49567` (Requerimentos, "EducaIA", "Atendimento iniciado", "Transferência para operador") · Resolvida `49618` (+ `49685`, `49651`) · Instituição `49721` · Transmissão `49749` | cabeçalho com Voltar, avatar do tipo, título, "#nº Atendimento" e **Ver detalhes**; mensagens (recebidas brancas com o remetente e o setor, enviadas em azul com ✓✓ e hora; separadores "Ontem", "Transferência de setor"); campo "Escrever mensagem" com **+**; na resolvida o cartão "O seu problema foi resolvido?" (Sim, resolvido / Ainda não); a transmissão é só leitura (imagem "Reunião de pais") com "Em caso de dúvidas, entre em contato." | Voltar → atendimento; Ver detalhes → `Detalhes`; "Sim, resolvido" → Feedback `49772`; "Ainda não" → conversa `49651` |
| **Detalhes** | `49505` `49541` `49555` `49593` `49607` `49737` | "Detalhes do atendimento": cartão **Status da conversa** com linha do tempo rolável (Resposta por…, Transferência, Atendimento por IA, Contato iniciado), Assunto, Setor* e Mensagem | Voltar → a conversa de origem |
| **Feedback** | Feedback Modal `49772` | "Queremos saber sua opinião!", nota de 1 (Muito Difícil) a 7 (Muito Fácil), campo livre (0/500) e **Enviar** | Enviar → conversa resolvida `49685`; fechar |
| **Entrar em contato** | estudante `49379` · preenchido `49897` · conclusão `49494` | campos **Matrícula** (folha `49435` "Seleção de matrícula" com filtros Todos/Matriculado/Concluinte/…), **Setor** (menu `49822`: Financeiro, Pedagógico, Secretaria com descrição), **Assunto** (menu por setor `49773` Financeiro: Boletos, Descontos, Reembolso, Declaração IRPF, Outros; `49789` Pedagógico; `49805` Secretaria, ex.: Rematrícula), **Mensagem** (0/300), **Inserir Anexo (opcional)** (Escolher arquivo; formatos e 2 MB) e **Enviar** | escolher o setor leva à versão do setor (`49393` / `49407` / `49421`); Enviar → conclusão `49494` ("Mensagem enviada com sucesso!", Data, Hora, Setor selecionado, **Sair** → atendimento) |
| **Perfis** (Especificações `49836`) | Responsável sem/com dependente `49837` `49853`, Inscrição `49882` | Responsável: primeiro campo **Perfil para atendimento** (ele mesmo ou o dependente "{nome sobrenome} (dependente)"), depois Matrícula; **Inscrição** (candidato sem matrícula) troca Matrícula por Inscrição | — |
| Etiquetas "Início", textos de apoio, "Cores" `61454` | anotações e tokens do Figma | não implementar |

## 2. Componentes

Reaproveitar: `BarraTopoApp`, abas em pílula/underline do cabeçalho (verificar `Primary tabs`), `ItemLista`/`Lista`, `FolhaModal` (resposta, matrícula), `DialogoCentral` (feedback), menus do shell para os filtros, `CampoTextoLongo`/Textarea com contador, `EnvioArquivo`, `Emoji`/ícones de chat, `DocumentoAnexado`, ilustração de e-mail enviado (`email`) para a conclusão, `Etiqueta`, `ConclusaoPesquisa`/modelo de conclusão, `VisualizadorArquivo` (imagem da transmissão), teclado do celular da casca.

Novos em `design-system/componentes/central-ajuda.tsx` (com vitrine):
- `CabecalhoCentralAjuda` (topo azul com busca e abas FAQ / Atendimento e Suporte com o ponto vermelho).
- `ItemTopicoAjuda` e `ItemPerguntaAjuda`; `FolhaRespostaAjuda` (com polegares).
- `ItemConversa` (avatar do tipo, título, "#nº • setor", hora e contador; "Resolvido"), `FiltroConversas`.
- `BolhaMensagem` (recebida/enviada, remetente, setor, hora, ✓✓), `SeparadorConversa` (data e etiquetas), `AvisoMensagemSistema`, `CampoMensagem` (+ e campo), `CartaoResolvido` (Sim, resolvido / Ainda não).
- `LinhaDoTempoAtendimento` (Status da conversa) e `CampoLeitura` (Assunto / Setor / Mensagem).
- `FeedbackAtendimento` (nota 1–7 e texto) e `CampoSeletor` do formulário (Matrícula, Setor, Assunto).

## 3. Rotas, estados e dados

- `/central-ajuda?aba=faq|atendimento` (abas trocam na hora), `/central-ajuda/topico?id=…`, `/central-ajuda/contato`,
  `/central-ajuda/contato/concluido`, `/central-ajuda/conversa?id=…`, `/central-ajuda/conversa/detalhes?id=…`; o botão de
  suporte da Home abre direto a aba Atendimento (`rotasEstudante.atendimento`).
- Dados em `telas/central-ajuda/dados.ts`: tópicos e perguntas (FAQ plausível por tópico), conversas (5 do Figma) com
  mensagens, setores e assuntos; mensagem enviada, nova conversa criada no "Entrar em contato" e feedback ficam guardados
  enquanto o protótipo está aberto.
- Estados de preview: perfil Estudante × Responsável (com e sem dependente) × Inscrição (sem matrícula) e lista de conversas
  vazia/filtrada.
- Substituir as entradas `ajuda` e `atendimento` em `telas/em-construcao`; registrar em `telas.ts`, jornada, `fluxo.md`,
  vitrine e `design-system.md`.

## 4. Fases

1. (feita) **FAQ**: cabeçalho com abas e busca, tópicos, perguntas por tópico, folha da resposta (com 👍/👎) e a busca do FAQ.
2. (feita) **Entrar em contato**: formulário (matrícula, setor, assunto por setor, mensagem, anexo), versões do setor, Responsável e
   Inscrição, conclusão, e a nova conversa na aba Atendimento.
3. (feita) **Atendimento e conversas**: lista com filtros e busca, conversa aberta, IA, instituição, transmissão (somente leitura),
   campo de mensagem, Ver detalhes (linha do tempo) e "O seu problema foi resolvido?".
4. (feita) **Resolvida e feedback**: Sim/Ainda não, Feedback (1–7), conversa resolvida 2 e 3.

## 5. Pontos para decidir

1. **Tamanho**: são 4 fases. Sigo nessa ordem, ou prefere começar pelo atendimento (que o botão de suporte da Home já usa)?
2. **Conteúdo do FAQ**: o Figma só tem as 7 perguntas de **Conta** (e uma resposta, a de editar dados). Escrevo perguntas e
   respostas plausíveis para os outros 8 tópicos (Requerimentos, Certificados, Agenda digital, Pesquisa e feedback, Desempenho,
   Documentos, Rematrícula, Financeiro) e uma resposta para cada pergunta de Conta?
3. **Busca**: "Buscar no FAQ" e "Buscar atendimento" não têm reação no Figma. Faço a busca funcionar (filtra perguntas do FAQ
   e conversas por texto)?
4. **Conversas**: faço o campo "Escrever mensagem" funcionar (a mensagem aparece em azul com hora e ✓✓, e uma resposta
   automática simples depois de alguns segundos) ou deixo só visual? O **+** abre algo (anexar arquivo) ou fica sem ação?
5. **Atendimento 2** (`49352`, com o chip "Desempenho"): é a lista filtrada. Faço o filtro "Todas conversas ▾" e o chip
   **Não lidas** funcionarem de verdade (Abertas, Resolvidas, Transmissão, Não lidas) e o chip do assunto sair ao tocar?
6. **Contador do botão de suporte** (5 na Home) e o ponto vermelho da aba: seguem as conversas não lidas (3+1+1 = 5) e zeram
   quando a conversa é aberta?
7. **"Entrar em contato"**: faço o formulário exigir os campos (matrícula, setor, assunto, mensagem) para liberar o Enviar e a
   mensagem criar uma conversa nova (Secretaria, #nº) no topo do Atendimento?
8. **Ligações do Figma**: "Ainda não" leva a `49651` (conversa resolvida 3) e "Sim, resolvido" abre o Feedback, que leva à
   resolvida 2. Mantenho esse caminho? E o botão "Entrar em contato" dentro da conversa de Transmissão (hoje "Em caso de
   dúvidas, entre em contato.") abre o formulário?
9. **Responsável e Inscrição**: o perfil Responsável da casca mostra "Perfil para atendimento" (ele ou o dependente) e a
   matrícula do dependente; **Inscrição** é um perfil de candidato que a casca não tem. Faço Inscrição só como preview do
   formulário?
10. **Textos do Figma**: "Rematricula" (sem acento), "IRFF" (no apoio de Financeiro; no menu está IRPF), "ás" nas datas,
    "Transmissão {setor}", "{assunto}", "{dependente}", "Matricula". Corrijo os erros e troco os placeholders por dados
    plausíveis?
11. **Anexo do formulário**: "Escolher arquivo" abre o seletor de arquivos de verdade e valida formato e 2 MB (como em
    Pendência de Documentação)?

## 6. Decisões

1. **Ordem**: as 4 fases na ordem do plano (FAQ, contato, atendimento e conversas, resolvida e feedback).
2. **FAQ**: perguntas e respostas plausíveis para os 9 tópicos (inclusive uma resposta para cada pergunta de Conta).
3. **Busca**: funciona nas duas abas (filtra perguntas do FAQ e conversas por texto).
4. **Conversas**: o campo "Escrever mensagem" funciona (mensagem em azul com hora e ✓✓ e uma resposta automática simples);
   o **+** fica sem ação por enquanto.
5. **Filtros**: "Todas conversas" (Abertas, Resolvidas, Transmissão), "Não lidas" e o chip de assunto funcionam.
6. **Não lidas**: o contador do botão de suporte da Home e o ponto vermelho da aba seguem as conversas não lidas e zeram ao
   abrir a conversa.
7. **Formulário**: o Enviar só libera com todos os campos preenchidos e cria uma conversa nova (Secretaria, #nº) no topo do
   Atendimento.
8. **Ligações do Figma**: mantidas (Sim, resolvido → Feedback → conversa resolvida; Ainda não → conversa resolvida 3);
   "Em caso de dúvidas, entre em contato" da Transmissão abre o formulário.
9. **Responsável e Inscrição**: Responsável com "Perfil para atendimento" (ele ou o dependente); Inscrição só como preview
   do formulário.
10. **Textos**: corrigir "Rematrícula", "Matrícula", "IRPF", "às"; placeholders viram dados plausíveis.
11. **Anexo**: seletor de arquivo de verdade, validando formato e 2 MB.

