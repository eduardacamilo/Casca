# Projetos carregados na casca

A casca (ProtoShell) e os projetos ficam separados:

| Onde | O que é |
|---|---|
| `src/` (fora de `src/projetos`) | **Casca**: ferramentas, Design System EducaUI, componentes `ui`/`wf` e as telas de exemplo (Bem-vindo, Página Genérica, Exemplo Mobile, vitrine). |
| `src/projetos/<id>/` | **Projeto**: telas (inclusive a página inicial `/`, opcional), perfis, jornadas, estados de preview, rastreabilidade, identidade, **Design System** (`design-system/`) e **documentos** (`docs/`). |

Projeto não altera arquivo da casca, e a casca não conhece projeto específico: ela só lê os registros abaixo.

## Como a casca lê o projeto

- `registro.ts`: lista dos projetos (`projetos`) e o **projeto ativo**. Só dados leves.
- `telas.ts`: telas de cada projeto, por id (importa as páginas).
- `tipos.ts`: o contrato (`DadosProjeto`, `Screen`, `IdentidadeProjeto`).
- Os registros da casca somam casca + projeto ativo: `src/screens.ts` (telas e estados), `src/journeys.ts`, `src/journey/profiles.ts`, `src/traceability.ts` e `src/projeto.ts` (identidade).

## O que muda com o projeto
- **Design System**: `dados.ts → designSystem` (classe do tema, tokens, escalas, tipografia, raios, cores nomeadas). O CSS do tema entra em `estilos.ts` e as seções extras da vitrine em `vitrines.ts`. Sem Design System, vale o tema neutro (`design-system-neutro.ts`). Ver `docs/design-system.md`.
- **Documentos da Análise**: `src/projetos/<id>/docs/` com os nomes `fluxo.md`, `atores-e-permissoes.md`, `mapa-de-processos.md` e `nucleo-sistema.md` (e `guia-das-fontes.md`, se quiser). O que faltar usa o exemplo da casca em `docs/` (`documentos.ts`).
- **Comentários fixados no protótipo**: cada comentário guarda o projeto em que foi criado e só aparece nele. Comentários antigos, sem projeto, ficam no primeiro projeto da lista.
- **Página inicial**: uma tela com `path: '/'` no projeto substitui o "Bem-vindo ao ProtoShell".
- **Identidade e armazenamento**: nome, endereço simulado e dados do navegador separados por projeto.

## Escolher o projeto

- Na casca: botão **Projeto:** na barra acima do protótipo, ao lado de **Perfil:**. A casca recarrega do início.
- Por link: `?projeto=<id>` (ex.: `http://localhost:5173/?projeto=espaco-do-estudante`). Os links de apresentação e de "Abrir protótipo" já levam o projeto.
- A escolha fica salva no navegador. "Somente a casca" mostra só as telas de exemplo.
- Cada projeto guarda dados fictícios e preferências no próprio namespace (`identidade.storageNamespace`).

## Criar um projeto novo

1. Copie `espaco-do-estudante/` para `src/projetos/<novo-id>/`.
2. Em `dados.ts`, troque `id`, `nome`, `identidade`, `perfis`, `jornadas` e `designSystem` (ou remova-o para usar o tema neutro).
3. Em `telas.ts`, registre as telas (páginas em `./telas/`).
4. Acrescente o projeto em `registro.ts` (`projetos`), as telas em `telas.ts` (`telasPorProjeto`), o CSS do tema em `estilos.ts` e as seções da vitrine em `vitrines.ts`.
5. Escreva os documentos em `docs/`.

## Um repositório por projeto (opcional)

O repositório `casca_EE` serve de **modelo**. Para um projeto ter histórico e publicação próprios:

1. No GitHub, em `casca_EE` → Settings, marque **Template repository**. Depois, "Use this template" cria o repositório do projeto.
2. No repositório do projeto, ligue a casca como origem das atualizações:
   `git remote add casca https://github.com/stefanneuxsenai/casca_EE.git`
3. Para trazer melhorias da casca: `git pull casca main`. Como o projeto só mexe em `src/projetos/<id>/` e nos registros dele, as atualizações não conflitam com o projeto.
4. Melhoria da casca feita dentro de um projeto volta para `casca_EE` por pull request.
