# ADR-010: useEffect somente quando necessario

**Status:** Aceito
**Data:** 2026-04-03
**Categoria:** frontend
**Impacto:** medio

---

## Contexto

O frontend usa React 19, App Router e TanStack React Query. Nesse contexto, `useEffect` e frequentemente usado em excesso para derivar estado, sincronizar dados que ja estao no render ou disparar logica que deveria viver em event handlers, queries ou valores derivados.

Esse padrao aumenta complexidade, cria renderizacoes em cascata, introduz estados intermediarios desnecessarios e gera bugs sutis de sincronizacao.

## Decisao

Usar `useEffect` apenas quando houver sincronizacao real com sistemas externos ou efeitos colaterais que nao podem ser representados diretamente no render.

## Casos permitidos

1. Inscricao e cleanup de listeners externos
2. Integracao com APIs imperativas do navegador ou bibliotecas de terceiros
3. Timers, polling manual e side effects equivalentes
4. Sincronizacao explicita com storage, URL ou analytics quando nao houver abstracao melhor

## Casos que devem ser evitados

1. Derivar estado a partir de props, query data ou valores ja disponiveis no render
2. Copiar dados de servidor para `useState` apenas para exibicao
3. Resetar estado dentro de effect como mecanismo principal de fluxo
4. Disparar busca manual quando TanStack Query ja cobre o caso
5. Atualizar estado sincronicamente em effect sem necessidade de sincronizacao externa

## Alternativas preferidas

1. Valores derivados diretamente no render
2. `useMemo` apenas quando houver custo real de recomputacao
3. Event handlers para reacoes a interacao do usuario
4. TanStack Query para leitura, cache e invalidação de dados remotos
5. Componentes controlados e composicao de estado mais local

## Consequencias

1. Menos efeitos colaterais acidentais no frontend
2. Menos renderizacoes em cascata
3. Fluxos de tela mais previsiveis
4. Revisoes de codigo passam a tratar `useEffect` como excecao, nao como ferramenta padrao
