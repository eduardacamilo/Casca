# Plano de implementação — Carteira de transporte público

Figma: "Espaço do Estudante - EducaUI", seção **Carteira de transporte púbico** (nó `96862:13378`). Objetivo: telas idênticas ao
Figma, com a navegação do protótipo. Hoje `/carteira-transporte` abre a tela "em construção"; o menu Mais opções da Home já
leva até ela (rota `carteira` em `telas/rotas-estudante.ts`).

## 1. Mapa do fluxo (quadros do Figma)

O fluxo é o consentimento para compartilhar os dados do estudante com a empresa de transporte: **não compartilhado** →
assinar o termo de aceite → **compartilhado** (com termo, histórico e a opção de remover).

| Quadro | Conteúdo | Leva a |
|---|---|---|
| **Carteira de transporte público** `13379` (não compartilhado) | fundo #F2F4F6; Voltar; cabeçalho de destaque (ícone de carteirinha 48, "Carteira de transporte público" 22/28, "Disponibilize seus informações com a empresa de transporte listada para ter acesso a carteira de transporte público"); título do curso **Técnico em segurança do trabalho** (Bold); cartão da empresa (branco, borda): ícone de prédio em caixa rosa, **Auto Viação Chapecó** (Bold), "Compartilhe seus dados com a empresa" e o botão cheio **Compartilhar** | Voltar → Home (sai pela direita); Compartilhar → Visualizar documento `13397` |
| **Visualizar documento** `13397` | o mesmo visualizador da Assinatura de documentos (título **Termo de aceite**, fechar, páginas do termo SESI SENAI com rolagem, setas de página, baixar, Enviar via e-mail, Assinar) | Assinar → diálogo `13430` |
| **Modal - confirmar assinatura** `13430` | "Assinar documento", "Você confirma a assinatura do documento eletronicamente?", "Os dados a baixo serão compartilhados com a empresa **Auto Viação Chapecó:**", "Nome: {nome}", "Curso: {nome do curso}", "Turno: {Turno}"; **Assinar eletronicamente** (cheio) e **Cancelar** (contorno) | Assinar eletronicamente → troca para `13437`; Cancelar fecha |
| **Termo assinado com sucesso!** `13437` | check verde, "Termo assinado com sucesso!" e botão **OK** (contorno) | OK → compartilhado `13388` |
| **Compartilhado** `13388` (o quadro se chama "Central de ajuda" no Figma) | o mesmo cartão com "Seus dados foram compartilhados com a empresa" e três botões: **Não compartilhar** (contorno, texto vermelho), termo (ícone `picture_as_pdf`) e histórico (ícone `history`) | Não compartilhar → diálogo `13446`; termo → visualizador `13407`; histórico → folha `13409` (sobe de baixo) |
| **Termo de aceite** `13407` (ModalView_Image_File_Types, Botão de ação) | visualizador em tela cheia (o mesmo de Certificados): título, baixar, fechar, página do termo e **Enviar por e-mail** | fechar volta |
| **Histórico de aceite** `13409` (folha) | título "Histórico de aceite" e fechar; lista com data • hora à esquerda e a ação à direita: 10/03/2024 • 10:20 Aceite · 10/04/2024 • 11:20 Aceite removido · 10/05/2024 • 09:00 Aceito · 10/06/2024 • 17:00 Aceite removido · 10/07/2024 • 10:20 Aceito (rolagem vertical) | fechar |
| **Remover compartilhamento** `13446` | "Você tem certeza que deseja não compartilhar mais os seus dados com a empresa **Auto Viação Chapecó?**"; **Não compartilhar** (cheio vermelho) e **Cancelar** | Não compartilhar → volta ao não compartilhado `13379`; Cancelar fecha |
| Etiquetas "Inicio", "Assinar documento", "Confirmar", "Documento Assinado", "Visualizar" | anotações do Figma | não implementar |

## 2. Componentes

Reaproveitar: `CabecalhoTela`, `BarraTopoApp`, `CabecalhoDocumento` / `PaginasDocumento` / `BarraDocumento` + `DialogoBaixar`
(Assinatura de documentos), `VisualizadorArquivo` com `acao` (Certificados), `DialogoSucesso`/diálogo centralizado das
assinaturas, `FolhaModal` (histórico), `BotaoCheio` / `BotaoContorno`, transições.

