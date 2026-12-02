# Regras do fluxo — Espaço do Estudante
Registro das regras de negócio do Espaço do Estudante e do percurso decidido. Atualizar a cada decisão nova (sem detalhes visuais nem da casca). A sequência fica em [`mapa-de-processos.md`](./mapa-de-processos.md) e o panorama em [`nucleo-sistema.md`](./nucleo-sistema.md).

**Em construção.** As regras abaixo são o ponto de partida; complete com as HUs e decisões do produto.

## Fluxos (na ordem em que acontecem no sistema)
1. **Home do Estudante** (`/home-estudante-mobile`): o estudante abre o app e vê horário do dia, acessos rápidos, notas e blog.
2. **Notificações** (`/notificacoes`): abas Pendências (boletos e documentos a resolver), Avisos (com não lidos e "Marcar como lidas") e Notícias; aviso e notícia abrem o detalhe em folha.

3. **Descubra seu futuro** (`/descubra-seu-futuro`, Figma seção "Sugestão de curso"): estudante novo toca no banner de desconto da Home, responde 3 perguntas (área, objetivo, horas por semana; o botão só ativa com uma resposta), vê "Analisando suas preferências" por 1 s e recebe cursos recomendados por área. Ao voltar, a Home mostra "Oportunidades de Aprendizado" com os cursos do perfil.
4. **Desempenho** (`/desempenho` → `/desempenho/curso?curso=…`, Figma seção Desempenho): lista de cursos com filtro de situação; os cursos dependem do perfil do estudante na casca, que também aplica a cor do curso. **Estudante (Padrão)**, Cursos Profissionais e Educação Cooperativa: os 4 cartões do Figma (técnico, ensino médio, jovem aprendiz, graduação), com o ensino médio reunindo RA, PEI, Regime Domiciliar e Acompanhamento como abas. **Técnico**: Desenvolvimento de Sistemas (notas e Plano de Ensino), Eletromecânica (aluno conceito) e Automação Industrial (avaliação por competência). **Uni Senai**: graduação em ADS e Engenharia Mecânica (Índice Acadêmico). **Aprendizagem Industrial**: o curso do jovem aprendiz. O seletor de estado traz só variações de tela (notas vazias, frequência antes de filtrar, por UC, RA sem habilidades, boletim com índices). Há uma jornada por perfil. O período é escolhido numa folha; o boletim do período, num diálogo. Plano e fases: [`plano-desempenho.md`](./plano-desempenho.md).

