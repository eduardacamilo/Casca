# Plano de implementação — Identificação Estudantil

Figma: "Espaço do Estudante - EducaUI", seção **Identificação estudantil** (nó `96862:8264`). Objetivo: telas idênticas ao
Figma, **com a animação de abertura da carteirinha** e uma versão por instituição (perfil). Hoje `/identificacao-estudantil`
abre a tela "em construção"; o menu Mais opções e o cartão "Identificação Estudantil" do Quadro de horário da Home já
levam até ela (o Figma: Card_ID_Widget → entra pela direita, 0,3 s ease-in).

## 1. Mapa (quadros do Figma)

A seção tem dois blocos iguais, **modo claro** (y 240–2488) e **modo escuro** ("Dark Mode", y 4525–6773), cada um com
três linhas, uma por instituição:

| Linha (perfil) | 1. Abertura | 2. Carteirinha | Fundo |
|---|---|---|---|
| **SESI** | `8265` (claro) · `8485` (escuro) | `8371` · `8591` / `8599` | Grafismo_Escola SESI (círculo em quartos azul, vermelho, verde e amarelo, 890px) |
| **SENAI** | `8311` · `8531` | `8392` · `8607` / `8629` | formas SENAI (laranja, azul, verde e roxo) |
| **UNI SENAI** | `8414` · `8651` | `8466` · `8703` / `8717` | linhas azuis em contorno (UNI SENAI) |
| Vazio | — | `8379` "Nenhuma identificação estudantil disponível" (ilustração de registro) | — |

Topo comum: Voltar (→ Home, sai pela direita) e "Identificação Estudantil" (16 Bold); rodapé "Essa carteirinha é digital e não
precisa ser impressa" (12/16). Fundo #F2F4F6 (claro) / #242429 (escuro; textos e ícones da barra em branco).

### Animação (protótipo)

1. **Abertura** (`8265`): cartão de vidro pequeno (220×356, raio 17, branco 30% com desfoque de fundo 70, sombra interna e
   externa) no centro, sobre o grafismo. Foto e rodapé já existem com opacidade 0.
2. **Carteirinha** (`Card_ID_SESI` / `_SENAI` / `_UNISENAI`, 312×546, raio 24, vidro branco 30% com desfoque 100), em 3
   variantes encadeadas por *After delay* → **Smart animate 0,74 s "Quick"**:
   - **Variante 1**: só o vidro (cresceu do tamanho da abertura); topo do cartão fora (y −80, opacidade 0), foto de 41px
     invisível, rodapé abaixo invisível.
   - **Variante 2**: o topo desce para o lugar (curso, **nome 28 Bold**, matrícula, CPF e validade), a foto cresce para 175px,
     o rodapé sobe (logos **Escola SESI** + **clube**, código de barras) e aparece o grafismo pequeno (52px) atrás da foto.
   - **Variante 3**: o grafismo cresce para 202px e vira o **anel colorido** em volta da foto.
3. **Anel girando**: o componente "Grafismo Identificação" tem 4 variantes (as cores giram 90° a cada uma) ligadas em laço,
   **Smart animate 5 s linear** cada → o anel gira sem parar (uma volta a cada 20 s). Nos quadros `8599` / `8629` / `8717`
   aparecem as duas animações juntas.

Os textos mudam entre os quadros (Eduardo Seigh de Freitas, Heitor Schaffer de Jesus; "Ensino médio" até no SENAI; validade
11/02/2030 ou 06/06/2026) — ver pontos para decidir.

## 2. Componentes

Reaproveitar: `CartaoIdentificacao` (Card_ID_Widget da Home) e `instituicaoDoTema` (`componentes/instituicao.ts`: Padrão e
Responsável = SESI, Uni Senai = UNI SENAI, os outros cursos = SENAI), Grafismo_Escola já exportado para a Home,
`Marca`/logos, `Ilustracao` (vazio), `BarraTopoApp` (com variante escura), transições.

Novos em `design-system/componentes/identificacao.tsx` (com vitrine):
- `CarteirinhaEstudante` (Card_ID_SESI / SENAI / UNISENAI): vidro, topo, foto, anel, rodapé com logos e código de barras;
  `etapa` 0–3 para a animação (abertura → vidro → conteúdo → anel) e o modo escuro.
