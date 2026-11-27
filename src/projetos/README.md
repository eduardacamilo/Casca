# Projetos carregados na casca

A casca (ProtoShell) e os projetos ficam separados:

| Onde | O que é |
|---|---|
| `src/` (fora de `src/projetos`) | **Casca**: ferramentas, Design System EducaUI, componentes `ui`/`wf` e as telas de exemplo (Bem-vindo, Página Genérica, Exemplo Mobile, vitrine). |
| `src/projetos/<id>/` | **Projeto**: telas, perfis, jornadas, estados de preview, rastreabilidade e identidade (nome, domínio simulado, namespace do armazenamento). |

Projeto não altera arquivo da casca, e a casca não conhece projeto específico: ela só lê os registros abaixo.

## Como a casca lê o projeto

- `registro.ts`: lista dos projetos (`projetos`) e o **projeto ativo**. Só dados leves.
- `telas.ts`: telas de cada projeto, por id (importa as páginas).
- `tipos.ts`: o contrato (`DadosProjeto`, `Screen`, `IdentidadeProjeto`).
- Os registros da casca somam casca + projeto ativo: `src/screens.ts` (telas e estados), `src/journeys.ts`, `src/journey/profiles.ts`, `src/traceability.ts` e `src/projeto.ts` (identidade).

## Escolher o projeto

- Na casca: clique no nome do projeto, no canto superior esquerdo, e escolha outro. A casca recarrega do início.
- Por link: `?projeto=<id>` (ex.: `http://localhost:5173/?projeto=espaco-do-estudante`). Os links de apresentação e de "Abrir protótipo" já levam o projeto.
- A escolha fica salva no navegador. "Somente a casca" mostra só as telas de exemplo.
- Cada projeto guarda dados fictícios e preferências no próprio namespace (`identidade.storageNamespace`).

## Criar um projeto novo

1. Copie `espaco-do-estudante/` para `src/projetos/<novo-id>/`.
2. Em `dados.ts`, troque `id`, `nome`, `identidade`, `perfis` e `jornadas`.
3. Em `telas.ts`, registre as telas (páginas em `./telas/`).
4. Acrescente o projeto em `registro.ts` (`projetos`) e as telas em `telas.ts` (`telasPorProjeto`).

## Um repositório por projeto (opcional)

O repositório `casca_EE` serve de **modelo**. Para um projeto ter histórico e publicação próprios:

1. No GitHub, em `casca_EE` → Settings, marque **Template repository**. Depois, "Use this template" cria o repositório do projeto.
2. No repositório do projeto, ligue a casca como origem das atualizações:
   `git remote add casca https://github.com/stefanneuxsenai/casca_EE.git`
3. Para trazer melhorias da casca: `git pull casca main`. Como o projeto só mexe em `src/projetos/<id>/` e nos registros dele, as atualizações não conflitam com o projeto.
4. Melhoria da casca feita dentro de um projeto volta para `casca_EE` por pull request.
