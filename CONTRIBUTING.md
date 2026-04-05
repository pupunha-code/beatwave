# Como contribuir com o BeatWave

Obrigado por querer contribuir! O BeatWave é um projeto open source da comunidade Pupunha Code e toda ajuda é bem-vinda.

## Precisa de ajuda?

Se tiver qualquer dúvida sobre o projeto, como configurar o ambiente, entender a arquitetura ou escolher uma issue para trabalhar, chama a gente no **[Discord do Pupunha Code](https://discord.gg/RSbvKPha8R)**. A comunidade está lá pra ajudar!

## Primeiros passos

1. Faça um fork do repositório
2. Clone o seu fork localmente
3. Configure o ambiente seguindo o [README](README.md)
4. Crie uma branch a partir da `main` (`git checkout -b minha-feature`)
5. Faça suas alterações
6. Rode `pnpm lint`, `pnpm test` e `pnpm build` para validar
7. Faça commit das suas alterações
8. Abra um Pull Request para a branch `main`

## Escolhendo o que fazer

Confira as [issues abertas](https://github.com/pupunha-code/beatwave/issues) para encontrar algo que te interesse. Issues marcadas com `good first issue` são ótimas para quem está começando.

Se quiser trabalhar em algo que ainda não tem issue, abra uma issue primeiro para discutir a ideia com a comunidade.

## Objetivo

Contribuições devem melhorar o produto de forma clara, mantendo consistência técnica e visual.

## Antes de começar

1. Leia a documentação técnica relevante em [`docs/`](docs/).
2. Verifique as [ADRs ativas](docs/technical-context/briefing/adrs-summary.md) do projeto.
3. Entenda se a mudança resolve um problema real de produto, UX ou manutenção.

## Princípios de contribuição

1. Prefira mudanças pequenas e objetivas.
2. Evite adicionar complexidade sem necessidade concreta.
3. Respeite a arquitetura do monorepo, o design system e as regras de backend.
4. Não introduza duplicação quando houver padrão consolidado.

## Frontend

1. Preserve a linguagem visual neobrutalista do projeto.
2. Use tokens CSS existentes em vez de cores arbitrárias.
3. Evite `useEffect` quando o problema puder ser resolvido com render derivado, eventos ou TanStack Query.
4. Bordas sempre quadradas — nunca use `rounded-*`.
5. Consulte o [design system](docs/design.md) para referência visual.

## Backend

1. Services concentram a regra de negócio.
2. Controllers apenas recebem entrada e delegam.
3. Toda entrada HTTP deve ser validada por DTO com class-validator.
4. O acesso ao banco deve seguir a infraestrutura baseada em Drizzle.
5. Operações compostas devem usar transação.

## Validação recomendada

Antes de abrir um PR, rode:

```bash
pnpm lint
pnpm test
pnpm build
```

E revise o impacto em rotas públicas e fluxos de autenticação.

## Escopo de boas contribuições

1. Correções de bugs reais.
2. Melhorias de UX consistentes com o projeto.
3. Refatorações que reduzam fragilidade sem aumentar complexidade.
4. Melhorias de tipagem, validação e robustez operacional.
5. Novas features descritas em issues abertas.

## Código de conduta

Este projeto segue um [Código de Conduta](CODE_OF_CONDUCT.md). Ao participar, você concorda em respeitar suas diretrizes.
