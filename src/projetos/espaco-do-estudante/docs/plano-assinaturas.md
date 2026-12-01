# Plano de implementação — Assinatura de documentos

Figma: "Espaço do Estudante - EducaUI", seção **Assinatura de documentos** (nó `96862:13312`). Objetivo: telas idênticas ao
Figma, com a navegação do protótipo. Hoje `/assinatura-documentos` abre a tela "em construção"; o menu Mais opções da Home
já leva até ela (rota `assinaturas` em `telas/rotas-estudante.ts`).

## 1. Mapa do fluxo (quadros do Figma)

O protótipo conta uma história em dois momentos: **antes de assinar** (o termo está em Aguardando; Assinados vazio) e
**depois de assinar** (Aguardando vazio; o termo aparece em Assinados com data e hora).

| Quadro | Conteúdo | Leva a |
|---|---|---|
| **Assinatura de documentos** `13313` (Aguardando) | barra branca com Voltar e título "Assinatura de documentos"; abas em pílula **Aguardando · Assinado**; fundo #F2F4F6; cartão do documento (Card_Doc_Image_Title_Local): miniatura do termo (SESI, "TERMO DE ACEITE"), **Rematrícula - 2026** (Bold), "Técnico em Desenvolvimento de Sistemas", "Tubarão (SC)", "{nome do estudante} - {matricula}" e a etiqueta laranja **Aguardando assinatura** | Voltar → Home (sai pela direita); aba Assinado → Assinados vazio `13323`; cartão → Visualizar documento `13352` (entra pela direita) |
| **Assinados Empty** `13323` | aba Assinados ativa; ilustração de pasta, "Nenhum documento disponível" e "Assim que estiverem disponíveis, você receberá uma notificação." | aba Aguardando → `13313` |
| **Visualizar documento** `13352` | topo com o título "Rematricula" e botão fechar; páginas do documento com rolagem vertical (termo de compartilhamento de dados SESI SENAI, várias páginas); barra de páginas com primeira / anterior / próxima / última; barra inferior: baixar (ícone), **Enviar via e-mail** (contorno) e **Assinar** (cheio) | Assinar → diálogo "Assinar documento" `13357` (seta do Figma); "Enviar via e-mail" → "Baixando documento" `13370` (reação do Figma) |
| **Modal - confirmar assinatura** `13357` | "Assinar documento", "Você confirma a assinatura do documento eletronicamente?", **Assinar** (cheio) e **Cancelar** (contorno, texto vermelho) | Assinar → Aguardando vazio `13334` (entra pela direita); Cancelar sem reação |
| **Aguardando Empty** `13334` | aba Aguardando ativa, mesmo estado vazio | aba Assinado → `13345` |
| **Assinado** `13345` | aba Assinado ativa; o mesmo cartão com a etiqueta verde **Assinado** e "10/03/2024 às 10:20" | aba Aguardando → `13334` |
| **Baixando documento** `13370` | diálogo com "Baixando documento", barra de progresso na cor principal e a porcentagem (o Loader troca de variante a cada 0,3 s: 4 passos) | — |
| **Arquivo baixado!** `13374` | diálogo com o check verde em círculo e "Arquivo baixado!" | — (sem ligação no Figma) |
| Etiquetas "Início", "Assinar documento", "Assinado", "Assinados Empty State" | anotações do Figma | não implementar |

## 2. Componentes

Reaproveitar: `BarraTopoApp` (branca), `AbasPilula`, `Etiqueta` (aviso / positivo), `EmptyState`/ilustração `vazio-arquivo`,
`DialogoConfirmacao` (ou o modelo de diálogo centralizado do EducaUI), `BotaoCheio`/`BotaoContorno`, transições.

Novos em `design-system/componentes/assinaturas.tsx` (com vitrine):
- `CartaoDocumentoAssinatura` (Card_Doc_Image_Title_Local): miniatura, título com ano, curso, cidade, estudante e matrícula,
  situação (Aguardando assinatura / Assinado + data e hora).
