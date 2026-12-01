# Plano de implementação — Financeiro

Figma: "Espaço do Estudante - EducaUI", seção **Financeiro - NOVO** (nó `96862:44806`). Objetivo: telas idênticas ao
Figma (medidas, cores, textos, ícones Material Symbols Rounded preenchidos), com a navegação e as animações do
protótipo do Figma e os cenários abaixo. Hoje `/financeiro` abre a tela "em construção".

## 1. Mapa do fluxo (quadros do Figma)

| Bloco do Figma | Quadro | Conteúdo | Leva a |
|---|---|---|---|
| **Início** | Financeiro `44807` | topo branco "Financeiro" com Voltar (→ Home, sai pela direita); abas em pílula **Cobranças · Meus cartões · Contratos vigentes**; botões **IRPF** (download) e **Filtrar**; "Selecionar todos" + "Baixar selecionados"; **Resumo** (barra Pagos 10 / Vencido 03 / A vencer 02); aviso "Alterações na forma de pagamento apenas na versão web."; 4 cobranças (`Card_Payment_Finance`); barra inferior com Financeiro ativo | Filtrar → folha Filtro `45047`; abas → `44863` / `44893` |
| | Filtro aplicado `44839` | "Filtrar (1)" e só cobranças **Vencidas** (Boleto e Cartão de crédito) | Filtrar → folha `45076` (Limpar) |
| | ModalSheet - Filter `45047` / `45076` | Exibir (chips: Todos, Aguardando, A vencer, Vencido, Pago, Cancelado), Cursos (campo com menu `Dropdown status pagamento` `45030`: Todos / Técnico em Desenvolvimento de jogos / de Sistemas), Ano (2024), Método de pagamento (chips: Todos, Cartão de crédito, Cartão de crédito recorrente, Boleto/Pix); **Limpar filtro** e **Aplicar** | Aplicar → `44839`; Limpar → `44807` |
| | Tooltip `45105` | botão (i) da cobrança: "Superior de Tecnologia em Análise e Desenvolvimento de Sistemas - GR ADSI 2024/2 1 - A distância - Adilson Ariel Frenzel Bernardes" | — |
| | Modal sheet - Cartão vinculado `45106` | botão "olho" das cobranças em cartão: Vencimento, Parcela R$ 59,40, cartão {apelido} •••• 123 | fechar |
| **Boleto** | Modal visualizar boleto `44991` | toque no valor ou no botão download: boleto em tela cheia (SGN-…), baixar, "Enviar por e-mail", fechar | fechar → Financeiro |
| **Pagar com QR-code** | Modal - pagar com qr code `45015` | botão QR: diálogo "Pagar com QR-Code", QR, texto de instrução, "Copiar código de barras", "Compartilhar" | fechar |
| **Meus cartões** | Gestão de Cartões `44863` / `44878` | dois grupos: "Meus cartões — Apenas cartões salvos em serviços do SENAI…" e "…do SESI…", 3 cartões cada ({apelido} •••• 1234, **Excluir**) e **Novo cartão** | Excluir → `44995`; Novo cartão → folha `44992` |
| | ModalSheet - Credit_Card `44992` | "Novo cartão de crédito": aviso de segurança, aviso da cobrança com devolução, Número, Validade, CVV, Nome no cartão, Apelido (opcional), **Escanear cartão** e **Salvar** | fechar |
| | Modal - excluir cartão `44995` | "Você está preste a excluir um cartão", cartão, **Excluir** e **Cancelar** | ambos → Meus cartões |
| **Contrato vigente** | Contratos vigentes `44893` | cartões SENAI (Ensino Médio - EM EM 2023/1 M6, Matrícula 1809590) e SESI (Ensino Fundamental …) | cartão → `44929` (entra pela direita) |
| | Detalhes de contratos `44929` | topo com o curso (SENAI, Ensino Médio, turma, matrícula); aluno "Ruan Alves Petriz Junior", Tipo: Rematrícula; **Informações de Contrato** (nº, data, vencimento dia 15, parcelas 5x R$ 59,40); **Política de Desconto**; **Forma de pagamento** (cartão / Boleto / Pix); CH mínima, parcelas, porcentagem -50%, total R$ 594,00, "Você irá pagar R$ 297,00"; **Alterar pagamento**; **Anexos** (Contrato 100 KB) | Voltar → lista |
| **Sem Rematrícula** | Contratos vigentes `44908` | estado vazio "Nenhum contrato vigente disponível" | — |

