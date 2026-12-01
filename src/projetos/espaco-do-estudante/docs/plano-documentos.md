# Plano de implementação — Documentos

Figma: "Espaço do Estudante - EducaUI", seção **Documentos** (nó `96862:7262`). Objetivo: telas idênticas ao Figma, com a
navegação do protótipo. Hoje `/documentos` abre a tela "em construção"; o item "Documentos" do menu Mais opções da Home
já leva até ela (rota `documentos` em `telas/rotas-estudante.ts`).

## 1. Mapa do fluxo (quadros do Figma)

| Quadro | Conteúdo | Leva a |
|---|---|---|
| **[template] Documentos** `96862:7263` (lista de pastas) | fundo #F2F4F6; Top App Bar (Voltar); cabeçalho de destaque: ícone Documentos 48×48, título "Documentos" (22/28), descrição "Acesse os documentos disponibilizados pela instituição" (12/16); duas pastas lado a lado (Card_File_Folder, Type=Vertical Folder, 98×102, ícone de pasta): **Manual do Estudante** e **Calendário Acadêmico** | Voltar → Home (`Home - Main` `96862:8736`); pasta Manual → `96862:7274`; pasta Calendário → `96862:7281` |
| **Documentos** (Manual) `96862:7274` | Top App Bar com Voltar e título "Manual do estudante" (barra branca, elevação on-scroll); um cartão de arquivo (Card_File_Folder, Type=File Container, 328×56, branco, borda #E1E7F8, raio 16): ícone PDF, **Manual do Estudante** (16/24 negrito), "01/08/2024 • 80 KB" (12/16, #8B8B97) | Voltar → lista de pastas; cartão → visualizador `96862:7288` |
| **Documentos** (Calendário) `96862:7281` | mesmo quadro, cartão **Calendário Acadêmico**, "01/08/2024 • 100 KB" | Voltar → lista de pastas; cartão → visualizador `96862:7290` |
| **Visualizador de arquivo** `96862:7288` / `96862:7290` (ModalView_Image_File_Types) | tela cheia sobre fundo preto 50%; título branco ("Manual do estudante" / "Calendário acadêmico"), botão de baixar (ícone `download` em círculo branco, 40) e botão fechar (FAB pequeno tonal #F2F4F6, ícone `close_small`) no canto direito; imagem 360×544 (foto do documento) centralizada | fechar volta ao quadro anterior |
| **Frame "Início"** `96862:7292` | etiqueta rosa de anotação do Figma (não é tela) | não implementar |

Sem reações de rolagem horizontal. Hover/press do botão Voltar e do botão do visualizador são estados do componente.

## 2. Componentes

Reaproveitar: `CabecalhoTela` (pendencias.tsx; é o Header_Destaque_Tela: ícone, título, descrição), `CabecalhoApp`/`BarraTopoApp`
com Voltar, `TelaMobile` + `RodapeEstudante`, transições `useNavegarComTransicao`, ícones de arquivo de
`design-system/icones/svg` (`arquivos-pdf`, `paginas-documentos`).

Novos em `design-system/componentes/documentos.tsx` (com seção na vitrine):
- `CartaoPasta` (Card_File_Folder / Vertical Folder): pasta 98×102 com ícone Icon_Folder e título.
- `CartaoArquivo` (Card_File_Folder / File Container): ícone do tipo (PDF; variantes de tipo se existirem no Figma) em caixa
  #EDEFF1 raio 8, título, data • tamanho.
- `VisualizadorArquivo` (ModalView_Image_File_Types): tela cheia com título, baixar, fechar e imagem.

## 3. Rotas, estados e dados

- `/documentos` (lista de pastas), `/documentos/pasta?pasta=manual|calendario` (arquivos da pasta); visualizador como
  sobreposição na própria tela da pasta (Figma: ON_CLICK → CLOSE), sem rota.
- Dados em `telas/documentos/dados.ts` (pastas, arquivos, data, tamanho, imagem).
- Substituir a entrada `documentos` em `telas/em-construcao.tsx`; registrar telas em `telas.ts` (perfis `['Estudante','Responsável']`),
  jornada em `dados.ts` e linha em `docs/fluxo.md`.
- Estados de preview: lista com pastas × vazia (a definir, ver pontos abaixo).

## 4. Fases

1. **Lista de pastas e arquivos da pasta** (feita): cabeçalho, pastas, tela Documentos (Manual/Calendário), navegação e transições.
2. **Visualizador de arquivo** (feita): sobreposição com imagem, baixar e fechar; vitrine, `design-system.md`, `fluxo.md`.

Obs.: é uma área curta (4 quadros reais); as duas fases podem virar uma só se preferir.

## 5. Pontos para decidir

1. **Imagem do visualizador**: o Figma usa uma imagem de preenchimento (360×544). Exporto a imagem do Figma como está, ou uso
   uma página de documento ilustrativa diferente para Manual e Calendário?
2. **Baixar**: o botão de baixar sem ação no Figma. Deixo sem ação, ou simulo o download (baixa um PDF/imagem de exemplo)?
3. **Estado vazio**: não há quadro no Figma. Crio um preview "Nenhum documento disponível" (como em Pendências) ou deixo só o que existe?
4. **Pastas e arquivos**: o Figma tem só 2 pastas com 1 arquivo cada. Mantenho exatamente assim, ou incluo mais arquivos
   plausíveis (ex.: Regimento escolar, Calendário por semestre) para o protótipo parecer mais cheio?
5. **Título do cabeçalho da pasta**: o Figma usa "Manual do estudante" nos dois quadros de pasta (o do Calendário ainda mostra
   "Manual do estudante"). Corrijo para "Calendário acadêmico" no segundo (como faço com links errados do Figma)?
6. **Responsável**: segue idêntico ao Estudante Padrão (regra geral), só no tema verde. Confirmar que não há diferença.

## 6. Decisões

1. **Imagem do visualizador**: como está no Figma (exportar a imagem do quadro).
2. **Baixar**: simula o download (baixa um arquivo de exemplo).
3. **Estado vazio**: criar o preview "Nenhum documento disponível" seguindo os outros estados vazios, com as ilustrações do EducaUI.
4. **Pastas e arquivos**: manter como está no Figma (2 pastas, 1 arquivo cada).
5. **Título da pasta Calendário**: não corrigir; mantém "Manual do estudante" como no Figma.
6. **Responsável**: idêntico ao Estudante Padrão, só no tema verde.