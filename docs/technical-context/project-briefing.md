# Project Briefing - BeatWave

> Gerado por `/engineer:discover` em 2026-04-03

---

## Resumo

BeatWave e uma plataforma de review de albuns musicais, inspirada em Letterboxd e Last.fm. Publico-alvo: 16-30 anos. Monorepo pnpm com frontend Next.js 16, backend NestJS 11, PostgreSQL via Drizzle ORM, tipos compartilhados e design system neobrutalism.

---

## Status do projeto

| Indicador | Valor |
|---|---|
| ADRs formais | 11 |
| Regras criticas identificadas | 9 (5 backend + 4 frontend) |
| Frontend Lovable | Nao |
| Modulos backend | 9 (albuns, artists, tracks, reviews, rating, users, avatars, storage, spotify) |
| Rotas frontend | 7 (home, login, register, album, profile, profile/username, not-found) |

---

## Indice do briefing

| Arquivo | Conteudo |
|---|---|
| [critical-rules.md](briefing/critical-rules.md) | Regras obrigatorias de backend e design system |
| [adrs-summary.md](briefing/adrs-summary.md) | Resumo das ADRs formais do projeto |
| [backend-conventions.md](briefing/backend-conventions.md) | Estrutura de pastas, padroes, nomenclatura |
| [tech-stack.md](briefing/tech-stack.md) | Stack completo com versoes |

---

## Documentacao existente

| Arquivo | Conteudo |
|---|---|
| [README.md](../../README.md) | Setup, ambiente, comandos |
| [docs/architecture.md](../architecture.md) | Arquitetura completa do sistema |
| [docs/design.md](../design.md) | Design system neobrutalism |

---

## Guia de uso por tipo de feature

| Tipo de feature | Consultar |
|---|---|
| Novo modulo backend | backend-conventions.md + critical-rules.md |
| Nova pagina frontend | design.md (docs/) + critical-rules.md (design system) |
| Integracao externa | tech-stack.md + architecture.md |
| Mudanca de schema | architecture.md (modelo de dados) |
