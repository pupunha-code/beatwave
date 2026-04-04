# ADR-005: ORM — Drizzle ORM

**Status:** Aceito
**Data:** 2026-04-03
**Categoria:** database
**Impacto:** alto

---

## Contexto

O projeto precisava de uma camada de acesso a banco com schema em TypeScript, queries SQL explicitas, boa integracao com PostgreSQL e menor atrito operacional no monorepo.

## Decisao

Usar Drizzle ORM como camada de acesso a banco do BeatWave.

## Motivacao

1. DX superior: sem passo `prisma generate`, schema como TypeScript puro, reflexao imediata no editor
2. SQL transparente: queries mapeiam 1:1 com o SQL gerado
3. Zero overhead de engine externo
4. Melhor alinhamento com o desenho atual do monorepo e do package `@beatwave/database`
5. Integracao direta com Better Auth via adapter Drizzle

## Convencoes obrigatorias

1. Schema centralizado em `packages/database`
2. Acesso exclusivo via `DrizzleService`
3. IDs gerados com `uuidv7()` no codigo aplicacional
4. Operacoes compostas devem usar transacoes
