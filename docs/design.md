# Design System — BeatWave

Plataforma de review de álbuns. Público-alvo: 16-30 anos, usuários de Letterboxd e Last.fm.

Estilo: neobrutalism light com tons de azul naval. Editorial, limpo, com personalidade.

---

## Princípios

- Bordas sempre quadradas — `border-radius: 0` em todos os elementos. Nunca usar `rounded-*`.
- Sombras offset sólidas, não difusas — `box-shadow: Xpx Xpx 0px 0px <cor>`.
- Bordas visíveis em todos os containers relevantes.
- Hover com micro-deslocamento: `translate-x-[1px] translate-y-[1px]` reduzindo a sombra em 1px.

---

## Tokens de cor

Definidos em `apps/web/src/app/globals.css` como variáveis CSS.

### Fundos

| Token | Valor | Uso |
|---|---|---|
| `--bg-page` | `#eef4fb` | Fundo da página |
| `--bg-surface` | `#ffffff` | Cards, modais, containers |
| `--bg-elevated` | `#ddeefa` | Hover states, badges, ícone background |

### Bordas

| Token | Valor | Uso |
|---|---|---|
| `--border-strong` | `#1a3a5c` | Borda principal de todos os elementos |
| `--border-subtle` | `#b8d0e8` | Divisores internos, bordas secundárias |
| `--border-accent` | `#2563a8` | Borda em estado de foco (inputs) |

### Texto

| Token | Valor | Uso |
|---|---|---|
| `--text-primary` | `#0f1f33` | Corpo de texto, títulos |
| `--text-secondary` | `#4a6785` | Metadados, labels, texto de suporte |
| `--text-disabled` | `#9ab5cc` | Elementos desabilitados |

### Ações e destaques

| Token | Valor | Uso |
|---|---|---|
| `--accent-blue` | `#2563a8` | Links, ícones interativos, badges |
| `--accent-blue-hover` | `#1a4f8a` | Hover do accent-blue |
| `--cta-bg` | `#1a3a5c` | Botão primário (CTA) |
| `--cta-hover` | `#0f2540` | Hover do CTA |
| `--rating-star` | `#e8a020` | Estrelas de rating, ícones decorativos |

### Estados

| Token | Valor | Uso |
|---|---|---|
| `--state-error` | `#c94040` | Erros, validações |
| `--state-success` | `#2e7d52` | Sucesso, confirmações |

---

## Sombras

Apenas dois tamanhos em uso:

```
shadow-[4px_4px_0px_0px_var(--border-strong)]   /* cards, containers, botão CTA */
shadow-[3px_3px_0px_0px_var(--border-strong)]   /* elementos menores: badges, inputs, botões secundários */
```

Em hover, reduzir 1px em cada eixo:

```
hover:shadow-[3px_3px_0px_0px_var(--border-strong)]   /* para elementos com shadow 4px */
hover:shadow-[2px_2px_0px_0px_var(--border-strong)]   /* para elementos com shadow 3px */
```

Nunca usar sombra `8px`. Nunca usar `#000` como cor de sombra — sempre `var(--border-strong)`.

---

## Tipografia

Fonte única: **Bricolage Grotesque** (variável: `--font-bricolage`).

| Uso | Classes |
|---|---|
| Título hero | `font-black text-5xl md:text-7xl tracking-tight` |
| Título de seção | `font-bold text-2xl md:text-3xl` |
| Subtítulo / label | `font-semibold text-sm tracking-widest uppercase` |
| Corpo | `text-base leading-relaxed` |
| Metadados | `text-sm text-[var(--text-secondary)]` |

---

## Componentes

### Card

```tsx
<div className="bg-[var(--bg-surface)] border-2 border-[var(--border-strong)] shadow-[4px_4px_0px_0px_var(--border-strong)]">
```

Com hover:

```tsx
<div className="... transition-all duration-200 hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[3px_3px_0px_0px_var(--border-strong)]">
```

### Botão primário (CTA)

```tsx
<button className="bg-[var(--cta-bg)] hover:bg-[var(--cta-hover)] text-white font-bold border-2 border-[var(--border-strong)] shadow-[4px_4px_0px_0px_var(--border-strong)] transition-all duration-200 hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[3px_3px_0px_0px_var(--border-strong)]">
```

### Botão secundário / outline

```tsx
<button className="bg-transparent hover:bg-[var(--bg-elevated)] text-[var(--text-primary)] font-bold border-2 border-[var(--border-strong)] shadow-[3px_3px_0px_0px_var(--border-strong)] transition-all duration-200 hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_var(--border-strong)]">
```

### Badge / label

```tsx
<span className="inline-block bg-[var(--accent-blue)] text-white px-4 py-1.5 border-2 border-[var(--border-strong)] shadow-[3px_3px_0px_0px_var(--border-strong)] font-bold text-sm">
```

### Input

```tsx
<input className="border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[3px_3px_0px_0px_var(--border-strong)] focus:border-[var(--border-accent)] focus:shadow-[2px_2px_0px_0px_var(--border-accent)] outline-none transition-all duration-200" />
```

### Ícones

Ícones decorativos e de funcionalidade: `text-[var(--rating-star)]` (#e8a020).
Ícones de ação/link: `text-[var(--accent-blue)]` (#2563a8).
Container de ícone: `bg-[var(--bg-elevated)] border-2 border-[var(--border-subtle)]`.

---

## O que evitar

- `rounded-*` em qualquer elemento de UI.
- `shadow` com blur (ex: `shadow-md`, `shadow-lg`) — apenas sombras offset sólidas.
- `#000` ou `black` como cor de borda ou sombra.
- Sombra maior que `4px`.
- Cores fora do sistema de tokens para elementos de UI.
- Segunda família tipográfica.
