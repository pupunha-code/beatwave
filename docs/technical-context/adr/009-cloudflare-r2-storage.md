# ADR-009: Cloudflare R2 como storage

**Status:** Aceito
**Data:** 2026-04-03
**Categoria:** infrastructure
**Impacto:** medio

---

## Contexto

O projeto precisa armazenar avatares de usuarios com acesso publico.

## Decisao

Usar Cloudflare R2 como storage de objetos, acessado via AWS SDK S3 (compativel).

## Motivacao

1. Free tier generoso da Cloudflare (10GB storage, 10 milhoes de operacoes Class A/mes)
2. Dominio do projeto ja e gerenciado pelo Cloudflare, simplificando configuracao de DNS e CDN
3. Compatibilidade com AWS SDK S3 elimina vendor lock-in

## Implementacao

- `StorageService` em `apps/api/src/storage/storage.service.ts`
- Configuracao via env vars: `R2_BUCKET`, `R2_ENDPOINT`, `R2_REGION`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_URL`
- Validacao de MIME type (jpeg, png, webp, gif) e limite de 5MB
- Nomes de arquivo gerados com UUID (sem exposicao do nome original)

## Consequencias

- Custo zero para volume esperado
- CDN da Cloudflare integrada ao dominio
- Dependencia de infraestrutura Cloudflare
