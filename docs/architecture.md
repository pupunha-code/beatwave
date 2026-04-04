# Arquitetura do BeatWave

## Visão geral

O BeatWave é um monorepo `pnpm` com frontend em `Next.js`, backend em `NestJS`, persistência em `PostgreSQL` via `Drizzle ORM` e contratos compartilhados em `TypeScript`.

Fluxo macro do sistema:

`Navegador -> apps/web -> apps/api -> packages/database -> PostgreSQL`

Integrações externas principais:

`apps/api -> Spotify Web API`

`apps/api -> Cloudflare R2 compatível com S3`

`apps/api -> Better Auth com sessões em cookie`

## Estrutura do monorepo

1. `apps/web`
   Frontend em `Next.js 16` com `React 19` e `App Router`.

2. `apps/api`
   Backend em `NestJS 11`, responsável por autenticação, regras de domínio e acesso ao banco.

3. `packages/database`
   Pacote central do banco. Contém schema Drizzle, relações, configuração do `drizzle-kit` e utilitários compartilhados de acesso ao banco.

4. `packages/types`
   Contratos compartilhados entre frontend e backend, com foco nos payloads e respostas de álbum, review, track e usuário.

5. `packages/tsconfig`
   Bases de configuração TypeScript reutilizadas pelos apps.

6. `package.json`, `pnpm-workspace.yaml` e `turbo.json`
   Orquestração do workspace, execução de tarefas e composição de build, lint e teste.

## Orquestração do workspace

1. A raiz usa `turbo` para executar `dev`, `build`, `lint` e `test`.

2. O arquivo `pnpm-workspace.yaml` agrupa `apps/*` e `packages/*` no mesmo workspace.

3. O pacote `@beatwave/types` é consumido por frontend e backend.

4. O pacote `@beatwave/database` centraliza o schema, relações e operadores SQL compartilhados.

5. O frontend transpila `@beatwave/types` em `apps/web/next.config.ts`.

## Frontend

### Composição principal

1. O ponto de entrada visual é `apps/web/src/app/layout.tsx`.

2. O arquivo `apps/web/src/app/providers.tsx` reúne três responsabilidades globais:
   autenticação, `React Query` e notificações.

3. O `TanStackProvider` em `apps/web/src/app/providers/TanStackProvider.tsx` cria um `QueryClient` para cache, queries e mutations.

4. O `NavBar` fica no layout raiz e participa de toda a navegação autenticada.