- `AnelIdentificacao` (Grafismo Identificação nas 3 instituições) girando em laço.
- `FundoIdentificacao` (grafismo grande de cada instituição, claro e escuro).
- Exportar do Figma: os 3 fundos (claro e escuro), os anéis, logos de rodapé (Escola SESI, clube, SENAI, UNI SENAI) e a foto.

## 3. Rotas, estados e dados

- `/identificacao-estudantil`; a instituição vem do perfil/curso escolhido na casca (`instituicaoDoTema`).
- A animação roda sempre que a tela abre (e respeita "reduzir movimento" do sistema: mostra direto a carteirinha).
- Estados de preview: carteirinha × vazio (e escuro, se decidido).
- Ligar o Card_ID_Widget da Home e o item do menu; substituir a entrada `identificacao` em `telas/em-construcao`; registrar
  em `telas.ts`, jornada, `fluxo.md`, vitrine e `design-system.md`.

## 4. Fases

1. (feita) **Carteirinha estática** nas 3 instituições (fundo, vidro, conteúdo, logos, código de barras, anel) e o estado vazio.
2. (feita) **Animação** (abertura → vidro → conteúdo → anel, anel girando) e o **modo escuro** (conforme decisão).

## 5. Pontos para decidir

1. **Dados do estudante**: o Figma usa Eduardo Seigh de Freitas / Heitor Schaffer de Jesus e a foto de um rapaz. Uso o estudante
   do app (Talya Fernandes, a mesma foto e matrícula da Home) ou mantenho o Eduardo do Figma?
2. **Curso e validade por instituição**: SESI "Ensino médio" (11/02/2030), SENAI "Técnico em Desenvolvimento de Sistemas"
   (06/06/2026) e UNI SENAI com um curso superior (ex.: Superior de Tecnologia em Análise e Desenvolvimento de Sistemas)?
   O quadro SENAI claro repete "Ensino médio" (cópia).
3. **Modo escuro**: o Figma tem a versão escura completa. Faço (a) como estado de preview, (b) ligado ao interruptor "Tema
   escuro" do Perfil (que hoje só liga/desliga), ou (c) deixo para quando o tema escuro do app for feito?
4. **Quando a animação roda**: toda vez que a tela abre (como no protótipo), ou só na primeira vez da sessão? E o anel gira
   sempre enquanto a tela está aberta?
5. **Abertura** (`8265`): o quadro não tem ligação para a carteirinha no Figma. Entendo que é o início da animação (o vidro
   pequeno cresce até o tamanho da carteirinha) e encadeio tudo: abertura → variante 1 → 2 → 3. Confirmar.
6. **Toque na carteirinha**: sem reação no Figma. Deixo sem ação, ou tocar mostra a carteirinha ampliada / aumenta o brilho
   (comum em carteirinhas digitais)?
7. **Estado vazio**: quando mostrar? Só como preview, ou também para algum perfil (ex.: um curso sem carteirinha)?
8. **Responsável**: vê a carteirinha do dependente (SESI, igual ao Padrão), no tema verde do app. A carteirinha em si mantém as
   cores da instituição (SESI). Confirmar.

## 6. Decisões

1. **Estudante**: Talya Fernandes, com a foto e a matrícula da Home.
2. **Curso e validade**: SESI "Ensino médio" (11/02/2030), SENAI "Técnico em Desenvolvimento de Sistemas" (06/06/2026), UNI SENAI "Superior de Tecnologia em Análise e Desenvolvimento de Sistemas" (validade plausível).
3. **Modo escuro**: ligado ao interruptor "Tema escuro" do Perfil.
4. **Animação**: roda toda vez que a tela abre; o anel gira o tempo todo.
5. **Abertura**: encadeia abertura → variante 1 → 2 → 3.
6. **Toque na carteirinha**: sem ação.
7. **Estado vazio**: só como preview.
8. **Responsável**: carteirinha do dependente, SESI como o Padrão, com as cores da instituição.
