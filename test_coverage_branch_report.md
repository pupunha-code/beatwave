# Exame de Cobertura de Testes do Branch

## Informacoes do Branch
* Branch: main (mudancas locais nao commitadas)
* Total de arquivos alterados: 10
* Arquivos com preocupacoes de cobertura de testes: 9

## Resumo Executivo

Todos os arquivos `.spec.ts` existentes contem apenas o teste padrao de scaffolding do NestJS (`should be defined`), sem nenhum teste de comportamento real. As mudancas introduzem validacao de entrada via class-validator em 6 DTOs, validacao de MIME/tamanho no StorageService, rate limiting global via ThrottlerModule e uso de transacao no TracksService. Nenhuma dessas funcionalidades tem qualquer cobertura de teste.

O modulo `users` nao possui nenhum arquivo de teste.

## Exame dos Arquivos Alterados

### 1. apps/api/src/storage/storage.service.ts
**Mudancas Feitas**:
* Validacao de MIME type contra lista de permitidos (jpeg, png, webp, gif)
* Limite de tamanho de arquivo (5MB)
* Geracao de nome de arquivo com UUID em vez de usar nome original
* Sanitizacao da extensao de arquivo via regex

**Cobertura de Testes Atual**:
* Arquivo de teste: `storage/storage.service.spec.ts`
* Status da cobertura: Nao coberto (apenas `should be defined`)

**Testes Ausentes**:
* [ ] Rejeitar arquivo com MIME type nao permitido (ex: `application/pdf`) e lancar `BadRequestException`
* [ ] Rejeitar arquivo acima de 5MB e lancar `BadRequestException`
* [ ] Aceitar cada MIME type permitido (jpeg, png, webp, gif)
* [ ] Aceitar arquivo exatamente no limite de 5MB
* [ ] Gerar key com formato `timestamp_uuid.extensao`
* [ ] Sanitizar extensao invalida (ex: `../../etc/passwd`) removendo-a
* [ ] Aceitar extensao valida alfanumerica
* [ ] Lancar `InternalServerErrorException` quando S3Client falhar no upload
* [ ] Lancar `InternalServerErrorException` quando S3Client falhar no removeFile

**Prioridade**: Alta
**Justificativa**: Validacao de upload e seguranca no tratamento de nomes de arquivo. Falhas aqui podem permitir upload de arquivos maliciosos ou path traversal na key do S3.

### 2. apps/api/src/tracks/tracks.service.ts
**Mudancas Feitas**:
* Metodo `updateTracksOrder` agora executa dentro de `$transaction`
* Validacoes de negocio: album deve ter faixas, quantidade deve bater, sem duplicatas, sem IDs invalidos

**Cobertura de Testes Atual**:
* Arquivo de teste: `tracks/tracks.service.spec.ts`
* Status da cobertura: Nao coberto (apenas `should be defined`, mock do DrizzleService vazio)

**Testes Ausentes**:
* [ ] Lancar `NotFoundException` quando album nao tem faixas
* [ ] Lancar `BadRequestException` quando quantidade de IDs recebidos difere da quantidade de faixas
* [ ] Lancar `BadRequestException` quando ha IDs duplicados na lista
* [ ] Lancar `BadRequestException` quando ha IDs que nao pertencem ao album
* [ ] Sucesso: criar novo TracksOrder quando nao existe
* [ ] Sucesso: atualizar TracksOrder existente
* [ ] Verificar que toda a operacao roda dentro de `$transaction`
* [ ] `findTrackList` retorna ordem customizada quando TracksOrder existe
* [ ] `findTrackList` retorna ordem original quando TracksOrder nao existe
* [ ] `findTrackList` inclui faixas restantes (nao presentes no order) ao final

**Prioridade**: Alta
**Justificativa**: Logica de negocio com multiplas validacoes e uso de transacao. Bugs aqui podem corromper a ordem de faixas do usuario.

### 3. apps/api/src/reviews/dto/create-review.dto.ts
**Mudancas Feitas**:
* Decorators: `@IsString`, `@MinLength(5)`, `@MaxLength(5000)` em `review`
* `@Matches(/^\d{4}-\d{2}-\d{2}$/)` em `listen_at`
* `@IsOptional`, `@IsNumber`, `@Min(0.5)`, `@Max(5)` em `rating`

**Cobertura de Testes Atual**:
* Arquivo de teste: Nenhum
* Status da cobertura: Nao coberto

**Testes Ausentes**:
* [ ] Rejeitar `review` com menos de 5 caracteres
* [ ] Rejeitar `review` com mais de 5000 caracteres
* [ ] Rejeitar `listen_at` que nao siga formato YYYY-MM-DD (ex: `2024/01/01`, `abc`)
* [ ] Aceitar `listen_at` valido (ex: `2024-01-15`)
* [ ] Rejeitar `rating` abaixo de 0.5
* [ ] Rejeitar `rating` acima de 5
* [ ] Aceitar DTO sem `rating` (campo opcional)
* [ ] Rejeitar propriedades extras (whitelist + forbidNonWhitelisted)

