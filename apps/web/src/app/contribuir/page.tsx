import { Card } from '@/components/ui/card'

const contributionBlocks = [
  {
    title: '1. Antes de contribuir',
    items: [
      'Entenda o contexto técnico do projeto e as ADRs ativas.',
      'Confirme se a mudança faz sentido para o produto, não só para o código.',
      'Prefira mudanças pequenas, com impacto claro e validação objetiva.',
    ],
  },
  {
    title: '2. Padrões esperados',
    items: [
      'Frontend em Next.js com design system neobrutalista já definido.',
      'Backend em NestJS com regras de domínio concentradas em services.',
      'Banco com Drizzle ORM e acesso sempre via infraestrutura padronizada.',
    ],
  },
  {
    title: '3. O que revisar antes de abrir contribuição',
    items: [
      'Consistência visual com os tokens e componentes atuais.',
      'Impacto em autenticação, perfil, busca, reviews e páginas públicas.',
      'Cobertura por lint, testes e build sempre que a mudança exigir.',
    ],
  },
]

export default function ContributePage() {
  return (
    <div className="mx-auto max-w-4xl">
      <Card className="p-8 md:p-10">
        <div className="space-y-6">
          <div>
            <div className="inline-flex items-center border-2 border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-blue)]">
              Comunidade
            </div>
            <h1 className="mt-4 text-4xl font-black tracking-tight text-[var(--text-primary)] md:text-6xl">
              Como contribuir
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)] md:text-lg">
              O BeatWave aceita contribuições com foco em produto, consistência técnica e qualidade de execução. O guia textual completo também está disponível no arquivo <span className="font-bold text-[var(--text-primary)]">CONTRIBUTING.md</span>.
            </p>
          </div>

          <div className="space-y-5">
            {contributionBlocks.map((block) => (
              <section key={block.title} className="border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 shadow-[3px_3px_0px_0px_var(--border-strong)]">
                <h2 className="text-2xl font-black text-[var(--text-primary)]">{block.title}</h2>
                <div className="mt-3 space-y-2">
                  {block.items.map((item) => (
                    <p key={item} className="leading-relaxed text-[var(--text-secondary)]">
                      {item}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </Card>
    </div>
  )
}