Novos em `design-system/componentes/carteira-transporte.tsx` (com vitrine):
- `CartaoEmpresaTransporte`: ícone da empresa em caixa rosa, nome, texto da situação e as ações (Compartilhar, ou Não
  compartilhar + termo + histórico).
- `DialogoCompartilhar` (confirmação com os dados compartilhados), `DialogoRemoverCompartilhamento` (ação vermelha) e o
  sucesso com botão **OK** (variante do `DialogoSucesso` com botão).
- `FolhaHistoricoAceite` (lista data • hora / ação).
- Ícone da carteirinha (48) e da empresa exportados do Figma.

## 3. Rotas, estados e dados

- `/carteira-transporte` (empresas do curso) e `/carteira-transporte/termo` (Visualizar documento para assinar).
- Dados em `telas/carteira-transporte/dados.ts`; compartilhar e remover mudam a situação da empresa e acrescentam a linha no
  histórico (guardado enquanto o protótipo está aberto).
- Estados de preview: não compartilhado × compartilhado.
- Substituir a entrada `carteira` em `telas/em-construcao`; registrar em `telas.ts` (perfis `['Estudante','Responsável']`),
  jornada, `fluxo.md`, vitrine e `design-system.md`.

## 4. Fases

1. (feita) **Tela da carteira** nos dois estados (cartão da empresa e ações), histórico (folha) e termo (visualizador com Enviar por e-mail).
2. (feita) **Compartilhar** (Visualizar documento → confirmar → sucesso → compartilhado) e **remover** (diálogo → não compartilhado).

## 5. Pontos para decidir

1. **Placeholders do diálogo**: "{nome}", "{nome do curso}", "{Turno}" viram dados plausíveis (ex.: Talya Fernandes, Técnico em
   segurança do trabalho, Noturno)?
2. **Histórico de aceite**: mantenho as 5 linhas fixas do Figma, ou o histórico parte delas e ganha uma linha nova a cada
   compartilhar / remover (com a data e hora do momento)? O Figma alterna "Aceite" e "Aceito": qual palavra uso?
3. **Visualizar documento** (`13397`): fechar, baixar e Enviar via e-mail não têm reação. Fechar volta à carteira, baixar
   repete o "Baixando documento → Arquivo baixado!" da Assinatura e Enviar via e-mail fica sem ação?
4. **Remover compartilhamento**: o Figma volta direto ao não compartilhado. Mostro também uma confirmação (como o
   "Documento assinado!"), ex.: "Compartilhamento removido", ou mantenho só o retorno?
5. **Cursos e empresas**: o Figma tem um curso com uma empresa. Mantenho assim ou mostro os cursos do perfil (como em
   Certificados), cada um com a sua empresa?
6. **Estado sem empresas**: não há quadro no Figma. Crio um preview vazio (ilustração + "Nenhuma empresa de transporte
   disponível") seguindo os outros estados vazios?
7. **Texto do Figma**: "Disponibilize **seus** informações" e "Os dados **a baixo**". Corrijo para "suas informações" e "abaixo"
   ou mantenho como no Figma?
8. **Responsável**: idêntico ao Estudante Padrão, só no tema verde (regra geral). Confirmar.

## 6. Decisões

1. **Placeholders**: dados plausíveis mantendo os rótulos do Figma como exemplo: "Nome: Talya Fernandes", "Curso: Técnico em segurança do trabalho", "Turno: Noturno".
2. **Histórico**: ganha uma linha nova a cada compartilhar / remover, com a data e hora do momento; a palavra é "Aceito" (e "Aceite removido"). Antes do primeiro compartilhar o histórico tem as 4 primeiras linhas do Figma (até 10/06/2024 Aceite removido); o preview "compartilhado" mostra as 5.
3. **Visualizar documento**: fechar volta à carteira; baixar repete Baixando documento → Arquivo baixado!; Enviar via e-mail sem ação.
4. **Remover**: mostra a confirmação "Compartilhamento removido" (modelo do DialogoSucesso) ao voltar.
5. **Cursos e empresas**: mantém o Figma (1 curso, 1 empresa).
6. **Sem empresas**: preview vazio com ilustração, seguindo os outros estados vazios.
7. **Texto**: corrigir para "suas informações" e "abaixo".
8. **Responsável**: idêntico ao Estudante Padrão por enquanto, no tema verde.
