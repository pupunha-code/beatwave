# ADR-002: Pacotes compartilhados para tipos e banco

**Status:** Aceito
**Data:** 2026-04-03
**Categoria:** code-organization
**Impacto:** alto

---

## Contexto

Frontend e backend consomem os mesmos contratos de dados (payloads de album, review, track, user). O acesso ao banco precisa ser centralizado para evitar duplicacao de schema, operadores e camada de conexao.

## Decisao

Criar dois pacotes compartilhados:

1. `@beatwave/types`: interfaces TypeScript dos contratos de API
2. `@beatwave/database`: schema Drizzle, relacoes, configuracao do `drizzle-kit` e reexportacao de operadores e tabelas

## Motivacao

Compartilhamento real de tipos entre frontend e backend. Quando um payload muda, a mudanca propaga via TypeScript para ambos os lados. O pacote de database evita duplicacao de schema e padroniza a camada de acesso ao banco.

## Consequencias

1. Contratos sempre sincronizados entre frontend e backend
2. Frontend precisa de `transpilePackages: ["@beatwave/types"]` no next.config.ts
3. Mudancas no schema Drizzle exigem atualizar `packages/database/src/schema.ts`, gerar migracao com `pnpm db:generate` e aplicar com `pnpm db:migrate`
