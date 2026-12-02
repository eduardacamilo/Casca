# Plano de implementação — Rematrícula
Figma: "Espaço do Estudante - EducaUI", seção **Rematricula - NOVO** (nó `96862:11976`). É a maior área até agora: cerca de 60
quadros em 5 blocos (fluxo principal, estudante que não é responsável financeiro, educação básica e infantil, estados vazios e
componentes locais). Hoje `/rematricula` abre a tela "em construção". A área reaproveita muito do **Financeiro** (cartões,
novo cartão, resumo de valores, forma de pagamento) e da **Assinatura de documentos** (termo, baixar, enviar por e-mail).
## 1. Mapa do fluxo (quadros do Figma)
Sequência do **estudante responsável financeiro** (seção "Fluxo de rematricula", nó `97859:142183`):
| Bloco | Quadros | Conteúdo | Leva a |
|---|---|---|---|
| **Editais** | Em andamento `46766` / `46781`, Concluídos `46798` | título "Editais", abas Em andamento e Concluídos e filtros em pílula (Todos, Aprovados, Em ajustes, Em aprovação, Cancelado…); cartões com a etiqueta do edital ("Edital 2025/1"), situação (Aguardando rematrícula, Em andamento, Em aprovação, Em ajustes, Aprovado), curso e turma ("T DESI 2023/1 N1") | Aguardando rematrícula → Passo 22; os outros → detalhe (`46864`/`46808`); Em ajustes → folha "Ajustes necessários" `12952`; Voltar → Home |
| **Detalhe do edital** | Em andamento `46864` (com Cancelar), Concluída `46808` e `47492` | cabeçalho azul com curso, edital, nome do estudante e a linha do status ("Aguardando Secretária", "Em andamento" + data e hora); cartões Unidades Curriculares por período com valores, Responsáveis pelo pagamento (percentual), Contrato (arquivo) e Forma de pagamento (cartão, parcelas, "Pagamento aprovado" / "Em análise", Porcentagem, Total, Você irá pagar); **Cancelar** em vermelho | Cancelar → Modal_Delete `47534`; Voltar → lista |
| **Passo 1: Unidades Curriculares** | Passo 22 `46939`, Passo 3 `46987` (3/3), vazios `98403:57794`, `98405:58401`, `98405:58475` | stepper 1–4, "Selecione as Unidades Curriculares" com três grupos (da Turma, Iguais em Turmas Diferentes, Equivalentes) e o contador 0/3; faixa com Carga Horária Mínima, Máxima, Total e **Total R$**; botões Cancelar ou Voltar e Próximo (cinza até ter as UCs) | cada grupo → lista de UCs; Próximo → Passo 2; Cancelar → lista de editais |
| **Lista de UCs** | Passo 23 `46952`, Passo 24 `47000` | "Unidades curriculares" com busca, resumo (Carga Horária Mínima, Máxima, Valor Total), contador 3/3, cartões com checkbox (nome azul quando marcada, Regular ou Não obrigatório, turma, CH, período, turno, pré-requisito, faixa Valor R$, "Ver atividades" nas atividades extracurriculares) e **Salvar** | Salvar → Passo 1 com os contadores atualizados |
| **Passo 2: Responsável financeiro** | Passo 2 `47012`, responsáveis `47224` | "Defina a porcentagem de responsabilidade financeira…": um cartão por responsável (avatar, nome, {cpf}, lixeira, barra de porcentagem 50% e Total R$), **Adicionar Responsável**, faixa com Carga Horária, Porcentagem (-50%), Total e **Você irá pagar** | Adicionar → folha de responsáveis; Próximo → Passo 3 |
| **Passo 3: Informações de Contrato** | Passo 3.1 `47027`, `47050`, `47073`; menus Vencimento `47359`, Parcelas `47368`, Política `47355` | "Data de Vencimento da sua Fatura" e "Quantidade de Parcelas" (menus), **Método de Pagamento** (linha "Selecionar >"; depois "Boleto 3x R$ 99,00"), **Política de Desconto** (menu) e a faixa de totais | Método → Passo 3.2 |
| **Método de pagamento** | 3.2 `47096`, 3.3.1 `47108` (cartões salvos), 3.3.2 `47118`/`47129`/`47204` (parcelas), 3.3.3 `47257`/`47278`/`47301`/`47420`/`47443` (resumo da escolha), 3.4.1/3.4.2/3.4.3 `47151`/`47140`/`47326` (cartão recorrente), novo cartão `47353` | lista Boleto, Pix, Cartão de Crédito e Cartão de Crédito Recorrente que expande; "Meus cartões" com logo SENAI e **Novo cartão**; "Visualizar parcelas" com a tabela por responsável (Parcela, Vencimento, Total) e **Confirmar** | volta ao Passo 3.1 com o método escolhido |
| **Passo 4** | Passo 4 `47163` | "Informações de Contrato": vencimento, método, política e, com política escolhida, **Escolher arquivo** (formatos doc, docx, pdf, jpg, jpeg, png, zip, rar, xls, xlsx) e o aviso laranja "A aprovação do desconto está condicionada à análise escolar…" | Próximo → Passo 5 |
| **Passo 5: Assinatura** | Passo 5 `47185` | "Assinatura do Contrato": termo de aceite em imagem, **Baixar**, **Enviar via e-mail**, caixa "Aceito os termos e condições da rematricula aqui descritos.*" e **Concluir** | Concluir → conclusão |
| **Conclusão** | `47246` e `13084` | "Novo requerimento" / "Agora falta pouco!" com ilustração, texto sobre as parcelas no Financeiro, cartão com curso, Data, Hora, Responsável e **Sair**; depois a folha de opinião `47196` ("Queremos saber sua opinião!", nota de 1 a 10 e comentário 0/500) | Sair → lista de editais |
**Estudante que não é responsável financeiro** (seção `96862:12959`): Passo 18 `12960`, Passo 19 `12975`, passo 2 `13013`, Passo 20 `13030`, Passo 21 `13043`, responsáveis `13059`, confirmações `13074` / `13095` e conclusão `13084`: escolhe as UCs, **indica quem paga** (folha de responsáveis) e finaliza sem pagamento; as confirmações perguntam se o estudante quer seguir sem assinar.
**Educação básica e infantil** (seção `96862:12827`): Passo 15 `12845` ("Selecione o Regime de Permanência": Parcial Matutino, Parcial Vespertino e Integral, com horário, valor e "Ver atividades"), Passo 16 `12860` (resumo), Passo 17 `12925` (Passo 1 com o aviso laranja de UCs pendentes e o quarto grupo "Unidades Curriculares Pendentes"), "Modal detalhes" `12898` (detalhe da UC) e "Ajustes necessários" `12952`. Anotações do Figma: "REQ 5 - Alerta", "REQ 14 - Educação básica", "Educação Infantil", "Confirmação de ajustes".
Etiquetas ("Início", "Concluídos", "Pagamento", "Boleto", "Pix"…), `Alert_Action` solto e conectores: anotações, não implementar.
## 2. Componentes
Reaproveitar: `FolhaNovoCartao`, `BandeiraMastercard`, `GrupoCartoes`, `ResumoValores`, `CartaoFormaPagamento` e `DialogoAviso` (Financeiro), termo e `DialogoConfirmacao` (Assinaturas), `EnvioArquivo`/seletor de arquivo (Pendência de Documentação, Central de ajuda), `ConclusaoPesquisa` (conclusão), `FolhaModal`, `CampoSelecao` e `AbasPilula`.
Novos em `design-system/componentes/rematricula.tsx` (com vitrine): `PassosRematricula` (stepper 1–4), `BarraRematricula` (Cancelar/Voltar, barra de progresso rosa e Próximo), `ResumoCargaHoraria` (faixa de totais), `CartaoEdital`, `CabecalhoEdital` (azul com status), `LinhaGrupoUc` (contador N/N), `CartaoUnidadeCurricular` (marcável), `CartaoResponsavelFinanceiro` (barra de porcentagem e Total), `OpcaoMetodoPagamento` (lista que expande), `TabelaParcelas`, `CartaoRegime` (educação básica) e `FolhaResponsaveis`.
## 3. Rotas, estados e dados
- `/rematricula` (editais), `/rematricula/edital?id=…`, `/rematricula/ucs`, `/rematricula/ucs/lista?grupo=…`, `/rematricula/responsavel`, `/rematricula/contrato`, `/rematricula/pagamento`, `/rematricula/assinatura`, `/rematricula/concluida`.
- Dados em `telas/rematricula/dados.ts`: editais (os 5 cartões do Figma), UCs por grupo, responsáveis, políticas de desconto, vencimentos e parcelas; **o andamento da rematrícula fica guardado** (store do módulo) e muda a situação do edital.
- Estados de preview: `nao-responsavel` (Passos 18 a 21), `educacao-basica` (Passos 15 a 17), `vazio` (sem opções).
- Substituir a entrada `rematricula` de `telasEmConstrucao`; registrar em `telas.ts`, jornada, `fluxo.md`, vitrine e `design-system.md`.
## 4. Fases
1. (feita) **Editais e detalhe**: lista (abas e filtros), detalhe em andamento e concluído, Ajustes necessários e cancelar rematrícula.
2. (feita) **Seleção de UCs (Passo 1)**: stepper, grupos, lista com busca e Salvar, estados vazios e o aviso de UCs pendentes.
3. (feita) **Responsável financeiro (Passo 2)**: porcentagens, folha de responsáveis e o fluxo do estudante que não é responsável.
4. (feita) **Contrato e pagamento (Passos 3 e 4)**: vencimento, parcelas, método (boleto, Pix, cartão, recorrente), novo cartão, parcelas por responsável e política de desconto com anexo.
5. (feita) **Assinatura, conclusão e opinião**: termo (imagem do Figma), Baixar, Enviar via e-mail, Concluir (edital vira Em aprovação), "Agora falta pouco!", folha de opinião 1 a 10, variante do não responsável e preview da educação infantil (`/rematricula/regime`: Parcial Matutino, Vespertino e Integral, escolha única) e da educação básica (`?status=educacao-basica`: aviso de UCs pendentes, quatro grupos, AAC com atividades e confirmação acima de 380h).
5. **Assinatura e conclusão (Passo 5)**: termo, aceite, conclusão, opinião, e a **educação básica e infantil**.
## 5. Pontos para decidir
1. **Tamanho**: são 5 fases. Sigo nessa ordem?
2. **Quem é o estudante do fluxo**: o perfil Estudante usa o fluxo do **responsável financeiro**, e o do **não responsável** e o da **educação básica** ficam como estados de preview (`?status=nao-responsavel` e `?status=educacao-basica`)?
3. **Editais**: os 5 cartões do Figma viram dados (Edital 2025/1 Aguardando rematrícula, 2024/2 Em andamento, 2024/2 Em aprovação, 2024/2 Em ajustes, 2023/1 Aprovado). Só o "Aguardando rematrícula" abre o passo a passo; os outros abrem o detalhe e o "Em ajustes" abre a folha "Ajustes necessários". Certo?
4. **Andamento guardado**: ao concluir, o edital passa a **Em aprovação** na lista (e o detalhe mostra os dados escolhidos). Posso fazer assim?
5. **UCs**: crio os dados das três listas (da Turma, Iguais em Turmas Diferentes, Equivalentes) com nomes plausíveis (Programação em Java, Estruturas de Dados, Teste de Software…) e valor de R$ 198,00 por UC. "Próximo" só libera com todas as UCs obrigatórias marcadas?
6. **Responsável financeiro**: a soma das porcentagens precisa fechar 100% para o Próximo liberar; a barra de porcentagem se arrasta de verdade (passos de 10%) e **Adicionar Responsável** abre a folha com responsáveis cadastrados (dados fictícios)?
7. **Pagamento**: Boleto e Pix só mostram o método escolhido; **Cartão** usa os cartões do Financeiro (store compartilhado) e "Novo cartão" reaproveita a folha do Financeiro (mesmas validações). As parcelas e os vencimentos mudam o total por parcela de verdade (R$ 594,00 ÷ parcelas, com a porcentagem do responsável)?
8. **Política de desconto**: ao escolher uma política aparece o envio de arquivo, com **seletor de arquivo de verdade** validando formato e tamanho (limite de 2 MB, como nos outros)?
9. **Contrato e termo**: o termo é a imagem do Figma, "Baixar" simula o download e "Enviar via e-mail" mostra confirmação (como em Assinaturas). "Concluir" só libera com o aceite marcado?
10. **Cancelar**: o "Cancelar" do passo a passo volta à lista sem perguntar (como no Figma); o "Cancelar" do detalhe abre a confirmação (Modal_Delete) e muda o edital para Cancelado?
11. **Opinião**: depois da conclusão, a folha de opinião (nota 1 a 10, comentário 0/500) abre ao tocar em Sair? Ela fica guardada como na Central de ajuda?
12. **Textos**: corrijo "Politica" para "Política", "rematricula" para "rematrícula", "Phyton" para "Python", e troco {edital}, {turma}, {cpf}, {apelido} por dados plausíveis?
13. **Educação básica e infantil**: entra na fase 5 como preview. Você confirma que "Regime de Permanência" (Parcial Matutino, Vespertino e Integral) é só para esse caso?

