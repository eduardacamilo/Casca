# Design System SENAI BR

Design System institucional do SENAI Brasil, exportado das variáveis do Figma.

## Identidade Visual

| Elemento | Valor |
|----------|-------|
| **Cor primária** | Laranja `#E84910` |
| **Cor secundária** | Azul `#164194` |
| **Fonte** | Open Sans (Google Fonts) |
| **Classe CSS** | `ds-senai-br` |

## Paletas de Cores

### Primary (Laranja)
A cor principal da marca SENAI. Usada em botões primários, links e elementos de destaque.

| Token | Hex | Uso |
|-------|-----|-----|
| `--color-primary-50` | #FFF6ED | Background sutil |
| `--color-primary-100` | #FEEAD6 | Background hover |
| `--color-primary-200` | #FDD1AB | Bordas suaves |
| `--color-primary-300` | #FBB076 | Ícones secundários |
| `--color-primary-400` | #F8833F | Estados hover |
| `--color-primary-500` | #F5631A | Variante clara |
| `--color-primary-600` | **#E84910** | **Cor principal** |
| `--color-primary-700` | #BF340F | Estados pressed |
| `--color-primary-800` | #982B14 | Variante escura |
| `--color-primary-900` | #7A2614 | Texto sobre claro |
| `--color-primary-950` | #421008 | Mais escuro |

### Secondary (Azul)
Cor secundária para textos institucionais e elementos de suporte.

| Token | Hex | Uso |
|-------|-----|-----|
| `--color-secondary-900` | **#164194** | **Brand Text** |
| `--color-secondary-500` | #2D90FF | Links |
| `--color-secondary-100` | #D8EDFF | Background info |

### Áreas (Eixos)
Cores para identificação de áreas temáticas do SENAI.

- **Eixo 01**: Laranja/Vermelho (#E73E11)
- **Eixo 02**: Verde (#00B583)
- **Eixo 03**: Roxo (#9B8CC2)
- **Eixo 04**: Rosa (#E7ACCE)
- **Eixo 05**: Azul Claro (#91D7EB)
- **Eixo 06**: Pink (#EC69A4)
- **Eixo 07**: Amarelo (#EAD217)
- **Eixo 08**: Vermelho (#D43A3A)
- **Eixo 09**: Verde Claro (#9DD29A)
- **Eixo 10**: Cinza (#A6B5BA)

## Tipografia

Fonte: **Open Sans** (Google Fonts)

### Escala Tipográfica

| Estilo | Tamanho / Line Height | Uso |
|--------|----------------------|-----|
| `headline-4xl` | 60px / 78px | Títulos principais |
| `headline-xxxl` | 48px / 64px | Seções |
| `headline-xxl` | 34px / 48px | Subtítulos |
| `title-xl` | 24px / 34px | Títulos de card |
| `title-l` | 20px / 30px | Títulos menores |
| `body-m` | 18px / 28px | Texto principal |
| `body-s` | 16px / 24px | Texto padrão |
| `body-xs` | 14px / 20px | Texto pequeno |
| `label-m` | 12px / 18px | Labels |
| `label-s` | 10px / 14px | Captions |

### Pesos

| Peso | Valor |
|------|-------|
| Regular | 400 |
| Medium/Semibold | 600 |
| Bold | 700 |

## Espaçamento

Escala de espaçamento consistente baseada em múltiplos de 4px.

| Token | Valor |
|-------|-------|
| `--spacing-none` | 0px |
| `--spacing-4xs` | 2px |
| `--spacing-xxxs` | 4px |
| `--spacing-xxs` | 8px |
| `--spacing-xs` | 12px |
| `--spacing-s` | 16px |
| `--spacing-m` | 24px |
| `--spacing-l` | 32px |
| `--spacing-xl` | 48px |
| `--spacing-xxl` | 64px |
| `--spacing-xxxl` | 80px |
| `--spacing-4xl` | 96px |

## Border Radius

| Token | Valor | Uso |
|-------|-------|-----|
| `--radius-none` | 0px | Sem arredondamento |
| `--radius-4xs` | 2px | Mínimo |
| `--radius-xxxs` | 4px | Pequeno |
| `--radius-xxs` | 8px | **Padrão (inputs, botões)** |
| `--radius-xs` | 12px | Cards |
| `--radius-s` | 16px | Modais |
| `--radius-m` | 24px | Containers |
| `--radius-full` | 9999px | Pílulas, avatares |

## Modo Dark

O Design System suporta modo escuro. Para ativar, adicione a classe `dark` junto com `ds-senai-br`:

```html
<html class="ds-senai-br dark">
```

## Uso no Código

### CSS Variables

```css
.meu-componente {
  background: var(--background);
  color: var(--foreground);
  border: 1px solid var(--border);
  border-radius: var(--radius);
}

.botao-primario {
  background: var(--primary);
  color: var(--primary-foreground);
}
```

### Classes de Tipografia

```html
<h1 class="headline-xxl">Título Principal</h1>
<p class="body-s">Texto do parágrafo</p>
<span class="label-m">Label do campo</span>
```

## Arquivos

| Arquivo | Conteúdo |
|---------|----------|
| `senai-br.css` | CSS com todas as variáveis e estilos |
| `index.ts` | Configuração do Design System para a casca |
| `cores-figma.ts` | Mapeamento de cores para inspeção |
| `tokens/` | JSONs originais exportados do Figma |
