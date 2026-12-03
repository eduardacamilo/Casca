# Plano: Requerimentos (Espaço do Estudante)

Fonte: Figma "Espaço do Estudante - EducaUI", seção **Requerimento - NOVO** (`96862:51230`). Imagens de referência em `.agents/tmp/req` (apagar antes de commitar).
Estado atual: a área está em `telasEmConstrucao`. Nada foi implementado.

## O que o Figma mostra

A seção tem cerca de 200 frames. Os frames se repetem por tipo de requerimento, com a mesma estrutura de 4 passos.

### Fluxos comuns
- **Lista** (`51405`, `51741`, `56990`, `56619`, `56681`, `97307:113119`): título "Requerimentos", busca "ID ou título", chips (Todos, Em análise, Concluídos, Rep…), cartões com etiqueta de situação, número, título, contato, data, "Resultado da Solicitação" (botões de código de barras e de documento), aviso "3 Nova mensagem!" e botão "Novo requerimento". Situações vistas: Aguardando seu Retorno, Aguardando Secretaria, Concluído.
- **Detalhes** (`51425`, `51476`, `51520`, `51564`, `51660`, `51680`, `51714`, `56595`, `56642`, `56914`, `97307:113067`): cabeçalho azul com título, ID (copiar), curso, matrícula, linha do tempo recolhível, abas Geral / Mensagens (ponto vermelho), cartões Detalhes da Solicitação, Unidades Curriculares Selecionadas, Observação (0/500) e botão Cancelar. Há também modais: visualizar boletim, Excluir requerimento?, upload de arquivo, estado vazio.
- **Novo requerimento, passo 1 "Informações Gerais"** (`51231`, `51270`, frames "Dados Gerais Reação"): Matrícula, Tipo do Requerimento (folha com busca, 33 tipos), E-mail de Contato (dropdown + "Salvar e-mail para as próximas solicitações") e Formato (documentos).
- **Passo 2 "Informações"**: campos próprios de cada tipo (ver abaixo). Ver `52105`, `52240`, `53824`, `97307:54818`, `54585`, `54737`, `52316`, `52351`.
- **Passo 3 "Termos"** (`51994` e variantes): termo de aceite do SESI/SENAI (imagem desfocada), checkbox "Li e concordo com os termos" e Concluir.
- **Conclusão** (`52003`, `52025` "+ direção", e variantes).
- Modais e menus: tipos de requerimento (`51695`), tipos de matrícula (`51697`), date picker, dropdowns (E-mail, Formato, Ano, mês, Justificativas, Cancelamento, Modalidade, Tipo de atividade), "Modal sheet - responsaveis" e "Modal sheet - Documento".
- Seções de especificação: Certificado Final (`52641`), Diploma (`54959`), Feedbacks (`54895`), Trancamento 2ª vez (`56479`), Justificativa de falta (`56508`), "Como funciona o select - Documentos" (`54363`).

### Tipos de requerimento (modal `51695`)
- **Documento (Digital e Impresso):** Atestado de Frequência, Certidão de Conclusão de Curso, Certificado Final, Certificado Intermediário, Comprovante de Frequência e Rendimento Escolar - SED, Comprovante de Frequência Mensal - SED, Contrato, Declaração de Comparecimento, Declaração de Conclusão de Curso, Declaração de Matrícula, Diploma, Histórico Escolar, Plano de Curso (Ementa).
- **Impresso/serviços:** Alteração cadastral, Apressamento de Registro de Diplomas, Aproveitamento de Estudos, Colação de Grau Especial, Cadastro de Atividades Acadêmicas Complementares, Comprovante de Matrícula - SED, Desistência, Justificativa de Falta, Prova em 2ª chamada, Rematrícula Fora de Prazo, Retorno de Trancamento, Revisão de Notas, Trancamento, Transferência de Polo, Transferência Interna, Transferência Externa, Validação de Competências.

### Passo 2 por tipo (analisado)
| Tipo | Campos |
|---|---|
| Alteração Cadastral | lista "Dados Cadastrais" (0/9) que abre a seleção dos dados a alterar |
| Apressamento de Registro de Diplomas | Responsável Financeiro (folha) + cartão Valor R$ 100,00 |
| Aproveitamento de Estudos | Responsável Financeiro + Seleção de Unidade Curricular (0/12) + cartão Valor total |
| AAC | Modalidade (info + select), Tipo de atividade, Data de início/término, Coordenador (somente leitura) |
| Colação de Grau Especial | Responsável Financeiro + cartão Valor R$ 100,00 |
| Desistência | aviso laranja sobre valores pendentes, Responsável Financeiro, Motivo da desistência (select) |
| Justificativa de Falta | rádio Justificativa/Abono, motivo (select), período (início, quantidade de dias, final calculado) |
| Prova em 2ª Chamada | Responsável Financeiro + Seleção de Unidade Curricular + Valor total |
| Demais (não analisados ainda) | Trancamento (e 2ª vez), Retorno de Trancamento, Revisão de Notas, Transferências, Validação de Competências, Rematrícula Fora de Prazo, Comprovante SED, Certificado Final, Diploma: analisar na fase correspondente |

## Pontos em aberto (responda para eu fechar o escopo)

1. **Fases.** Proposta de 5 fases:
   1. Lista, busca, filtros e detalhes (incluindo Cancelar/Excluir e mensagens).
   2. Novo requerimento: Informações Gerais, folha de tipos, e-mail e formato, Termos e conclusão (fluxo de documentos).
   3. Tipos com cobrança (Responsável Financeiro, valor, UC): Apressamento, Colação, Aproveitamento, Prova em 2ª chamada, Desistência.
   4. Tipos acadêmicos: Alteração cadastral, AAC, Justificativa de falta/Abono, Trancamento e retorno, Revisão de notas, Transferências, Validação de competências, Rematrícula fora de prazo.
   5. Especificações (Certificado Final, Diploma, Feedbacks) e acabamento.
   Está bom?