**Prioridade**: Media
**Justificativa**: Validacao de entrada garante integridade dos dados de review. O regex de data e os limites de rating sao pontos propensos a erros.

### 4. apps/api/src/rating/dto/create-rating.dto.ts
**Mudancas Feitas**:
* Decorators: `@IsString` em `id_album`, `@IsNumber` + `@Min(0.5)` + `@Max(5)` em `rating`

**Cobertura de Testes Atual**:
* Arquivo de teste: Nenhum
* Status da cobertura: Nao coberto

**Testes Ausentes**:
* [ ] Rejeitar `rating` nao numerico
* [ ] Rejeitar `rating` abaixo de 0.5
* [ ] Rejeitar `rating` acima de 5
* [ ] Rejeitar `id_album` nao string
* [ ] Aceitar DTO valido com valores nos limites (0.5 e 5)

**Prioridade**: Media
**Justificativa**: Limites de rating sao regra de negocio critica. Valores fora do range corrompem a media de avaliacoes.

### 5. apps/api/src/users/dto/update-profile.dto.ts
**Mudancas Feitas**:
* Decorators: `@IsOptional`, `@MinLength(3)`, `@MaxLength(100)` em `name`
* `@MinLength(3)`, `@MaxLength(50)` em `username`
* `@IsString` em `image` (aceita null)

**Cobertura de Testes Atual**:
* Arquivo de teste: Nenhum (modulo users nao tem nenhum spec)
* Status da cobertura: Nao coberto

**Testes Ausentes**:
* [ ] Rejeitar `name` com menos de 3 caracteres
* [ ] Rejeitar `username` com menos de 3 caracteres
* [ ] Rejeitar `username` com mais de 50 caracteres
* [ ] Aceitar DTO com todos os campos opcionais omitidos
* [ ] Aceitar `image` como null

**Prioridade**: Media
**Justificativa**: Validacao de perfil de usuario. Usernames muito curtos ou longos afetam a experiencia e podem causar problemas de exibicao.

### 6. apps/api/src/tracks/dto/updateOrder.dto.ts
**Mudancas Feitas**:
* Decorators: `@IsArray`, `@IsString({ each: true })`, `@ArrayMinSize(1)` em `id_tracks`

**Cobertura de Testes Atual**:
* Arquivo de teste: Nenhum
* Status da cobertura: Nao coberto

**Testes Ausentes**:
* [ ] Rejeitar `id_tracks` vazio
* [ ] Rejeitar `id_tracks` com elementos nao string
* [ ] Rejeitar quando `id_tracks` nao e array
* [ ] Aceitar array valido de strings

**Prioridade**: Baixa
**Justificativa**: Validacao simples, e o service ja faz validacoes adicionais de negocio. Risco baixo.

### 7. apps/api/src/albuns/dto/create-albun.dto.ts
**Mudancas Feitas**:
* Decorators: `@IsString` + `@MaxLength(500)` em `cover`, `@IsString` + `@MaxLength(300)` em `name`

**Cobertura de Testes Atual**:
* Arquivo de teste: Nenhum
* Status da cobertura: Nao coberto

**Testes Ausentes**:
* [ ] Rejeitar `name` com mais de 300 caracteres
* [ ] Rejeitar `cover` com mais de 500 caracteres
* [ ] Rejeitar campos nao string

**Prioridade**: Baixa
**Justificativa**: Validacao direta de comprimento maximo. Baixa complexidade.

### 8. apps/api/src/artists/dto/create-artist.dto.ts
**Mudancas Feitas**:
* Decorators: `@IsString` + `@MaxLength(300)` em `name`

**Cobertura de Testes Atual**:
* Arquivo de teste: Nenhum
* Status da cobertura: Nao coberto

**Testes Ausentes**:
* [ ] Rejeitar `name` com mais de 300 caracteres
* [ ] Rejeitar `name` nao string

**Prioridade**: Baixa
**Justificativa**: DTO trivial com unica validacao. Menor risco.

### 9. apps/api/src/app.module.ts
**Mudancas Feitas**:
* ThrottlerModule configurado com 100 requisicoes por 60 segundos
* ThrottlerGuard registrado como APP_GUARD global

**Cobertura de Testes Atual**:
* Arquivo de teste: `app.controller.spec.ts` (nao testa o modulo, apenas o controller)
* Status da cobertura: Nao coberto

**Testes Ausentes**:
* [ ] Teste e2e: verificar que endpoint retorna 429 apos exceder limite de requisicoes
* [ ] Verificar que ThrottlerGuard esta ativo como guard global

**Prioridade**: Media
**Justificativa**: Rate limiting incorreto pode bloquear usuarios legitimos ou nao proteger contra abuso. Teste e2e e a forma mais confiavel de validar.

