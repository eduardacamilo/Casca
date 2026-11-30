# Regras do fluxo — Espaço do Estudante
Registro das regras de negócio do Espaço do Estudante e do percurso decidido. Atualizar a cada decisão nova (sem detalhes visuais nem da casca). A sequência fica em [`mapa-de-processos.md`](./mapa-de-processos.md) e o panorama em [`nucleo-sistema.md`](./nucleo-sistema.md).

**Em construção.** As regras abaixo são o ponto de partida; complete com as HUs e decisões do produto.

## Fluxos (na ordem em que acontecem no sistema)
1. **Home do Estudante** (`/home-estudante-mobile`): o estudante abre o app e vê horário do dia, acessos rápidos, notas e blog.
2. **Notificações** (`/notificacoes`): abas Pendências (boletos e documentos a resolver), Avisos (com não lidos e "Marcar como lidas") e Notícias; aviso e notícia abrem o detalhe em folha.

3. **Descubra seu futuro** (`/descubra-seu-futuro`): estudante novo toca no banner de desconto da Home, responde 3 perguntas (área, objetivo, horas por semana) e recebe cursos recomendados por área.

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
| Home (estudante novo) | banner de desconto | Descubra seu futuro |
| Barra inferior | Início, Desempenho, Financeiro, Notificações, Perfil | telas das abas |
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
