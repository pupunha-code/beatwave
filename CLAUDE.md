# BeatWave

> Gerado por `/engineer:discover` em 2026-04-03

---

## Projeto

| Campo | Valor |
|---|---|
| **Nome** | BeatWave |
| **Stack** | NestJS 11 + Drizzle ORM + PostgreSQL + Next.js 16 |
| **Backend** | apps/api |
| **Frontend** | apps/web |
| **Testes** | Jest 29 |

---

## Regras Criticas do Projeto

- **Validacao:** Toda entrada HTTP deve ter DTO com class-validator. ValidationPipe global ativo.
- **Autenticacao:** Endpoints de escrita exigem `@Session()`. Leitura publica usa `@AllowAnonymous()`.
- **Banco:** Acesso exclusivo via DrizzleService. IDs com uuidv7. Operacoes compostas usam transacao.
- **Design System:** Neobrutalism. Bordas quadradas (nunca `rounded-*`), sombras offset solidas, fonte unica Bricolage Grotesque, cores via tokens CSS.

Para a lista completa: `docs/technical-context/briefing/critical-rules.md`

---

## ADRs Ativas

10 ADRs registradas em `docs/technical-context/briefing/adrs-summary.md`

- **ADR-001** - Monorepo pnpm + Turborepo (tooling)
- **ADR-002** - Pacotes compartilhados types + database (code-organization)
- **ADR-003** - NestJS como framework backend (backend)
- **ADR-004** - Better Auth para autenticacao (security)
- **ADR-005** - Drizzle como ORM (database)
- **ADR-007** - Next.js App Router para SEO (frontend)

---

## Estrutura

| Diretorio | Conteudo |
|---|---|
| `apps/api` | Backend NestJS |
| `apps/web` | Frontend Next.js |
| `packages/database` | Schema Drizzle e utilitarios de banco |
| `packages/types` | Contratos compartilhados |
| `packages/tsconfig` | Bases TypeScript |
| `docs/` | Arquitetura, design system, briefing tecnico |
