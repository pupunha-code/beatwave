# Regras Criticas - BeatWave

> Gerado por `/engineer:discover` em 2026-04-03

---

## Regras obrigatorias

1. **Toda entrada HTTP deve ser validada via DTO com class-validator.** O ValidationPipe global rejeita campos nao declarados (`whitelist: true`, `forbidNonWhitelisted: true`). Nunca usar `@Body()` sem DTO tipado.

2. **Endpoints que modificam dados de usuario devem exigir `@Session()`.** Apenas endpoints de leitura publica podem usar `@AllowAnonymous()`. Usar `@OptionalAuth()` quando a sessao enriquece a resposta mas nao e obrigatoria.

3. **Acesso ao banco e exclusivo via DrizzleService.** Nao criar clientes SQL ad hoc fora da infraestrutura de banco. Services consomem `DrizzleService` injetado.

4. **IDs sao gerados com `uuidv7()`.** Nunca usar auto-increment ou uuid v4.

5. **Operacoes que envolvem leitura + escrita em sequencia devem usar `$transaction`.** Evitar race conditions entre validacao e persistencia.

---

## Design System (Frontend)

1. **Bordas sempre quadradas.** Nunca usar `rounded-*` em elementos de UI.

2. **Sombras offset solidas.** Apenas `4px` (cards) ou `3px` (elementos menores). Nunca usar `shadow-md`, `shadow-lg` ou blur. Cor da sombra: `var(--border-strong)`, nunca `#000`.

3. **Fonte unica: Bricolage Grotesque.** Nunca adicionar segunda familia tipografica.

4. **Cores exclusivamente via tokens CSS.** Definidos em `apps/web/src/app/globals.css`. Nunca usar cores hardcoded fora do sistema de tokens.

---

## Checklist de conformidade

Antes de submeter qualquer mudanca:

- [ ] DTOs tem decorators class-validator
- [ ] Endpoints de escrita exigem sessao
- [ ] Operacoes compostas usam $transaction
- [ ] IDs usam uuidv7
- [ ] Frontend segue design system neobrutalism (sem rounded, sombras solidas)
- [ ] Cores vem dos tokens CSS
