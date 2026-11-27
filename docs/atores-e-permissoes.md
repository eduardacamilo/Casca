# Atores e permissões (exemplo)

Esta é a referência de análise para identificar quem participa do protótipo, quais ações a interface oferece hoje e qual é o escopo dos dados. A matriz e as ações por ator são exibidas em **Análise → Atores e Permissões (Exemplo)**. Alterações neste documento são feitas no repositório; a casca é somente leitura.

**Este arquivo é um exemplo de formato, claramente fictício.** Os atores abaixo usam exatamente os nomes dos perfis cadastrados em `src/journey/profiles.ts` (**Perfil Exemplo A**, **Perfil Exemplo B: Caixa 1**, **Perfil Exemplo B: Caixa 2**, **Administrador** e **Geral**) — o painel da casca só exibe um ator aqui se o título `## Nome` corresponder a um perfil cadastrado. Ao iniciar um protótipo real a partir do ProtoShell, troque os títulos `##` pelos nomes dos seus próprios perfis e preencha a matriz com as ações reais.

## Como interpretar

Na matriz, ✓ indica ação oferecida pela interface do protótipo ao abrir a tela indicada com aquele perfil; × indica ação que a interface não oferece. Um ícone de informação junto ao ✓ mostra a condição documentada para aquela ação, registrada na tabela **Regras condicionais das ações** ao final deste arquivo. Isso não comprova autorização técnica: as rotas não têm guarda por perfil. O caminho em "Protótipo" abre a tela de referência com o perfil do ator; "—" indica que não há uma tela própria para a funcionalidade.

- As ações descritas abaixo combinam o comportamento atual do protótipo com as decisões de [`fluxo.md`](./fluxo.md) e o contexto de [`nucleo-sistema.md`](./nucleo-sistema.md). A matriz é a referência de trabalho — diferenças com descrições anteriores são pontos de discussão, não prova de erro da interface.
- A lista de telas da casca é calculada de `src/screens.ts`. Ela mostra visibilidade no menu do protótipo, não autorização efetiva.
- As rotas internas (`src/App.tsx`) são registradas sem guarda por perfil. Antes de tratar esta matriz como política de segurança, é necessário definir e implementar autorização por ação, entidade e escopo no servidor.

## Perfil Exemplo A

### Matriz de funcionalidades

| Funcionalidade | Consultar | Criar | Alterar | Excluir | Inativar | Protótipo |
|---|:---:|:---:|:---:|:---:|:---:|:---:|
| Item de exemplo | ✓ | ✓ | ✓ | ✓ | × | /produtos |

### Ações previstas
- Criar um item de exemplo (situação inicial Rascunho) e editar ou excluir itens enquanto ainda não foram publicados.

### Escopo e limites
- Inicia o processo descrito em [`fluxo.md`](./fluxo.md); não decide a revisão nem a publicação do item.

## Perfil Exemplo B: Caixa 1

### Matriz de funcionalidades

| Funcionalidade | Consultar | Criar | Alterar | Excluir | Inativar | Protótipo |
|---|:---:|:---:|:---:|:---:|:---:|:---:|
| Item de exemplo | ✓ | × | ✓ | × | × | /produtos |

### Ações previstas
- Revisar um item de exemplo e decidir se ele segue para execução ou volta para Rascunho com um motivo.

### Escopo e limites
- Não cria nem exclui itens; só altera a situação da revisão.

## Perfil Exemplo B: Caixa 2

### Matriz de funcionalidades

| Funcionalidade | Consultar | Criar | Alterar | Excluir | Inativar | Protótipo |
|---|:---:|:---:|:---:|:---:|:---:|:---:|
| Item de exemplo | ✓ | × | ✓ | × | × | /produtos |

### Ações previstas
- Executar o trabalho descrito pelo item aprovado e marcar o item como Em revisão.

### Escopo e limites
- Atua só depois da aprovação da Caixa 1; não decide a publicação do item.

## Administrador

### Matriz de funcionalidades

| Funcionalidade | Consultar | Criar | Alterar | Excluir | Inativar | Protótipo |
|---|:---:|:---:|:---:|:---:|:---:|:---:|
| Item de exemplo | ✓ | ✓ | ✓ | ✓ | ✓ | /produtos |

### Ações previstas
- Conferir o item executado e publicá-lo, encerrando o processo; administrar o cadastro de exemplo, inclusive inativar um item publicado.

### Escopo e limites
- É um perfil de administração geral do protótipo de exemplo; a visibilidade ampla acima não comprova autorização de servidor.

## Geral

### Matriz de funcionalidades

| Funcionalidade | Consultar | Criar | Alterar | Excluir | Inativar | Protótipo |
|---|:---:|:---:|:---:|:---:|:---:|:---:|
| Item de exemplo | ✓ | × | × | × | × | /produtos |

### Ações previstas
- Consultar a tela de exemplo e os itens já cadastrados, sem criar ou alterar nada.

### Escopo e limites
- Perfil padrão/visitante da casca; não representa uma pessoa autenticada.

## Regras condicionais das ações

Esta tabela alimenta os ícones de informação da matriz. Cada regra descreve uma condição observada no protótipo para a funcionalidade e a ação indicadas. A ausência do ícone significa apenas que não foi identificada uma condição adicional naquela ação; não significa liberdade irrestrita nem autorização técnica.

| Funcionalidade | Ação | Regra |
|---|---|---|
| Item de exemplo | Criar | Regra de exemplo: o nome do item é obrigatório antes de salvar. |
| Item de exemplo | Alterar | Regra de exemplo: a tela de exemplo não impede que qualquer perfil altere o status — substitua por uma regra real ao adaptar o protótipo. |
| Item de exemplo | Excluir | Regra de exemplo: a exclusão pede confirmação antes de remover o item. |
