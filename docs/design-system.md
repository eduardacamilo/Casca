# Design System

O Design System é **do projeto**, não da casca. Cada projeto declara o seu em `src/projetos/<id>/design-system/`:

- `index.ts`: nome, classe do tema, Figma, fonte, tokens mostrados na vitrine, escalas, tipografia, raios e cores nomeadas (inspeção).
- CSS do tema com todas as regras sob a classe (ex.: `html.ds-educaui`), registrado em `src/projetos/estilos.ts`.
- Ícones e componentes próprios, e seções extras da vitrine em `src/projetos/vitrines.ts`.
- Documentação em `src/projetos/<id>/docs/design-system.md`.

A casca aplica a classe do projeto ativo no `<html>` do protótipo (`src/main.tsx`). A vitrine (menu **Design System**) mostra o Design System do projeto ativo.

## Tema neutro
Sem Design System no projeto (ex.: **Somente a casca**), o protótipo usa o tema padrão do shadcn/ui (`:root` e `.dark` em `src/index.css`, fonte Geist), sem classe extra. Definição: `src/projetos/design-system-neutro.ts`.

## Projetos
- **Espaço do Estudante**: EducaUI — [`src/projetos/espaco-do-estudante/docs/design-system.md`](../src/projetos/espaco-do-estudante/docs/design-system.md).

## O que é da casca
Componentes `src/components/ui` (shadcn/ui + Base UI) e `src/components/wf`, ícones Material Symbols (`src/components/icons.ts`), o modo Mobile (`src/mobile.css`) e os padrões de tela em [`padroes-frontend.md`](./padroes-frontend.md). Alguns componentes de `ui` têm variantes `in-[.ds-educaui]:` que só valem com o EducaUI ativo.
