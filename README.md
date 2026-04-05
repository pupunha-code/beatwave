# BeatWave

> Avalie álbuns. Reorganize tracklists. Faça a música ser sua.

BeatWave é uma aplicação web open source para quem tem opinião sobre música —
não só o que ouve, mas *como* um álbum deveria soar. Dê notas, escreva
resenhas e reorganize qualquer tracklist do jeito que você acha que ela
deveria ser.

Pensa no Letterboxd, mas para álbuns.

## O que dá pra fazer

- Buscar álbuns via integração com Spotify
- Escrever reviews e avaliar álbuns com notas de 0.5 a 5 estrelas
- Reorganizar a tracklist de qualquer álbum do seu jeito
- Seguir outros usuários e acompanhar suas avaliações
- Favoritar seus álbuns preferidos
- Criar seu perfil musical com avatar personalizado

## Stack

| Camada | Tecnologia |
|---|---|
| Frontend | Next.js 16, React 19, TanStack Query, Tailwind CSS |
| Backend | NestJS 11, Better Auth, class-validator |
| Banco | PostgreSQL 16, Drizzle ORM |
| Storage | Cloudflare R2 (S3-compatível) |
| Monorepo | pnpm, Turborepo |

## Estrutura

```
beatwave/
  apps/
    web/          # Frontend Next.js
    api/          # Backend NestJS
  packages/
    database/     # Schema Drizzle e client do banco
    types/        # Contratos TypeScript compartilhados
    tsconfig/     # Bases de TypeScript
  docs/           # Arquitetura, design system, briefing técnico
```

## Requisitos

1. Node.js 20 ou superior
2. `pnpm` 10
3. Docker com `docker compose`

## Banco local

O projeto sobe um PostgreSQL local via `docker compose` com esta configuração:

1. host `127.0.0.1`
2. porta `5434`
3. database `postgres`
4. usuário `postgres`
5. senha `root`
6. schema `beatwave`

URL padrão:

```bash
postgresql://postgres:root@127.0.0.1:5434/postgres?schema=beatwave
```

## Variáveis de ambiente

Os arquivos usados hoje são estes:

1. `apps/api/.env`
2. `apps/web/.env`
3. `packages/database/.env`

As variáveis mais importantes são:

### Backend

1. `PORT`
2. `DATABASE_URL`
3. `BETTER_AUTH_SECRET`
4. `BETTER_AUTH_URL`
5. `URL_FRONTEND`
6. `SPOTIFY_CLIENT_ID`
7. `SPOTIFY_CLIENT_SECRET`
8. `GOOGLE_CLIENT_ID`
9. `GOOGLE_CLIENT_SECRET`
10. `TWITTER_CLIENT_ID`
11. `TWITTER_CLIENT_SECRET`
12. `R2_ACCESS_KEY_ID`
13. `R2_SECRET_ACCESS_KEY`
14. `R2_BUCKET`
15. `R2_ENDPOINT`
16. `R2_REGION`

### Frontend

1. `NEXT_PUBLIC_API_LOCAL_URL`
2. `NEXT_PUBLIC_API_PRODUCTION_URL`

### Database

1. `DATABASE_URL`

## Instalação

Na raiz do projeto:

```bash
pnpm install
```

## Preparar banco

Gerar uma nova migração a partir de alterações no schema:

```bash
pnpm db:generate
```

Aplicar migrações pendentes no banco:

```bash
pnpm db:migrate
```

## Rodar em desenvolvimento

Subir banco, aplicar migrações e iniciar frontend + backend:

```bash
pnpm dev
```

O `predev` executa automaticamente:

1. `docker compose up -d --wait`
2. `pnpm db:migrate`

URLs locais:

1. frontend: `http://localhost:3000`
2. backend: `http://localhost:8001`
3. auth do backend: `http://localhost:8001/api/auth`

## Comandos úteis

Build do monorepo:

```bash
pnpm build
```

Lint do monorepo:

```bash
pnpm lint
```

Testes do monorepo:

```bash
pnpm test
```

Rodar apenas o frontend:

```bash
pnpm --filter @beatwave/web dev
```

Rodar apenas o backend:

```bash
pnpm --filter @beatwave/api dev
```

Abrir Drizzle Studio:

```bash
pnpm --filter @beatwave/database studio
```

Parar o banco local:

```bash
pnpm db:stop
```

## Fluxo recomendado

```bash
pnpm install
pnpm dev
```

Quando houver mudança no schema Drizzle:

```bash
pnpm db:generate
pnpm db:migrate
```

## Validação rápida

Se quiser validar o projeto sem subir em modo de desenvolvimento:

```bash
pnpm lint
pnpm test
pnpm build
```

## Recursos

| Recurso | Link |
|---|---|
| Arquitetura | [`docs/architecture.md`](docs/architecture.md) |
| Design System | [`docs/design.md`](docs/design.md) |
| Regras críticas | [`docs/technical-context/briefing/critical-rules.md`](docs/technical-context/briefing/critical-rules.md) |
| ADRs | [`docs/technical-context/briefing/adrs-summary.md`](docs/technical-context/briefing/adrs-summary.md) |
| Guia de contribuição | [`CONTRIBUTING.md`](CONTRIBUTING.md) |
| Código de conduta | [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md) |

## Comunidade

O BeatWave é um projeto open source mantido pela comunidade **Pupunha Code**.

- Quer contribuir? Leia o [guia de contribuição](CONTRIBUTING.md)
- Precisa de ajuda? Chama a gente no [Discord do Pupunha Code](https://discord.gg/RSbvKPha8R)
- Quer acompanhar o progresso? Confira as [issues abertas](https://github.com/pupunha-code/beatwave/issues)

## Licença

Este projeto está licenciado sob a [GNU General Public License v3](LICENSE.md).