## 6. Decisões
1. **Fases**: as 5, na ordem do plano.
2. **Perfis**: o fluxo do responsável financeiro vale para todos os perfis por enquanto. O do não responsável e o da educação básica ficam como estados de preview (`?status=nao-responsavel`, `?status=educacao-basica`).
3. **Editais**: os 5 cartões do Figma viram dados; só "Aguardando rematrícula" abre o passo a passo; os outros abrem o detalhe e "Em ajustes" abre "Ajustes necessários".
4. **Andamento guardado**: ao concluir, o edital passa a "Em aprovação" e o detalhe mostra o que foi escolhido.
5. **UCs**: dados plausíveis (R$ 198,00 cada); Próximo só libera com as UCs obrigatórias marcadas.
6. **Responsável financeiro**: soma fecha em 100% para liberar o Próximo; barra arrastável; Adicionar Responsável abre a folha com responsáveis fictícios.
7. **Pagamento**: cartões do Financeiro (store compartilhado) e a mesma folha de novo cartão; vencimento e parcelas recalculam o valor da parcela.
8. **Política de desconto**: seletor de arquivo de verdade, validando formato e 2 MB.
9. **Contrato**: termo é a imagem do Figma; baixar e e-mail simulados com confirmação; Concluir só com o aceite marcado.
10. **Cancelar**: no passo a passo volta direto; no detalhe abre a confirmação e muda o edital para Cancelado.
11. **Opinião**: abre ao tocar em Sair na conclusão e fica guardada.
12. **Textos**: corrigir "Política", "rematrícula", "Python"; placeholders viram dados plausíveis.
13. **Regime de Permanência**: só na educação básica (fase 5).