### 10. apps/api/src/main.ts
**Mudancas Feitas**:
* ValidationPipe global com `whitelist: true`, `forbidNonWhitelisted: true`, `transform: true`
* CORS fallback alterado para `false` quando nao ha origens

**Cobertura de Testes Atual**:
* Arquivo de teste: Nenhum
* Status da cobertura: Nao coberto

**Testes Ausentes**:
* [ ] Teste e2e: verificar que payload com propriedades extras e rejeitado (forbidNonWhitelisted)
* [ ] Teste e2e: verificar que string numerica e transformada para number quando DTO espera number (transform)

**Prioridade**: Baixa
**Justificativa**: O ValidationPipe e testado indiretamente pelos testes dos DTOs. Testes e2e sao uteis mas menos prioritarios que os unitarios.

## Plano de Implementacao de Testes

### Testes de Alta Prioridade

1. **StorageService (validacao de upload)**
   * Arquivo de teste: `apps/api/src/storage/storage.service.spec.ts`
   * Cenarios de teste:
     * Rejeitar MIME type invalido com BadRequestException
     * Rejeitar arquivo maior que 5MB com BadRequestException
     * Gerar key segura com UUID (sem nome original do usuario)
     * Sanitizar extensoes maliciosas
     * Tratar erros do S3Client
   * Estrutura sugerida:
   ```typescript
   describe('uploadFile', () => {
     describe('validacao de MIME type', () => {
       it('deve rejeitar application/pdf', async () => { ... })
       it('deve aceitar image/jpeg', async () => { ... })
     })
     describe('validacao de tamanho', () => {
       it('deve rejeitar arquivo acima de 5MB', async () => { ... })
     })
     describe('geracao de key', () => {
       it('deve gerar key com UUID em vez de nome original', async () => { ... })
       it('deve remover extensao com caracteres invalidos', async () => { ... })
     })
   })
   ```

2. **TracksService (updateTracksOrder com transacao)**
   * Arquivo de teste: `apps/api/src/tracks/tracks.service.spec.ts`
   * Cenarios de teste:
     * Cada validacao de negocio (album vazio, contagem, duplicatas, IDs invalidos)
     * Upsert correto (criacao e atualizacao)
     * Execucao dentro de $transaction
   * Estrutura sugerida:
   ```typescript
   describe('updateTracksOrder', () => {
     it('deve lancar NotFoundException quando album nao tem faixas', async () => { ... })
     it('deve lancar BadRequestException quando quantidade de IDs nao bate', async () => { ... })
     it('deve lancar BadRequestException quando ha IDs duplicados', async () => { ... })
     it('deve lancar BadRequestException quando ha IDs de outro album', async () => { ... })
     it('deve criar TracksOrder quando nao existe', async () => { ... })
   })
   ```

### Testes de Media Prioridade

3. **CreateReviewDto (validacao de entrada)**
   * Arquivo de teste a criar: `apps/api/src/reviews/dto/create-review.dto.spec.ts`
   * Usar `class-validator` diretamente com `validate()` para testar cada constraint

4. **CreateRatingDto (validacao de entrada)**
   * Arquivo de teste a criar: `apps/api/src/rating/dto/create-rating.dto.spec.ts`
   * Foco nos limites 0.5 e 5 do rating

5. **UpdateProfileDto (validacao de entrada)**
   * Arquivo de teste a criar: `apps/api/src/users/dto/update-profile.dto.spec.ts`
   * Testar todos os campos opcionais e limites de comprimento

6. **ThrottlerModule (rate limiting)**
   * Arquivo de teste a criar: `apps/api/test/throttle.e2e-spec.ts`
   * Teste e2e disparando requisicoes acima do limite

### Testes de Baixa Prioridade

7. **UpdateTracksOrderDto, CreateAlbumDto, CreateArtistDto**
   * DTOs simples com validacoes triviais
   * Podem ser cobertos em batch num unico arquivo ou junto aos testes de controller

## Estatisticas Resumidas
* Arquivos analisados: 10
* Arquivos com cobertura de testes adequada: 0
* Arquivos precisando de testes adicionais: 9 (main.ts excluido por ser bootstrap)
* Total de cenarios de teste identificados: 42
* Esforco estimado: 4 a 6 horas

## Recomendacoes

1. Priorizar StorageService e TracksService pois contem logica de negocio e seguranca real, nao apenas validacao declarativa.
2. Para os DTOs, criar um helper generico que instancie o DTO, aplique `plainToInstance` + `validate` do class-validator e retorne os erros. Isso evita duplicacao de boilerplate nos testes.
3. Substituir os specs scaffolded (que testam apenas `should be defined`) por testes de comportamento real. Specs que so verificam existencia dao falsa sensacao de cobertura.
4. Considerar um teste e2e para o ThrottlerModule, pois testar rate limiting unitariamente nao valida o comportamento real do guard no pipeline HTTP.
5. Criar arquivo de teste para o modulo `users` que atualmente nao tem nenhum spec.
