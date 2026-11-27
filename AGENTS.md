# Instruções para agentes de IA

Vale para qualquer assistente (Claude, Codex, Cursor, Copilot, Gemini…). As regras completas do projeto estão em [PROJECT.md](PROJECT.md) — leia antes de mudar qualquer coisa.

## Casca × projeto
- Conteúdo de projeto (telas, perfis, jornadas, HUs, identidade) fica em `src/projetos/<id>/` — ver [src/projetos/README.md](src/projetos/README.md). Não coloque telas de projeto em `src/pages` nem em `src/screens.ts`: ali ficam só as telas de exemplo da casca.

## Padrões de design (crescem com o tempo)
- Telas novas e alteradas seguem [docs/padroes-frontend.md](docs/padroes-frontend.md) (padrões de tela e formulário) e o Design System do projeto ativo ([docs/design-system.md](docs/design-system.md) explica onde fica; EducaUI em `src/projetos/espaco-do-estudante/docs/design-system.md`) (fundamentos EducaUI). Tokens e regras globais do protótipo: `html.ds-educaui` no fim de `src/index.css`.
- Antes de criar UI, reutilize o que existe em `src/components/wf` e `src/components/ui` e na vitrine do menu **Design System** (`src/pages/components.tsx`).
- Referência visual aprovada (estilo Airbnb): **Exemplo de Página Genérica** em `src/pages/produtos.tsx` — `CampoGrupo`/`Campo` (rótulo dentro, controles `variant="inset"`), cards selecionáveis com borda `--ds-ink`, coluna de detalhes `bg-(--ds-superficie)` com `Card variant="elevated"`, `Button size="lg"` no rodapé. Visual novo entra como variante/componente, não como regra global no `index.css`.
- Quando um visual for aprovado numa tela, ele vira padrão: componente compartilhado em `src/components/wf`, exemplo na vitrine do Design System e regra em `docs/padroes-frontend.md` — os três juntos.