- `VisualizadorDocumento`: tela cheia com título, fechar, páginas roláveis, barra de páginas (primeira/anterior/próxima/
  última, levando à página) e a barra de ações (baixar, Enviar via e-mail, Assinar).
- `DialogoProgresso` ("Baixando documento" com barra e porcentagem) e `DialogoSucesso` ("Arquivo baixado!" com check verde).
- Imagens exportadas do Figma: miniatura do termo e as páginas do documento.

## 3. Rotas, estados e dados

- `/assinatura-documentos?aba=aguardando|assinado` (lista) e `/assinatura-documentos/documento` (visualizar, entra pela direita).
- Dados em `telas/assinaturas/dados.ts`; assinar muda o documento para Assinado com a data e hora atuais e volta à lista
  (fica guardado enquanto o protótipo está aberto).
- Estados de preview: antes de assinar × depois de assinar × sem documentos (vazio nas duas abas).
- `{nome do estudante} - {matricula}` vira dado plausível (ex.: "Talya Fernandes - 1809590").
- Substituir a entrada `assinaturas` em `telas/em-construcao`; registrar em `telas.ts` (perfis `['Estudante','Responsável']`),
  jornada, `fluxo.md`, vitrine e `design-system.md`.

## 4. Fases

1. (feita) **Lista** (abas, cartão nas duas situações, estados vazios) e **Visualizar documento** (páginas, barra de páginas).
2. (feita) **Assinar** (diálogo de confirmação, documento passa a Assinado) e **baixar** (Baixando documento → Arquivo baixado!).

## 5. Pontos para decidir

1. **Ligações do Figma que parecem trocadas**: no protótipo, "Enviar via e-mail" abre "Baixando documento" e o botão de baixar
   não faz nada; o Assinar só abre o diálogo por uma seta (sem reação). Corrijo para: **baixar** → Baixando documento →
   Arquivo baixado!, **Assinar** → diálogo de confirmação, e **Enviar via e-mail** sem ação (como em Certificados)?
2. **Depois de assinar**: o Figma leva ao Aguardando vazio (`13334`). Volto à lista nessa aba (o termo passa para Assinados com a
   data e hora do momento) ou abro direto a aba Assinado?
3. **Cancelar** no diálogo e **fechar** no visualizador: sem reação no Figma. Cancelar fecha o diálogo e fechar volta à lista
   (sai pela direita)?
4. **"Arquivo baixado!"**: depois da barra chegar a 100%, mostro esse diálogo por alguns segundos (ou até tocar fora) e
   salvo um arquivo de exemplo (a imagem/PDF do termo), como no baixar de Documentos?
5. **Barra de páginas** (primeira / anterior / próxima / última): sem reação no Figma. Faço rolar até a página
   correspondente?
6. **Título das abas**: o Figma alterna "Assinado" (`13313`, `13345`) e "Assinados" (`13323`, `13334`). Qual usar?
7. **Responsável**: idêntico ao Estudante Padrão, só no tema verde (regra geral). Confirmar.

## 6. Decisões

1. **Ligações trocadas**: corrigir. Baixar → Baixando documento → Arquivo baixado!; Assinar → diálogo de confirmação; Enviar via e-mail sem ação.
2. **Depois de assinar**: mantém o Figma, volta à lista na aba Aguardando (vazia); o termo passa para Assinado com a data e hora.
3. **Cancelar / fechar**: Cancelar fecha o diálogo; fechar do visualizador volta à lista.
4. **Arquivo baixado!**: aparece depois da barra chegar a 100% e salva um arquivo de exemplo.
5. **Barra de páginas**: primeiro ficou só visual; depois a usuária pediu que as setas passem de página: primeira, anterior,
   próxima e última rolam até a página correspondente.
6. **Aba**: "Assinado".
7. **Responsável**: igual ao Estudante Padrão por enquanto, no tema verde.
8. **Confirmação da assinatura** (pedido da usuária depois da fase 2; não existe no Figma): ao voltar à lista aparece
   "Documento assinado!" no modelo do "Arquivo baixado!" (check verde, sem botão, fecha ao tocar fora ou em 2,5 s).
