# ADR-001: Monorepo com pnpm + Turborepo

**Status:** Aceito
**Data:** 2026-04-03
**Categoria:** tooling
**Impacto:** alto

---

## Contexto

O projeto precisa compartilhar tipos entre frontend e backend, e manter um unico repositorio para simplificar o fluxo de desenvolvimento.

## Decisao

Usar pnpm como package manager e Turborepo como orquestrador de tarefas em um monorepo com workspaces.

## Motivacao

DX superior ao npm workspaces e yarn. O pnpm tem instalacao mais rapida, uso eficiente de disco via hard links, e suporte robusto a workspaces. Turborepo adiciona cache de builds e execucao paralela de tasks.

## Estrutura

- `apps/web` e `apps/api` como aplicacoes
- `packages/database`, `packages/types`, `packages/tsconfig` como pacotes compartilhados
- `pnpm-workspace.yaml` agrupa `apps/*` e `packages/*`
- `turbo.json` orquestra `dev`, `build`, `lint` e `test`

## Consequencias

- Atualizacoes de tipos compartilhados refletem imediatamente em ambos os apps
- Build e lint podem ser executados em paralelo com cache
- Contribuidores precisam usar pnpm (nao npm ou yarn)
