# ADR-007: Next.js com App Router para frontend

**Status:** Aceito
**Data:** 2026-04-03
**Categoria:** frontend
**Impacto:** alto

---

## Contexto

O projeto precisa de SEO para paginas publicas (albuns, perfis, reviews).

## Decisao

Usar Next.js com App Router como framework frontend.

## Motivacao

SEO e o requisito principal. Next.js oferece SSR e SSG nativos, o que garante que paginas publicas sejam indexaveis por motores de busca. Alternativas como SPA puro (Vite + React Router) nao atendem esse requisito sem configuracao adicional de pre-rendering.

## Stack frontend

- Next.js 16 com App Router
- React 19
- TanStack React Query para estado de servidor
- Axios com `withCredentials: true` para comunicacao com API
- Tailwind CSS + Radix UI + shadcn/ui para componentes
- Design system neobrutalism (ADR-008)

## Consequencias

- Paginas publicas sao indexaveis
- Complexidade adicional de SSR vs SPA puro
- Dependencia de releases frequentes do Next.js (requer atencao a upgrades)