Situações da cobrança (`Card_Payment_Finance`, Tag sm): **A vencer** (Warning), **Aguardando** (Brand),
**Vencida** (Danger), **Pago** (Positive); parcela "n/5" (Tag Neutral Primary); linha digitável com copiar;
"Venc.: data • Em 10 dias"; valor 14/20 Medium; "Pagamento via:" Pix / Cartão de Crédito / Boleto; ações
(botões 50×30 com contorno): ver cartão vinculado (visibility), QR-code, download.

## 2. Componentes

Reaproveitar: `BarraTopoApp` (topo branco), `AbasPilula` (abas da tela), `BarraNavegacao` (via `RodapeEstudante`),
`FolhaModal` (folhas), `ChipFiltro`, `CampoSelecao`, `AlertaAcao`/`Alert_Action`, `Etiqueta`, `ResumoFrequencia`
(barra de 3 cores, com rótulos próprios), `VisualizadorBoletim` (boleto), `DocumentoAnexado`, `CaixaValores`,
`DialogoConfirmacao` como base dos diálogos centrados, `EmptyState`.

Novos em `design-system/componentes/financeiro.tsx` (com vitrine e `docs/design-system.md`):
- `CartaoCobranca` (Card_Payment_Finance): seleção, situação, parcela, linha digitável com copiar, vencimento e
  prazo, valor, (i) com dica, forma de pagamento e as ações.
- `ResumoCobrancas` (barra Pagos / Vencido / A vencer).
- `CartaoSalvo` (cartão {apelido} •••• 1234 com Excluir) e `GrupoCartoes` (título, aviso SENAI/SESI, Novo cartão).
- `FolhaFiltroFinanceiro`, `FolhaCartaoVinculado`, `FolhaNovoCartao` (campos com máscara do Figma).
- `DialogoQrCode` e `DialogoExcluirCartao` (Base UI Dialog centrado, como os outros diálogos).
- `CartaoContrato` (SENAI/SESI) e os blocos do detalhe do contrato.

## 3. Rotas, estados e dados

- `/financeiro?aba=cobrancas|cartoes|contratos` (aba em pílula; troca na hora, como no Figma) e
  `/financeiro/contrato?id=…` (detalhe, entra pela direita; Voltar sai pela direita).
- Dados fictícios em `telas/financeiro/dados.ts`; filtro funcionando de verdade sobre as cobranças (situação, curso,
  ano, método), com "Filtrar (n)".
- Estados de preview: cobranças com dados × sem cobranças; contratos com dados × "Nenhum contrato vigente" (`44908`);
  cartões com dados × sem cartões salvos (a confirmar: o Figma não tem esse vazio).
- Registro em `telas.ts`, tirar `financeiro` de `telasEmConstrucao`, jornada "Financeiro" em `dados.ts` e regras em
  `docs/fluxo.md`. A barra inferior já leva a `/financeiro`.

## 4. Fases

1. **Cobranças** (feita): tela, abas, Resumo, aviso, cartões de cobrança, seleção, copiar código, dica (i), filtro (folha,
   menu de cursos, filtro aplicado, limpar).
2. **Ações da cobrança** (feita): boleto (visualizar, baixar, enviar por e-mail), QR-code, cartão vinculado, IRPF e "Baixar
   selecionados".
3. **Meus cartões** (feita): grupos SENAI/SESI, novo cartão (folha com campos), excluir cartão (diálogo).
4. **Contratos vigentes** (feita): lista, detalhe do contrato, anexo e estado sem contrato.

Em cada fase: ler a árvore de cada quadro, exportar imagens (QR, boleto), montar com os componentes, ligar as
interações, comparar com capturas do Figma e registrar no `fluxo.md`.

## 5. Decisões

1. **IRPF**: fica como no Figma, sem destino (o botão não faz nada). **Baixar selecionados** mostra um aviso de
   download das cobranças marcadas (sem nenhuma marcada, o aviso pede para selecionar).
2. **Alterar pagamento** (detalhe do contrato) abre um diálogo com o aviso "Alterações na forma de pagamento apenas na
   versão web. Acesse pelo navegador para continuar."
3. **Detalhe do contrato**: cabeçalho do curso sem as abas Boletim/Notas/Frequência/Plano copiadas do Desempenho.
4. **Escanear cartão** simula a leitura: preenche número, validade e nome (o CVV continua para digitar).
5. **Perfis**: o Financeiro é igual para todos os perfis de estudante por enquanto.
6. A anotação solta `Alert_Action` (pesquisa de satisfação do responsável) na seção é de outro fluxo e fica de fora.