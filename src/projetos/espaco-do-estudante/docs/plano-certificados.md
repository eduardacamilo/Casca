# Plano de implementação — Certificados

Figma: "Espaço do Estudante - EducaUI", seção **Certificados** (nó `96862:7293`). Objetivo: telas idênticas ao Figma, com a
navegação do protótipo. Hoje `/certificados` abre a tela "em construção"; o menu Mais opções da Home já leva até ela
(rota `certificados` em `telas/rotas-estudante.ts`).

## 1. Mapa do fluxo (quadros do Figma)

| Quadro | Conteúdo | Leva a |
|---|---|---|
| **Certificado** `96862:7313` (instância do componente `[template] Certificados` `96862:7297`) | fundo #F2F4F6; Voltar; cabeçalho de destaque (ícone Certificado 48×48, "Certificado" 22/28, "Acesse seus diplomas, certificado e históricos." 12/16); **seletor do curso**: caixa com borda #E1E7F8 raio 8, padding 8, "SENAI - Técnico em Desenvolvimento de Sistemas" (16/24 Bold, cortado com reticências), "T DESI 2023/1 N1- 123123123" (12/16 #8B8B97) e botão com seta para baixo (`arrow_drop_down`); grade de cartões com quebra de linha, 8px entre eles (Card_Arquivo_Date_Size, 160 de largura, branco, borda #E1E7F8, raio 16, padding 8): miniatura 94px (raio 12, borda) + título 12/16 + "data • tamanho": **Certificado Final** (01/09/2024 • 150 KB) e **Participação de Evento** (15/10/2024 • 130 KB) | Voltar → Home (sai pela direita); cartão **Certificado Final** → visualizador `7294` (sobreposição); o seletor do curso e o cartão Participação de Evento **não têm interação** no Figma |
| **Visualizador** `96862:7294` (ModalView_Image_File_Types, variante "Botão de ação") | o mesmo visualizador de Documentos (título "Certificado Final", baixar, fechar, imagem do diploma) **mais** a barra inferior com o botão branco "Enviar por e-mail" (340×40, pílula, texto 14 Medium na cor principal) | fechar volta à lista; "Enviar por e-mail" sem interação no Figma |
| **Sem Certificado / Empty State** `96862:7315` | mesma tela com o seletor do curso (aqui **sem a caixa com borda**) e a ilustração de certificado com "Nenhum certificado" | — |
| Etiquetas "Início" `7296`, "Sem Certificado Empty State" `7336`, `Frame 29520` `7337` (vazio) | anotações do Figma | não implementar |

Camadas ocultas: o quadro vazio guarda uma lista oculta "Unidades" (vinda do Requerimento) com link para "Modal sheet - Período"
da página "↳ Ignorar"; por ser oculta e de outra área, não entra.

## 2. Componentes

Reaproveitar: `CabecalhoTela`, `BarraTopoApp`, `TelaMobile`, transições, `VisualizadorArquivo` (Documentos), ilustração de
estado vazio do EducaUI (certificado).

Novos / ampliados:
- `CartaoArquivoMiniatura` (Card_Arquivo_Date_Size, Device=Mobile): miniatura, título e "data • tamanho" — em
  `componentes/documentos.tsx` (família Card_File).
- `SeletorCurso` (caixa do curso com seta): com e sem a caixa com borda (as duas versões do Figma).
- `VisualizadorArquivo` ganha a variante com ação na barra inferior (`acao`, ex.: "Enviar por e-mail").
- Ícone Certificado (48×48) e as imagens dos dois certificados exportados do Figma.

## 3. Rotas, estados e dados

- `/certificados` (lista); visualizador como sobreposição, sem rota.
- Dados em `telas/certificados/dados.ts` (curso, certificados com data, tamanho, miniatura e imagem).
- Estados de preview: com certificados × vazio ("Nenhum certificado").
- Substituir a entrada `certificados` em `telas/em-construcao`; registrar em `telas.ts` (perfis `['Estudante','Responsável']`),
  jornada em `dados.ts`, linha em `docs/fluxo.md`, vitrine e `design-system.md`.

## 4. Fases

Área curta (3 quadros): **uma fase só** (feita) — lista, estado vazio e visualizador com "Enviar por e-mail".

## 5. Pontos para decidir

1. **Cartão "Participação de Evento"**: no Figma só o Certificado Final abre o visualizador. Faço o segundo abrir também
   (com a imagem dele), ou deixo sem ação como no Figma?
2. **Seletor do curso**: tem seta, mas nenhuma interação no Figma. Deixo só visual, ou abro uma folha para escolher entre os
   cursos do estudante (com a lista de certificados mudando por curso)?
3. **"Enviar por e-mail"**: sem destino no Figma. Deixo sem ação, ou simulo (ex.: aviso "Certificado enviado para o seu e-mail")?
4. **Baixar** no visualizador: simulo como em Documentos (salva a imagem)?
5. **Seletor no estado vazio**: o Figma mostra o curso sem a caixa com borda no quadro vazio. Mantenho essa diferença ou uso a
   caixa nos dois estados?
6. **Responsável**: idêntico ao Estudante Padrão, só no tema verde (regra geral). Confirmar.

## 6. Decisões

1. **Participação de Evento**: abre o visualizador também, com a imagem dele.
2. **Seletor do curso**: abre uma folha para escolher entre os cursos do estudante; a lista de certificados muda conforme o curso.
3. **Enviar por e-mail**: sem ação por enquanto.
4. **Baixar**: simulado como em Documentos (salva a imagem).
5. **Seletor no estado vazio**: mantém a diferença do Figma (sem a caixa com borda).
6. **Responsável**: idêntico ao Estudante Padrão por enquanto, só no tema verde.
