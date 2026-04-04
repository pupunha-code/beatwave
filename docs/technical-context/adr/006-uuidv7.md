# ADR-006: UUIDv7 como estrategia de ID

**Status:** Aceito
**Data:** 2026-04-03
**Categoria:** database
**Impacto:** medio

---

## Contexto

O projeto precisa de uma estrategia de geracao de IDs para todas as tabelas.

## Decisao

Usar UUIDv7 gerado via `v7()` do pacote `uuid`.

## Motivacao

UUIDv7 inclui timestamp no prefixo, o que garante ordenacao temporal natural. Diferente de UUIDv4 (aleatorio), registros inseridos em sequencia mantem ordem cronologica no indice B-tree do banco, melhorando performance de queries ordenadas por data de criacao.

## Alternativas descartadas

- **Auto-increment:** expoe sequencialidade e volume de dados na API publica
- **UUIDv4:** sem ordenacao temporal, fragmenta indices B-tree
- **CUID/CUID2:** funcional, mas UUIDv7 e um padrao IETF

## Consequencias

- IDs sao strings de 36 caracteres (maior que inteiros)
- Ordenacao por ID equivale a ordenacao por data de criacao
- Nao expoe informacao sobre volume de registros
