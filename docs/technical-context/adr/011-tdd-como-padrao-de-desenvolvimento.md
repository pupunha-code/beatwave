# ADR-011: TDD como padrao de desenvolvimento

**Status:** Aceito
**Data:** 2026-04-03
**Categoria:** engineering
**Impacto:** alto

---

## Contexto

O BeatWave concentra regras de negocio em services do backend, contratos compartilhados em `packages/types` e uma camada de frontend com fluxos interativos e autenticados. Esse perfil aumenta o risco de regressao quando mudancas sao feitas sem validacao automatizada orientada a comportamento.

O estado atual dos testes tambem e fraco. Ha varios arquivos `.spec.ts` apenas com testes de scaffolding e ha regras importantes sem cobertura real, especialmente em validacao, transacoes, integracoes e fluxo de usuario.

Sem um processo claro, a tendencia natural e escrever o codigo primeiro e deixar testes para depois, o que quase sempre resulta em cobertura parcial, testes superficiais ou ausencia total de teste.

## Decisao

Adotar TDD como padrao de desenvolvimento para mudancas de comportamento no projeto.

A sequencia esperada passa a ser:

1. Escrever um teste que expresse o comportamento desejado ou o bug reproduzido
2. Executar o teste e confirmar falha
3. Implementar a menor mudanca possivel para fazer o teste passar
4. Refatorar mantendo os testes verdes

## Onde a regra se aplica

1. Novas regras de negocio em services do backend
2. Correcoes de bugs com comportamento reproduzivel
3. Validacoes em DTOs, serializers e contratos de entrada e saida
4. Funcoes utilitarias puras ou com baixo acoplamento de infraestrutura
5. Fluxos criticos do frontend quando houver comportamento observavel e automatizavel

## Onde TDD pode nao ser obrigatorio

1. Mudancas puramente visuais sem comportamento associado
2. Documentacao
3. Refactors mecanicos que nao alteram comportamento observavel
4. Spikes tecnicos ou prototipos descartaveis
5. Integracoes cujo primeiro passo seja apenas descobrir viabilidade tecnica

Mesmo nesses casos, se a mudanca sair do modo exploratorio e entrar no codigo de producao, ela deve voltar ao fluxo normal com testes.

## Regras praticas

1. Bug corrigido deve vir com teste que reproduza o problema anterior
2. Nova regra de negocio deve nascer com teste de comportamento
3. Testes devem validar resultado observavel, nao detalhes internos de implementacao
4. Refatoracao sem teste previo so deve ocorrer quando o risco for realmente baixo e o motivo for claro
5. Pull requests com mudanca relevante de comportamento sem teste passam a ser excecao, nao regra

## Ordem de prioridade para testes

1. Services com regra de negocio
2. DTOs com validacao
3. Fluxos com transacao
4. Integracoes com auth, storage e APIs externas, usando mocks nos limites do sistema
5. Componentes e telas com interacao critica para o usuario

## Consequencias

1. O ritmo inicial de implementacao pode parecer mais lento em mudancas pequenas
2. A confiabilidade tende a subir porque bugs passam a ser reproduzidos e fixados com prova automatizada
3. Refactors ficam mais seguros
4. Revisao de codigo passa a cobrar a ausencia de teste como desvio de processo
5. O projeto passa a privilegiar design orientado a comportamento e menor acoplamento

## Criterio de sucesso

Consideramos esta ADR seguida quando:

1. Mudancas de comportamento chegam acompanhadas de testes relevantes
2. Correcoes de bug incluem reproducao automatizada
3. Novos testes deixam de ser apenas scaffolding e passam a verificar regra real
4. O time usa teste como ferramenta de desenho, nao apenas como etapa final
