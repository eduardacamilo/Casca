# Plano de implementação — Perfil

Figma: "Espaço do Estudante - EducaUI", seção **Perfil** (nó `96862:6966`). Objetivo: telas idênticas ao Figma
(medidas, cores, textos, imagens, ícones Material Symbols Rounded preenchidos), com a navegação e as animações do
protótipo e os cenários abaixo. Hoje `/perfil` abre a tela "em construção"; a barra inferior já leva a ele.

## 1. Mapa do fluxo (quadros do Figma)

| Bloco do Figma | Quadro | Conteúdo | Leva a |
|---|---|---|---|
| **Início** | Perfil `6967` | topo na cor principal com avatar (foto 3D), nome "Talya Fernandes", e-mail; **Matrículas** em dois cartões translúcidos (Técnico em Desenvolvimento de Sistemas 1809590, Ensino médio 1744484) com copiar; grupos brancos de `Button_Link_Profile`: Dados pessoais, Contato e e-mail, Polo EaD, Endereço, Alterar senha · Termos de uso, Política de privacidade · **Tema escuro** (switch) · **Sair**; "Versão 1.0.0"; barra inferior com Perfil ativo | itens → telas internas (entram pela direita); Termos/Política → folhas (sobem) |
| **Dados pessoais** | `6993` | topo branco "Dados pessoais"; campos Nome, CPF, RG, Nascimento; aviso "Para alterar as informações, entre em contato com a secretaria da sua unidade"; barra "Salvar" | Nascimento → `Modal_Date_Picker` `7048` (calendário, Cancelar/OK) |
| **Contato** | `7005` (sem edição) · `7015` (com edição) | E-mail (e-mail preferencial + outros), Telefone (3 números com tipo); `7005` tem o aviso "Para adicionar um contato, fale com a secretaria da sua unidade."; `7015` tem "Adicionar e-mail" e "Adicionar telefone"; "Salvar" | tipo do telefone → menu `7124` (Residencial, Celular, WhatsApp, Recado, Trabalho, Fax, Estrangeiro, Comercial) |
| **Endereço** | `7029` | CEP, País, Estado, Cidade, Bairro, Rua, Número; aviso da secretaria; "Salvar" | — |
| **Senha** | Alterar senha `7037` | Senha atual, Nova senha, Repetir senha; "Sua senha deve conter": 8 caracteres ou mais, maiúsculas e minúsculas, pelo menos um número, sem acentos; "Salvar" | — |
| **Polo EAD** | `7052` · vazio `7080` | Polo EaD (Centro de Educação e Tecnologias Arivaldo Silveira Fontes) e o endereço do polo; vazio "Nenhum Polo Ead cadastrado" | — |
| **Termos / Política / Aviso legal** | folhas `7101` · `7108` · `7116` | "Termos de uso", "Política de privacidade" e "Aviso Legal - Download de fotos" com o texto longo | fechar |
| **Especificações** | Perfil com responsável `7157`; Responsáveis 1–3 `7182` · `7206` · `7238` | menu com **Responsáveis** no lugar de Polo EaD; tela com abas em pílula por responsável (Larissa de Macedo M., Luiz Henrique M., Thaisa Sousa), Dados Pessoais e Contatos de cada um | Voltar → Perfil |

## 2. Componentes

Reaproveitar: `BotaoLinkPerfil` (já existe: ícone em círculo, rótulo, seta, switch), `BarraTopoApp`, `RodapeEstudante`,
`FolhaModal`, `BarraAcoes`/`BotaoCheio`, `AbasPilula` (responsáveis), `CampoSelecao` (tipo de telefone), aviso
informativo (`AvisoInfo` do Financeiro), `DialogoConfirmacao`, `EmptyState`, campos Fill (como o `CampoCartao`).

Novos em `design-system/componentes/perfil.tsx` (com vitrine e `docs/design-system.md`):
- `CabecalhoPerfil` (avatar, nome, e-mail, matrículas com copiar) e `CartaoMatricula`.
- `GrupoLinks` (grupo branco de `BotaoLinkPerfil`).
- `CampoPerfil` (Text_Field Fill com rótulo e valor; somente leitura ou editável) — promover o `CampoCartao` a
  componente comum de campo.
- `SeletorData` (Modal_Date_Picker: mês e ano, grade de dias, Cancelar/OK) — o `SeletorMes` cobre só mês/ano.
- `RegrasSenha` (lista com check verde/cinza conforme a senha digitada).
- `FolhaTexto` (folha com título e texto longo que rola).

## 3. Rotas, estados e dados

- `/perfil` e telas internas `/perfil/dados`, `/perfil/contato`, `/perfil/endereco`, `/perfil/senha`, `/perfil/polo`,
  `/perfil/responsaveis` (entram pela direita; Voltar sai pela direita).
- Dados fictícios em `telas/perfil/dados.ts` (avatar exportado do Figma para `ilustracoes/img/perfil/`).
- Estados de preview: Contato sem edição × com edição; Polo EaD com informações × vazio. O perfil Responsável da casca mostra o Perfil com responsáveis.
- Registro em `telas.ts`, tirar `perfil` de `telasEmConstrucao`, jornada "Perfil" em `dados.ts` e regras em
  `docs/fluxo.md`.

## 4. Fases

1. **Perfil** (feita): cabeçalho, matrículas (copiar), grupos de links, Tema escuro, Sair, versão e as folhas Termos de uso,
   Política de privacidade e Aviso legal.
2. **Dados pessoais, Endereço e Polo EaD** (feita) (com o seletor de data e o vazio do polo).
3. **Contato e Alterar senha** (feita) (os dois cenários do contato, menu do tipo de telefone, regras da senha).
4. **Perfil com responsável e Responsáveis** (feita) (abas por responsável).

## 5. Decisões

1. **Tema escuro**: fica para depois. Por enquanto o switch só liga/desliga (estado guardado), sem trocar as cores.
2. **Sair**: fica para depois, junto com a tela de login (o item aparece, sem ação).
3. **Dados pessoais, Endereço e Polo EaD**: somente leitura, **sem o botão Salvar** (o aviso da secretaria fica). O
   calendário do Nascimento não abre, já que o campo não é editável.
4. **Contato**: igual ao Figma, com as duas versões — sem edição (`7005`, aviso da secretaria) e com edição (`7015`,
   "Adicionar e-mail" / "Adicionar telefone", menu do tipo de telefone e "Salvar") — num estado de preview.
5. **Perfil com responsável**: ligado ao perfil **Responsável** da casca (a tela do Perfil passa a valer também para
   ele): o menu mostra **Responsáveis** no lugar de Polo EaD.
6. **Aviso legal** (`7116`): só no perfil do Responsável, como item do menu logo abaixo de "Termos de uso".
7. **Polo EaD**: as duas versões, com as informações (`7052`) e o vazio "Nenhum Polo Ead cadastrado" (`7080`, sem os
   restos de outra tela), num estado de preview.