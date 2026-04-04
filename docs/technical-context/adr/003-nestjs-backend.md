# ADR-003: NestJS como framework backend

**Status:** Aceito
**Data:** 2026-04-03
**Categoria:** backend
**Impacto:** alto

---

## Contexto

O projeto precisa de um backend estruturado com autenticacao, integracao com APIs externas e acesso a banco de dados.

## Decisao

Usar NestJS com Express como HTTP adapter.

## Motivacao

1. Aprendizado: o autor queria aprofundar conhecimento em NestJS
2. Arquitetura modular: NestJS impoe organizacao via modulos, providers e decorators
3. Express como adapter por familiaridade previa

## Convencoes obrigatorias

- Cada dominio tem seu proprio modulo (controller + service + dto)
- Services concentram logica de negocio e acesso ao banco
- Controllers apenas roteiam e extraem dados da request
- DTOs validam entrada via class-validator
- ValidationPipe global com `whitelist: true` e `forbidNonWhitelisted: true`
- ThrottlerGuard global: 100 req/min por IP

## Consequencias

- Estrutura previsivel e consistente entre modulos
- Curva de aprendizado para contribuidores que nao conhecem NestJS
- Boilerplate maior que frameworks mais leves (Fastify puro, Hono)