5. O `next.config.ts` define headers de segurança para todas as rotas: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin` e `Permissions-Policy` restritivo.

6. As imagens remotas são restritas a domínios conhecidos: `i.scdn.co` (Spotify), `beatwave-bucket.alessandrordgs.com.br` (R2), `lh3.googleusercontent.com` (Google) e `pbs.twimg.com` (Twitter).

### Estado de autenticação

1. O cliente de autenticação fica em `apps/web/src/lib/auth-client.ts` e usa `better-auth/react`.

2. O contexto principal fica em `apps/web/src/contexts/AuthContext.tsx`.

3. Esse contexto consome `authClient.useSession()`, normaliza o shape do usuário e expõe operações como login, cadastro, logout, atualização de perfil e checagem de username.

4. O frontend usa cookies de sessão com `withCredentials: true` no cliente HTTP definido em `apps/web/src/services/Api.ts`.

### Camada de dados no cliente

1. O cliente HTTP principal usa `axios` em `apps/web/src/services/Api.ts`.

2. Os endpoints de domínio ficam centralizados em `apps/web/src/Utils/enpoints.ts`.

3. As telas usam `React Query` para leitura e mutação de dados, com forte uso de componentes orientados ao cliente.

4. A página `apps/web/src/app/album/[id]/page.tsx` representa bem o padrão atual: ela faz leitura de álbum, reviews, nota do usuário e ordem personalizada de tracks no cliente.

### Rotas e áreas principais

1. `apps/web/src/app/page.tsx`
   Landing page.

2. `apps/web/src/app/(auth)/login/page.tsx`
   Entrada de usuário.

3. `apps/web/src/app/(auth)/register/page.tsx`
   Cadastro.

4. `apps/web/src/app/album/[id]/page.tsx`
   Página de detalhe do álbum, com nota, review e ordenação de tracks.

5. `apps/web/src/app/profile/page.tsx`
   Área de perfil.

## Backend

### Boot e infraestrutura

1. O bootstrap está em `apps/api/src/main.ts`.

2. O backend sobe com `bodyParser: false`, o que é relevante para a integração com `better-auth`.

3. O CORS é montado a partir de `URL_FRONTEND` e `BETTER_AUTH_URL`. Se nenhuma origem estiver configurada, o CORS rejeita todas as requisições (fallback `false`).

4. O `ValidationPipe` global está habilitado com `whitelist: true`, `forbidNonWhitelisted: true` e `transform: true`. Campos não declarados no DTO são removidos automaticamente.

5. A composição de módulos fica em `apps/api/src/app.module.ts`.

6. `ConfigModule` é global.

7. `ThrottlerModule` aplica rate limiting global de 100 requisições por minuto por IP via `ThrottlerGuard` registrado como `APP_GUARD`.

8. `DrizzleModule` injeta o acesso ao banco via `DrizzleService`.

9. `BetterAuthModule.forRoot({ auth })` injeta a camada de autenticação.

### Padrão interno da API

1. Controllers expõem as rotas HTTP.

2. Services concentram a regra de domínio e chamadas ao Drizzle.

3. DTOs usam decorators de `class-validator` para validação automática de entrada. A validação é aplicada globalmente pelo `ValidationPipe`.

4. O acesso ao banco é feito pelo `DrizzleService`, definido em `apps/api/src/drizzle/drizzle.service.ts`.

### Módulos de domínio

1. `AlbunsModule`
   Busca, persistência e leitura de álbuns.

2. `ArtistsModule`
   Persistência e reutilização de artistas.

3. `TracksModule`
   Persistência de faixas e ordem personalizada por usuário.

4. `ReviewsModule`
   Criação e leitura de reviews.

5. `RatingModule`
   Nota individual por usuário e álbum.

6. `UsersModule`
   Leitura e atualização do perfil autenticado.

7. `AvatarsModule`
   Upload e leitura de avatar.

8. `StorageModule`
   Abstração do bucket compatível com S3.

9. `SpotifyModule`
   Integração com a API do Spotify.

## Pacotes compartilhados

### Banco

1. O arquivo central do schema é `packages/database/src/schema.ts`.

2. O pacote `packages/database/src/index.ts` reexporta schema, relations, operadores e `drizzle`.

3. O backend consome schema e operadores via `@beatwave/database` e acessa o banco pelo `DrizzleService`.

### Tipos compartilhados

1. O ponto de entrada fica em `packages/types/src/index.ts`.

2. Os contratos atuais estão divididos em:

3. `packages/types/src/album.ts`

4. `packages/types/src/review.ts`

5. `packages/types/src/track.ts`

6. `packages/types/src/user.ts`

7. Esses tipos reduzem duplicação de payloads e ajudam a manter o frontend acoplado ao contrato real da API.

## Fluxos principais

### Autenticação e sessão

1. O frontend usa `better-auth/react` em `apps/web/src/lib/auth-client.ts`.

2. O backend configura `better-auth` em `apps/api/src/auth/auth.config.ts` com adapter Drizzle.

3. As tabelas `user`, `session`, `account` e `verification` são gerenciadas pela camada de auth dentro do schema Drizzle.

4. A sessão autenticada é consumida no backend com decorators como `@Session()`, `@OptionalAuth()` e `@AllowAnonymous()`.

5. O plugin `username` está habilitado nos dois lados.

6. Há suporte para login com email e senha, Google, Twitter e Spotify.

### Busca e ingestão de álbuns

1. A busca textual usa `SpotifyService.searchAlbum()`.

2. O detalhe do álbum passa por `GET /albuns/info/:id`.

3. Nesse endpoint, o backend primeiro tenta localizar o álbum no banco local por nome e artista.

4. Se o álbum ainda não existir, o backend consulta o Spotify, cria o artista se necessário, persiste o álbum e cria as tracks.

5. Na prática, o endpoint de detalhe funciona como leitura com preenchimento do cache persistente do domínio.

### Reviews e notas

1. `POST /reviews` cria uma review autenticada.

2. `GET /reviews/:id_album` retorna a lista pública de reviews daquele álbum.

3. `POST /rating` grava ou atualiza a nota do usuário para um álbum.

4. `GET /rating/:id` retorna a nota do usuário autenticado e responde `0` quando não existe sessão.

5. Ao criar review com nota, `ReviewsService` também faz `upsert` da nota na tabela `Ratings` dentro da mesma transação.

### Ordenação personalizada de tracks

1. `PUT /tracks/reorder/:id_album` salva a ordem personalizada para um usuário.

2. `GET /tracks/order/:id_album` devolve a ordem salva quando existir, ou a ordem original do álbum quando ainda não houver personalização.

3. `DELETE /tracks/order/:id_album` remove a personalização e restaura a ordem original.

4. A persistência fica na tabela `TracksOrder`, com unicidade por usuário e álbum.

### Avatar e mídia

1. `POST /avatars` recebe upload de arquivo.

2. `StorageService` envia o arquivo para o bucket configurado por `R2_BUCKET`, `R2_ENDPOINT`, `R2_REGION`, `R2_ACCESS_KEY_ID` e `R2_SECRET_ACCESS_KEY`.

3. O retorno do upload já entrega a URL pública e a chave do objeto.

4. O perfil do usuário guarda a URL final no campo `image` da tabela `user`.

## Modelo de dados

### Tabelas de autenticação

1. `user`

2. `session`

3. `account`

4. `verification`

### Tabelas de domínio

1. `Albuns`

2. `Artists`

3. `Tracks`

4. `Reviews`

5. `Ratings`

6. `TracksOrder`

7. `Favorites`

8. `Follows`

### Relações mais importantes

1. Um usuário pode ter muitas reviews, notas, ordens personalizadas, favoritos e relações de seguir.

2. Um álbum pertence a um artista e pode ter muitas tracks, reviews, notas, favoritos e ordens personalizadas.

3. `Ratings` e `TracksOrder` têm unicidade por usuário e álbum.

4. `Follows` usa chave composta para modelar a relação entre seguidor e seguido.

## Integrações externas

1. Spotify Web API
   Busca de álbuns e enriquecimento do detalhe do álbum.

2. Better Auth
   Autenticação com email e senha, login social e sessão baseada em cookie.

3. Cloudflare R2 compatível com S3
   Armazenamento de avatar e outros arquivos públicos.

## Arquivos de referência

1. `README.md`
   Setup, ambiente e comandos do monorepo.

2. `docs/design.md`
   Sistema visual do frontend.

3. `apps/web/src/app/layout.tsx`
   Estrutura global do frontend.

4. `apps/web/src/contexts/AuthContext.tsx`
   Estado de autenticação no cliente.

5. `apps/web/src/app/album/[id]/page.tsx`
   Exemplo mais completo de consumo do backend no frontend.

6. `apps/api/src/app.module.ts`
   Composição de módulos do backend.

7. `apps/api/src/auth/auth.config.ts`
   Configuração de autenticação.

8. `apps/api/src/albuns/albuns.controller.ts`
   Fluxo de busca e persistência de álbum.

9. `apps/api/src/reviews/reviews.service.ts`
   Transação entre review e nota.

10. `apps/api/src/tracks/tracks.service.ts`
    Ordem personalizada de tracks.

11. `packages/database/src/schema.ts`
    Fonte da verdade do modelo de dados.

12. `packages/types/src/index.ts`
    Entrada dos contratos compartilhados.

## Observações atuais

1. A arquitetura favorece simplicidade operacional: um frontend, uma API, um banco e dois pacotes compartilhados centrais.

2. A página de álbum é a principal costura entre busca externa, persistência local, interação social e personalização do usuário.

3. O backend atua tanto como API de domínio quanto como adaptador de integrações externas.

4. O frontend atual concentra bastante lógica no cliente, especialmente nas telas autenticadas e interativas.

5. O documento descreve a arquitetura atual do repositório e não um estado futuro desejado.
