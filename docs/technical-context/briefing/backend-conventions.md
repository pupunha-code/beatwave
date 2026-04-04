# Backend Conventions - BeatWave

> Gerado por `/engineer:discover` em 2026-04-03

---

## Estrutura de pastas

```
apps/api/src/
  main.ts                      # Bootstrap, CORS, ValidationPipe, ThrottlerGuard
  app.module.ts                # Composicao de modulos
  app.controller.ts            # Root controller
  app.service.ts               # Root service
  auth/
    auth.config.ts             # Configuracao Better Auth
    dto/
    guard/
    strategies/
  drizzle/
    drizzle.module.ts          # Modulo global do Drizzle
    drizzle.service.ts         # Database client injetavel
  albuns/
    albuns.controller.ts
    albuns.service.ts
    albuns.module.ts
    dto/
    entities/
    Interfaces/
  artists/
    artists.controller.ts
    artists.service.ts
    artists.module.ts
    dto/
    entities/
  tracks/
    tracks.controller.ts
    tracks.service.ts
    tracks.module.ts
    dto/
  reviews/
    reviews.controller.ts
    reviews.service.ts
    reviews.module.ts
    dto/
    entities/
  rating/
    rating.controller.ts
    rating.service.ts
    rating.module.ts
    dto/
    entities/
  users/
    users.controller.ts
    users.service.ts
    users.module.ts
    dto/
  avatars/
    avatars.controller.ts
    avatars.service.ts
    avatars.module.ts
    dto/
  storage/
    storage.controller.ts
    storage.service.ts
    storage.module.ts
  spotify/
    spotify.controller.ts
    spotify.service.ts
    spotify.module.ts
    dto/
    entities/
    interfaces/
```

---

## Padrao arquitetural

NestJS modular com Controller + Service. Nao ha camada de Repository separada; os services acessam o banco via `DrizzleService`.

| Camada | Responsabilidade |
|---|---|
| Controller | Rotas HTTP, decorators de auth, extrai session/params/body |
| Service | Logica de dominio, validacao de negocio, acesso ao banco |
| DTO | Shape de entrada com decorators class-validator |
| Module | Composicao de dependencias do dominio |

---

## Nomenclatura

| Tipo | Padrao | Exemplo |
|---|---|---|
| Arquivo de modulo | `{dominio}.module.ts` | `albuns.module.ts` |
| Arquivo de controller | `{dominio}.controller.ts` | `reviews.controller.ts` |
| Arquivo de service | `{dominio}.service.ts` | `rating.service.ts` |
| Arquivo de DTO | `{acao}-{dominio}.dto.ts` | `create-review.dto.ts` |
| Arquivo de teste | `{dominio}.{camada}.spec.ts` | `albuns.service.spec.ts` |
| Classe DTO | `{Acao}{Dominio}Dto` | `CreateReviewDto` |
| Classe Service | `{Dominio}Service` | `TracksService` |
| Classe Controller | `{Dominio}Controller` | `UsersController` |

---

## Autenticacao

| Decorator | Comportamento |
|---|---|
| `@Session()` | Exige sessao valida; injeta `UserSession` |
| `@OptionalAuth()` | Sessao opcional; `session` pode ser `null` |
| `@AllowAnonymous()` | Sem verificacao de sessao |

Fonte: `@thallesp/nestjs-better-auth`

---

## Validacao

ValidationPipe global habilitado em `main.ts` com `whitelist: true` e `forbidNonWhitelisted: true`. DTOs usam decorators de `class-validator`.

---

## Rate limiting

ThrottlerGuard global: 100 requisicoes por minuto por IP. Configurado em `app.module.ts` via `@nestjs/throttler`.

---

## Banco de dados

Acesso exclusivo via `DrizzleService` injetado nos services. Schema centralizado em `packages/database/src/schema.ts`. IDs gerados com `uuidv7()`.
