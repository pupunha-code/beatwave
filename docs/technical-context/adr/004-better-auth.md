# ADR-004: Better Auth para autenticacao

**Status:** Aceito
**Data:** 2026-04-03
**Categoria:** security
**Impacto:** alto

---

## Contexto

O projeto precisa de autenticacao com email/senha e login social (Google, Twitter, Spotify).

## Decisao

Usar Better Auth com adapter Drizzle e integracao NestJS via `@thallesp/nestjs-better-auth`.

## Motivacao

Better Auth oferece integracoes melhores que alternativas (NextAuth, Clerk, Lucia), incluindo suporte nativo a backend standalone (nao apenas Next.js). A integracao com NestJS via decorators (`@Session()`, `@OptionalAuth()`, `@AllowAnonymous()`) e ergonomica.

## Implementacao

- Backend: `apps/api/src/auth/auth.config.ts` configura providers e adapter
- Frontend: `apps/web/src/lib/auth-client.ts` usa `better-auth/react`
- Sessao baseada em cookie com `withCredentials: true`
- Plugin `username` habilitado em ambos os lados
- Tabelas gerenciadas: `user`, `session`, `account`, `verification`

## Providers configurados

1. Email e senha
2. Google OAuth
3. Twitter/X OAuth
4. Spotify OAuth

## Consequencias

- Autenticacao funciona tanto no frontend quanto no backend com o mesmo sistema
- Sessao em cookie simplifica o fluxo (sem token management manual)
- Dependencia de biblioteca relativamente nova comparada a Passport.js
