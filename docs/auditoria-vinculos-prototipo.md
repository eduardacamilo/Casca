# Telas fora da cadeia atual do Mapa de Processos (exemplo)

Revisão das rotas do protótipo. Os links abrem a tela com um perfil de exemplo quando o projeto está rodando em `localhost:5173`.

**Este arquivo é um exemplo de formato, claramente fictício.** Ele mostra como registrar, numa auditoria de vínculos, telas ou dados do protótipo que ainda não vêm de nenhuma etapa anterior do [Mapa de Processos](./mapa-de-processos.md) — por exemplo, uma tela com dados mockados próprios que não foram ligados ao restante do fluxo. Ao iniciar um protótipo real a partir do ProtoShell, substitua a tabela abaixo pelas telas e cadeias de dados do seu produto, ou remova a tabela enquanto não houver nenhuma divergência confirmada a registrar.

## Exemplo de cadeia sem origem

A linha abaixo ilustra o formato esperado: a tela de exemplo do ProtoShell já abre com os itens fictícios semeados em `src/lib/mock.ts`, sem vir de nenhuma etapa anterior do processo descrito em [`mapa-de-processos.md`](./mapa-de-processos.md).

| Perfil | Tela | O que a pessoa vê e de onde vem | Cadeia | Link |
|---|---|---|---|---|
| Perfil Exemplo A | **Exemplo de Página Genérica** | A tela abre com os itens de exemplo semeados em `src/lib/mock.ts` (coleção `itens-exemplo-v1`). Nenhuma etapa anterior do processo cria esses itens — eles existem só para ilustrar o formulário de detalhes. | Nenhuma outra tela de negócio deste protótipo de exemplo consome estes dados. | [Abrir tela](http://localhost:5173/?frame=1&perfil=Perfil%20Exemplo%20A#/produtos) |

## Como preencher numa auditoria real

- Liste só telas ou dados que **já existem no protótipo** e que a pessoa responsável **confirmou** que precisam ser revistos ou retirados — este documento não é um espaço para suposições.
- A coluna **Cadeia** explica quem mais depende desses dados, para medir o impacto de uma eventual remoção antes de decidir por ela.
- A coluna **Link** abre a tela já com um perfil que a acesse, para conferência rápida durante a revisão.
- Encerre o documento com uma **conclusão** curta, resumindo quais telas foram confirmadas como fora do processo atual e o que depende delas.
