# Plano de implementação — Pendência de Documentação

Figma: "Espaço do Estudante - EducaUI", seção **Pendência de Documentação - NOVO** (nó `96862:77121`). Objetivo: telas
idênticas ao Figma, com a navegação e as animações do protótipo e os cenários abaixo. Hoje `/pendencia-documentacao` abre
a tela "em construção"; o menu "Mais opções" da Home já leva a ele.

## 1. Mapa do fluxo (quadros do Figma)

| Bloco | Quadro | Conteúdo | Leva a |
|---|---|---|---|
| **Entradas** (Especificações `77569`) | Notificações › Pendências; menu Mais opções | pendência "Regularize as pendências de documentação para sua matrícula" (ícone com +) e o item "Pendência de Documentação" com ponto vermelho | a lista de cursos |
| **Lista** | Pendência de Documentação - 1 `77124` · Em análise `77139` · vazio `207600` | fundo #F2F4F6, Voltar (→ Home, sai pela direita), ícone, título 22/28, "Envie os documentos solicitados e acompanhe o fluxo."; abas em pílula **Pendente (7) · Em análise (3) · Aprovada**; um cartão por curso (situação com contagem, curso, matrícula); vazio "Nenhum documento pendente" | curso → documentos do curso (entra pela direita) |
| **Documentos do curso** | Doc Pendente 1 `77155` | topo na cor principal com Voltar e o cabeçalho do curso (matrícula, tipo); "Documentos solicitados" com os documentos (situação Pendente / Em análise / Aprovado; aviso "Documento reprovado" com contador) | documento → detalhe (entra pela direita) |
| **Detalhe do documento** | Doc Pendente 2 `77182` (pendente, com arquivos) · `77249` (enviado) · 3 `77312` (em análise) · 3.1 `77446` (Ver mais) · `77379` (concluído) | documento e situação; **Histórico de status** (linha do tempo: solicitado, enviado, reprovado, em análise, mudança de tipo, concluído; "Ver mais / Ver menos"; olho nos eventos com arquivo); **Enviar Documento**: tipo (menu `77541`: RG, CPF, CNH, Passaporte/RNE do estudante), "Escolher arquivo", formatos, arquivos anexados com remover; barra "Enviar documento" (desativada sem tipo e arquivo; desativada também em análise/concluído) | olho → folha Histórico de status `77168` (reprovado: justificativa e arquivo) / `77175` (envio do estudante) / `77560` (mudança de tipo); Enviar → diálogo "Documento enviado" `77535` |
| **Diálogos** | Modal - Alerta de reprovação `77516` · Alerta de envio `77535` | "Documento reprovado" com ocorrência, código do responsável e justificativa; "Documento enviado" | OK fecha |

## 2. Componentes

Reaproveitar: `BarraTopoApp`, `CabecalhoDesempenho` (sem abas), `AbasPilula`, `CartaoCurso`/`CartaoContrato`,
`Etiqueta`, `FolhaModal`, `CampoSelecao`, `EnvioArquivo` / `DocumentoAnexado`, `BarraAcoes`/`BotaoCheio`,
`DialogoConfirmacao`, `EmptyState`.

Novos em `design-system/componentes/pendencias.tsx`: `CartaoDocumento` (documento com situação e aviso de reprovação),
`LinhaDoTempoStatus` (histórico com marcadores — check rosa, reprovado vermelho, atual com anel —, ver mais/menos e o
olho) e `FolhaHistoricoStatus` (detalhe do evento).

## 3. Rotas, estados e dados

- `/pendencia-documentacao` (lista, aba por endereço), `/pendencia-documentacao/curso?curso=…`,
  `/pendencia-documentacao/documento?curso=…&doc=…`.
- Dados em `telas/pendencias/dados.ts`; enviar um documento muda a situação para "Em análise", acrescenta "Documento
  enviado" ao histórico e mostra o diálogo (fica guardado enquanto o protótipo está aberto).
- Estados de preview: lista com pendências × vazia.
- Ligar a pendência da aba Pendências das Notificações e o item do menu ao fluxo; jornada e `fluxo.md`.

## 4. Fases

1. **Lista e documentos do curso** (feita) (abas, cartões, vazio, cabeçalho do curso, lista de documentos) e as entradas
   (notificação e menu).
2. **Detalhe do documento** (feita): histórico de status (ver mais/menos, folhas do olho), envio (tipo, arquivos, enviar,
   diálogo) e os estados pendente / reprovado / em análise / concluído; diálogo de reprovação.

## 5. Decisões

1. **Alerta de reprovação** (`77516`): abre ao entrar na tela de um documento reprovado.
2. **Aba "Aprovada"**: cursos com todos os documentos aprovados (situação "Aprovada").
3. **Nomes dos documentos**: seguir a lista do curso (`77155`: comprovante de identidade do aluno, do responsável legal,
   de vacinação); a lista escondida "Documentos pessoais / escolares" fica de fora.
4. **Perfil Responsável**: igual ao Estudante por enquanto.
5. **Entradas**: só a pendência das Notificações e o item do menu Mais opções (sem aviso na Home).