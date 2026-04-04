# Tech Stack - BeatWave

> Gerado por `/engineer:discover` em 2026-04-03

---

## Runtime e Tooling

| Componente | Tecnologia | Versao |
|---|---|---|
| Runtime | Node.js | 24.x |
| Package Manager | pnpm | 10.26.1 |
| Monorepo | Turborepo | 2.x |
| Linguagem | TypeScript | 5.9.3 |

---

## Backend (`apps/api`)

| Componente | Tecnologia | Versao |
|---|---|---|
| Framework | NestJS | 11.1.18 |
| HTTP | Express | 5.2.1 |
| ORM | Drizzle ORM | 0.45.2 |
| Banco de dados | PostgreSQL 16 | Docker Compose local na porta 5434 |
| Autenticacao | Better Auth | 1.5.6 |
| Integracao NestJS auth | @thallesp/nestjs-better-auth | 2.5.3 |
| Validacao | class-validator + class-transformer | 0.15.1 / 0.5.1 |
| Rate limiting | @nestjs/throttler | 6.5.0 |
| Storage | AWS SDK S3 (Cloudflare R2) | 3.1023.0 |
| HTTP client | Axios | 1.14.0 |
| UUID | uuid v7 | 13.0.0 |
| Compilador | SWC | 1.15.21 |
| Testes | Jest + ts-jest | 29.7.0 |

---

## Frontend (`apps/web`)

| Componente | Tecnologia | Versao |
|---|---|---|
| Framework | Next.js (App Router) | 16.2.2 |
| UI | React | 19.2.4 |
| Estado servidor | TanStack React Query | 5.96.2 |
| Formularios | react-hook-form + @hookform/resolvers | 7.72.1 |
| Validacao | Zod | 3.25.76 |
| HTTP client | Axios | 1.14.0 |
| Estilizacao | Tailwind CSS + class-variance-authority | via Next.js |
| Componentes UI | Radix UI (avatar, dialog, dropdown, label, popover, separator, slot) | varias |
| Icones | Lucide React | 1.7.0 |
| Drag and drop | @dnd-kit | 6.3.1 / 10.0.0 |
| Datas | date-fns | 4.1.0 |
| Notificacoes | Sonner | 2.0.7 |
| Temas | next-themes | 0.4.6 |
| Command menu | cmdk | 1.1.1 |
| Upload | react-dropzone | 14.4.1 |
| Calendario | react-day-picker | 8.10.1 |

---

## Pacotes compartilhados

| Pacote | Descricao |
|---|---|
| `@beatwave/database` | Schema Drizzle, relations, operadores e config do drizzle-kit |
| `@beatwave/types` | Contratos de payload compartilhados (album, review, track, user) |
| `@beatwave/tsconfig` | Bases de configuracao TypeScript |

---

## Integracoes externas

| Servico | Uso |
|---|---|
| Spotify Web API | Busca e enriquecimento de albuns |
| Cloudflare R2 (S3) | Armazenamento de avatares |
| Google OAuth | Login social |
| Twitter/X OAuth | Login social |
| Spotify OAuth | Login social |