2. **Todos os 30 tipos?** Implemento todos com o mesmo esqueleto e os campos do Figma de cada um, ou só os tipos que têm frame próprio e deixo os demais usando o fluxo de documento?
3. **Dados do estudante.** Uso o mesmo aluno da Rematrícula (Talya Fernandes, matrícula 1809590, "Técnico em Desenvolvimento de Sistemas") nas listas e detalhes?
4. **Lista inicial.** Parto com os 3 requerimentos do Figma (Plano de Curso, Validação de Competências, Prova em 2ª chamada) e os requerimentos novos entram no topo como "Aguardando Secretaria"?
5. **Chips.** O Figma corta o terceiro chip ("Rep…"). Uso Todos, Em análise, Concluídos, Reprovados/Recusados? Qual o nome certo do quarto chip e quais situações existem (Aguardando seu retorno, Aguardando Secretaria, Em análise, Concluído, Cancelado, Recusado)?
6. **Resultado da Solicitação.** O botão de código de barras abre o boleto (Financeiro) e o de documento baixa o arquivo? Posso reaproveitar o `VisualizadorArquivo`/download dos Documentos?
7. **Mensagens.** A aba "Mensagens" tem conversa como a Central de ajuda? Reaproveito `central-ajuda-conversa` com resposta automática, e o "3 Nova mensagem!" some ao abrir?
8. **Cobrança.** Os tipos com valor geram um boleto no Financeiro depois da conclusão (texto "a cobrança ficará disponível no Financeiro e será enviada por e-mail")? Faço o requerimento aparecer em Financeiro, ou só o texto?
9. **Responsável financeiro.** Reaproveito a folha de responsáveis da Rematrícula (André Luiz Pereira, Luciana, Marcia, Luiza)? O Figma tem "Modal sheet - responsaveis" próprio, vou conferir se é igual.
10. **Termos.** Uso a imagem do termo desfocada que está no Figma (recortada como na Rematrícula) ou um texto legível? Proponho a imagem exportada do Figma.
11. **Conclusão.** As duas variantes ("conclusão" e "conclusão + direção") dependem do tipo (documento digital vs impresso/retirada)? Confirmo no frame quando chegar na fase 2.
12. **Perfis.** Só o Estudante, ou também o Responsável (aluno menor de 18 anos assina o termo)? O termo menciona o login do responsável.
13. **Salvar e-mail.** Salvar o e-mail para as próximas solicitações persiste enquanto o protótipo está aberto?
14. **Cancelar/Excluir.** Cancelar um requerimento só vale para "Aguardando Secretaria" e vira "Cancelado" (com DialogoSucesso), como na Rematrícula?

## Decisões

1. **Escopo de tipos:** só os tipos que têm frame próprio no Figma. O modal de tipos lista os 30, mas os tipos sem frame não são implementados por enquanto (ficam fora da folha ou desabilitados; a definir na fase 2).
2. **Fases:** as 5 fases propostas.
3. **Aluna:** a mesma da Rematrícula (Talya Fernandes, matrícula 1809590, "Técnico em Desenvolvimento de Sistemas").
4. **Chips da lista (lidos no Figma `51405`):** Todos, Em análise, Concluídos, Reprovado, Cancelado. As etiquetas dos cartões são Aguardando seu Retorno (vermelha), Aguardando Secretaria (laranja) e Concluído (verde).
5. **Demais pontos (5 a 14):** "siga o Figma". Onde o Figma não define, uso a proposta do plano:
   - Mensagens: aba com conversa no padrão da Central de ajuda; "3 Nova mensagem!" some ao abrir.
   - Cobrança: o texto "a cobrança ficará disponível no Financeiro" é exibido; não gera boleto no Financeiro por enquanto.
   - Resultado da Solicitação: código de barras leva ao boleto, documento baixa o arquivo (com confirmação).
   - Responsáveis: mesma lista da Rematrícula, conferindo o frame "Modal sheet - responsaveis".
   - Termos: imagem do termo exportada do Figma, recortada como na Rematrícula.
   - Cancelar: só em "Aguardando Secretaria", com confirmação e DialogoSucesso; o requerimento vira Cancelado.
   - E-mail salvo persiste enquanto o protótipo está aberto.
   - Perfil: Estudante.

Correções de digitação do Figma: "Aguardando Secretária" vira "Aguardando Secretaria"; "Prova em 2º chamada" vira "Prova em 2ª chamada".

## Fases

1. (feita) **Lista e detalhes:** lista com busca, chips e cartões; detalhes (Geral, Mensagens, linha do tempo, Cancelar/Excluir, boletim, upload).
2. (feita) **Novo requerimento (fluxo de documento):** Informações Gerais (matrícula, folha de tipos, e-mail, formato), Termos e conclusão.
3. (feita) **Tipos com cobrança:** Apressamento de Registro de Diplomas, Colação de Grau Especial, Aproveitamento de Estudos, Prova em 2ª chamada, Desistência.
4. (feita) **Tipos acadêmicos:** Alteração Cadastral, AAC, Justificativa de Falta/Abono e os demais tipos que têm frame (Trancamento, Revisão de Notas, Transferências etc., a identificar).
5. (feita) **Especificações e acabamento:** Certificado Final, Diploma, Feedbacks, docs e jornada.