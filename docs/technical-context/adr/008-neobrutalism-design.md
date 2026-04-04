# ADR-008: Neobrutalism como linguagem visual

**Status:** Aceito
**Data:** 2026-04-03
**Categoria:** frontend
**Impacto:** medio

---

## Contexto

O projeto precisa de uma identidade visual distinta que se diferencie de interfaces genericas.

## Decisao

Adotar neobrutalism light com tons de azul naval como linguagem visual do design system.

## Motivacao

Decisao estetica pessoal. O estilo neobrutalism tem personalidade forte, editorial e limpo, alinhado com o publico-alvo de 16-30 anos (usuarios de Letterboxd e Last.fm).

## Regras obrigatorias

1. Bordas sempre quadradas: `border-radius: 0` em todos os elementos. Nunca usar `rounded-*`
2. Sombras offset solidas (nunca blur): `4px` para cards, `3px` para elementos menores
3. Cor de sombra: `var(--border-strong)`, nunca `#000`
4. Hover com micro-deslocamento: `translate-x-[1px] translate-y-[1px]` reduzindo sombra em 1px
5. Fonte unica: Bricolage Grotesque
6. Cores exclusivamente via tokens CSS definidos em `globals.css`
7. Bordas visiveis em todos os containers relevantes

## Referencia completa

`docs/design.md` contem tokens, componentes e exemplos de codigo.

## Consequencias

- Identidade visual forte e reconhecivel
- Restricoes rigidas que precisam ser respeitadas em toda contribuicao
- Pode nao agradar a todos os usuarios (trade-off consciente)