### Navegação (protótipo do Figma, seção Home)
| Origem | Ação | Destino |
|---|---|---|
| Home | ao abrir (0,3 s) | folha de avisos (1/N); imagem abre em tela cheia |
| Home | Matrícula | lista de matrículas (número, curso e seleção) |
| Home | Ajuda | Central de ajuda (tópicos) |
| Home | botão de suporte fixo (contador de mensagens) | Central de ajuda - Atendimento |
| Home | busca "Não achou algo?" e "Mais opções" | menu de serviços (a busca abre com o campo ativo) |
| Home | Requerimentos, Certificados, Assinaturas | telas dos serviços |
| Home | cartão do dia / Identificação Estudantil | Quadro de horários / Identificação estudantil |
| Home (estudante novo) | banner de desconto | Descubra seu futuro (entra pela direita, 300ms) |
| Descubra seu futuro | Sair (início e perguntas) | Home (sai pela direita, 300ms) |
| Descubra seu futuro | Continuar / Concluir / Enviar | próxima pergunta / análise (instantâneo); após 1 s, resultados |
| Resultados | Voltar | Home depois do teste (sai pela direita) |
| Resultados | Refazer teste | 1ª pergunta (entra pela direita) |
| Barra inferior | Início, Desempenho, Financeiro, Notificações, Perfil | telas das abas |
| Desempenho | Voltar / cartão do curso | Home (sai pela direita) / desempenho do curso (entra pela direita) |
| Desempenho do curso | Voltar / abas / Período / Baixar boletim | lista (sai pela direita) / troca instantânea / folha Período / diálogo "Selecione o período" |
| Boletim | disciplina / período do diálogo | folha Detalhamento (critérios e valores) / visualização do boletim (baixar, enviar por e-mail) |
| Notas | disciplina com registros | folha de notas (avaliações, conceito e observação); sem registros a linha fica desativada |
| Frequência | Filtrar / dia com falta / Solicitar segunda chamada | folha Filtrar (exibir, UC, mês) / aula do dia (entra pela direita) / Requerimentos |
| Frequência por UC | unidade curricular / mês / falta | faltas da UC com paginação / seletor de mês / aula do dia |
| Plano de Ensino | UC / Competências, Funções, Objetivos / Voltar | detalhe da UC na própria aba / telas de texto (entram pela direita) / lista de UCs |
| Graduação | Baixar boletim / Filtrar (link no topo) / AAC/TCC/Estágio › Visualizar AAC | diálogo com os 6 semestres / folha Filtrar / folha AAC com as atividades (deferidas ou não) |
| Jovem Aprendiz | Fichas Avaliativas / Ocorrências / Ver arquivo | fichas de acompanhamento na empresa (respondidas ou não) / ocorrências com descrição e arquivo (entram pela direita) / visualização do arquivo |
| RA (ensino médio) | habilidade / Especificações do RA / Enviar atividade › Salvar resposta / Histórico de Mensagens | habilidade com enunciado, anexos e envios (entra pela direita) / visualização / folha "Responder Tarefa" e "Agora é só esperar!" (Sair volta ao RA) / chat com o docente (não é em tempo real) |
| PEI (ensino médio) | Período | folha Período; escolhido o período, mostra o PEI disponível da turma com o arquivo |
| Regime Domiciliar (ensino médio) | Período / disciplina / Visualizar / Responder › Salvar resposta / Histórico de Respostas › Visualizar | folha Período; lista das disciplinas / folha Detalhamento com as atividades / atividade completa (entra pela direita) / folha "Responder Tarefa" e diálogo "Resposta enviada"; a atividade passa a mostrar "Histórico de Respostas (01)" / folha Histórico de Respostas |
| Acompanhamento (ensino médio) | registro / Confirmar visualização sem a ciência / com a ciência marcada | registro pedagógico (entra pela direita) / diálogo "Para continuar, é necessário confirmar…" / diálogo "Registro pedagógico visualizado!" e situação Visualizado, sem o botão (também na lista) |
| Aluno conceito (perfil Técnico, Técnico em Eletromecânica) | UC em Notas / avaliação | folha de notas com fechar e avaliações com seta / "Avaliação e habilidades" (entra pela direita) com habilidade, conceito e capacidades socioemocionais |
| Índice Acadêmico (perfil Uni Senai, Engenharia Mecânica) | info do IAA Geral / semestre / UC do semestre | folha "Informação importante" / índice do semestre com IA e IAA (entra pela direita) / folha Detalhamento disciplina (aprovado ou reprovado) com os critérios |
| Avaliação por competência (perfil Técnico, Técnico em Automação Industrial) | Boletim / Nível de desempenho › Baixar Relatório / UC / Visualizar / Registros Pedagógicos | boletim do técnico / diálogo do período e o relatório / Níveis de desempenho da UC (entra pela direita) com abas Instrumento Avaliativo e Complementar / folha Níveis de desempenho com as capacidades avaliadas / registros com situação e período |
| Financeiro › Cobranças (`/financeiro`) | Voltar / abas / Filtrar › Aplicar ou Limpar filtro / Selecionar todos / copiar / (i) | Home (sai pela direita) / Cobranças, Meus cartões e Contratos vigentes (troca na hora) / cobranças filtradas e "Filtrar (n)", ordenadas pelo vencimento mais recente, ou todas de volta / marca as cobranças da lista / copia a linha digitável / dica com o curso |
| Financeiro › ações da cobrança | valor ou baixar / QR-code / olho (cartão) / Baixar selecionados | boleto em tela cheia (baixar, Enviar por e-mail) / diálogo "Pagar com QR-code" (copiar código, compartilhar) / folha "Cartão vinculado" / aviso "Download de n cobranças iniciado" ou, sem nenhuma marcada, "Selecione ao menos uma cobrança para baixar" (IRPF sem ação, como no Figma) |
| Financeiro › Meus cartões (`/financeiro?aba=cartoes`) | Excluir › Excluir ou Cancelar / Novo cartão › Escanear cartão / Salvar | diálogo "Você está preste a excluir um cartão"; Excluir tira o cartão da lista / folha "Novo cartão de crédito"; Escanear preenche número, validade e nome / valida os campos e o cartão entra no grupo (SENAI ou SESI) de onde a folha foi aberta |
| Financeiro › Contratos vigentes (`/financeiro?aba=contratos`) | contrato / Voltar / Alterar pagamento | Detalhes de contratos (entra pela direita) / volta à aba (sai pela direita) / aviso "Alterações na forma de pagamento apenas na versão web." · estado "Sem contrato vigente": "Nenhum contrato vigente disponível" |
| Perfil (`/perfil`) | matrícula (copiar) / Dados pessoais, Contato, Polo EaD, Endereço, Alterar senha / Termos de uso, Política de privacidade / Tema escuro / Sair | copia o número / telas internas (entram pela direita) / folhas de texto (sobem) / só liga e desliga por enquanto / sem ação até a tela de login · perfil Responsável da casca: Responsáveis no lugar de Polo EaD e "Aviso legal" abaixo de Termos de uso |
| Perfil › Dados pessoais, Endereço e Polo EaD (`/perfil/dados`, `/perfil/endereco`, `/perfil/polo`) | Voltar | Perfil (sai pela direita). Somente leitura, sem "Salvar", com o aviso da secretaria; o Polo EaD tem o estado "Nenhum polo cadastrado" |
| Perfil › Contato (`/perfil/contato`) e Alterar senha (`/perfil/senha`) | radio / tipo do telefone / Adicionar e-mail ou telefone (estado "Com edição") / Salvar | e-mail preferencial / menu com 8 tipos / campo vazio editável / ativo só com alteração: "Contato atualizado" · senha: regras verdes ao cumprir, aviso se a repetição for diferente; Salvar ativo com tudo válido: "Senha alterada" e volta ao Perfil |
| Perfil › Responsáveis (`/perfil/responsaveis`, perfil Responsável) | aba do responsável / Voltar | troca na hora os Dados Pessoais e os Contatos (somente leitura, telefones com o ícone do tipo) / Perfil (sai pela direita) |
| Perfil Responsável (casca) | todas as telas do app | iguais ao Estudante Padrão (Home com o logo SESI, os 4 cursos do Desempenho, Financeiro), no tema verde; só o Perfil muda (Responsáveis e Aviso legal) |
| Notificações › configurações (`/notificacoes/configuracoes`) | engrenagem / Manter todas as notificações / interruptor / Notificações via e-mail ou Whatsapp | Notificações Push (entra pela direita) / liga ou desliga todas as push / liga ou desliga o item / telas de e-mail (6 itens) e WhatsApp (3 itens), entrando pela direita; as escolhas ficam guardadas enquanto o protótipo está aberto |
| Pendência de Documentação (`/pendencia-documentacao`) | entrada: pendência "Regularize…" nas Notificações ou o item do menu Mais opções / abas / curso / documento | lista de cursos / Pendente (7), Em análise (3) e Aprovada (cursos com tudo aprovado), trocam na hora / documentos do curso (entra pela direita) / detalhe do documento (fase 2) · estado "Nenhum documento pendente" |
| Pendência › documento (`/pendencia-documentacao/documento`) | entrar num reprovado / Ver mais / olho / tipo + arquivo / Enviar documento | alerta "Documento reprovado" / histórico completo / folha Histórico de status / botão liberado (só com o documento pendente) / "Documento enviado"; passa a Em análise e o histórico ganha o envio |
| Documentos (`/documentos`) | entrada: item "Documentos" do menu Mais opções / Voltar / pasta | lista de pastas (Manual do Estudante, Calendário Acadêmico) / Home (sai pela direita) / arquivos da pasta `/documentos/pasta?pasta=…` (entra pela direita) · estado "Nenhum documento disponível" |
| Documentos › pasta (`/documentos/pasta`) | Voltar / cartão do arquivo | lista de pastas (sai pela direita) / visualizador do arquivo em tela cheia (imagem do documento; baixar salva a imagem; fechar volta à pasta) |
| Certificados (`/certificados`) | entrada: item "Certificados" do menu Mais opções / Voltar / seletor do curso / certificado | lista / Home (sai pela direita) / folha "Selecione o curso" com os cursos do perfil; a lista muda conforme o curso (sem certificados: "Nenhum certificado", seletor sem caixa) / visualizador em tela cheia (baixar salva a imagem; "Enviar por e-mail" ainda sem ação; fechar volta à lista) · estado "Nenhum certificado" |
| Assinatura de documentos (`/assinatura-documentos`) | entrada: item do menu Mais opções / Voltar / abas Aguardando · Assinado / termo aguardando | lista / Home (sai pela direita) / trocam na hora (vazio: "Nenhum documento disponível") / Visualizar documento `/assinatura-documentos/documento` (entra pela direita) · estados "Depois de assinar" e "Nenhum documento disponível" |
| Assinatura › documento | fechar / rolagem / barra de páginas / baixar / Enviar via e-mail / Assinar | lista (sai pela direita) / páginas do termo / primeira, anterior, próxima e última página (rola até ela) / "Baixando documento" até 100% → "Arquivo baixado!" e salva o termo / sem ação / diálogo "Assinar documento": Cancelar fecha; Assinar volta à lista na aba Aguardando (vazia, entra pela direita) com a confirmação "Documento assinado!" e o termo passa para Assinado com a data e hora do momento (guardado enquanto o protótipo está aberto) |
| Carteira de transporte público (`/carteira-transporte`) | entrada: item do menu Mais opções / Voltar / Compartilhar / Não compartilhar / termo / histórico | carteira / Home (sai pela direita) / termo de aceite `/carteira-transporte/termo` (entra pela direita) / "Remover compartilhamento": confirmar volta ao não compartilhado com "Compartilhamento removido" / termo em tela cheia com "Enviar por e-mail" (sem ação) / folha "Histórico de aceite" (cada compartilhar e remover acrescenta uma linha com a data e hora) · estados "Compartilhado" e "Nenhuma empresa de transporte" |
| Carteira › termo de aceite | fechar / setas / baixar / Assinar | carteira / páginas / "Baixando documento → Arquivo baixado!" / confirmação com os dados compartilhados → "Termo assinado com sucesso!" → OK volta à carteira já compartilhada |
| Pesquisas e Feedback (`/pesquisas-satisfacao`) | entrada: item do menu Mais opções e as configurações de Notificações / Voltar / Todas matrículas / pesquisa / SESI concluída ou "Temos respostas pra você!" | lista / Home (sai pela direita) / menu de matrículas: filtra as pesquisas de curso (grupo sem pesquisa: "Sem pesquisas disponíveis"; Feedback sobre Serviços sempre aparece) / responder (entra pela direita; enviada nesta sessão abre a Conclusão) / respostas do feedback (entra pela direita) · perfil Responsável: aviso laranja · estados "Pesquisa de Entrada sem pesquisa" e "Nenhuma pesquisa disponível" |
| Pesquisa › responder (`/pesquisas-satisfacao/responder?pesquisa=…&passo=…`) | Voltar / emoji, rádio ou texto / anterior / próximo / "Enviar feedback" / Sair na Conclusão | lista (sai pela direita) / guarda no rascunho ("Salvando..." e depois "Em rascunho"; a lista mostra "Em andamento") / passo anterior (sai pela direita) / próximo passo (entra pela direita), só com as perguntas do passo respondidas; no último passo abre "Enviar feedback": Cancelar volta à lista, Enviar abre a Conclusão (`/pesquisas-satisfacao/concluida`) e a pesquisa passa a Concluído / lista |
| Pesquisa › respostas (`/pesquisas-satisfacao/respostas?pesquisa=…`) | entrada: cartão SESI concluído ou "Temos respostas pra você!" / Voltar / cartão da resposta / anexo Resultados | respostas da equipe (o primeiro já aberto) / lista (sai pela direita) / abre e fecha / visualizador de arquivo em tela cheia (baixar salva a imagem) |
| Identificação Estudantil (`/identificacao-estudantil`) | entrada: cartão "Identificação Estudantil" do Quadro de horário da Home ou o item do menu Mais opções / Voltar | carteirinha da instituição do perfil (Padrão e Responsável = SESI, Uni Senai = UNI SENAI, outros cursos = SENAI), com a animação a cada abertura (vidro pequeno → cresce → conteúdo entra → anel) e o anel girando; escuro quando o "Tema escuro" do Perfil está ligado / Home (sai pela direita) · estado "Nenhuma identificação estudantil" |
| Menu de serviços | cada item | tela do serviço |
| Notificações | engrenagem | configurações de notificações |
Destinos ainda não prototipados abrem uma tela "em construção" com o nome do quadro do Figma.

## Perfis
- **Estudante**: usa o app no celular; vê apenas os próprios dados (horário, notas, documentos e financeiro).

## Home do Estudante
- A Home mostra o quadro de horário do dia, atalhos de acesso, notas recentes e publicações do blog.
- A navegação inferior tem 5 itens: Início, Agenda, Notas, Mensagens e Perfil.

## Pendências
- A validar: origem dos dados de horário e notas (integração com o sistema acadêmico).

## Percurso (histórico de decisões)
- Tela de teste da Home reproduzida do Figma "Espaço do Estudante - EducaUI" (Home - Main).
