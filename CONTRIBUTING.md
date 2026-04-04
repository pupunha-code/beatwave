# Como contribuir com o BeatWave

## Objetivo

Contribuições devem melhorar o produto de forma clara, mantendo consistência técnica e visual.

## Antes de começar

1. Leia a documentação técnica relevante.
2. Verifique as ADRs ativas do projeto.
3. Entenda se a mudança resolve um problema real de produto, UX ou manutenção.

## Princípios de contribuição

1. Prefira mudanças pequenas e objetivas.
2. Evite adicionar complexidade sem necessidade concreta.
3. Respeite a arquitetura do monorepo, o design system e as regras de backend.
4. Não introduza duplicação quando houver padrão consolidado.

## Frontend

1. Preserve a linguagem visual neobrutalista light first do projeto.
2. Use tokens CSS existentes em vez de cores arbitrárias.
3. Evite `useEffect` quando o problema puder ser resolvido com render derivado, eventos ou TanStack Query.

## Backend

1. Services concentram a regra de negócio.
2. Controllers apenas recebem entrada e delegam.
3. Toda entrada HTTP deve ser validada por DTO.
4. O acesso ao banco deve seguir a infraestrutura baseada em Drizzle.

## Validação recomendada

1. Rode lint.
2. Rode testes.
3. Rode build.
4. Revise impacto em rotas públicas e fluxos de autenticação.

## Escopo de boas contribuições

1. Correções de bugs reais.
2. Melhorias de UX consistentes com o projeto.
3. Refatorações que reduzam fragilidade sem aumentar complexidade.
4. Melhorias de tipagem, validação e robustez operacional.
