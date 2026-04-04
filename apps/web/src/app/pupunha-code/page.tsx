import Link from 'next/link'
import { Card } from '@/components/ui/card'

const contentBlocks = [
  {
    title: '1. Projeto open source',
    paragraphs: [
      'O BeatWave é um projeto open source criado pela comunidade Pupunha Code, com código aberto disponível no GitHub.',
      'O projeto serve como referência prática de desenvolvimento colaborativo, aplicando padrões técnicos sólidos e arquitetura bem documentada.',
    ],
  },
  {
    title: '2. Stack e arquitetura',
    paragraphs: [
      'Construído com NestJS 11, Drizzle ORM, PostgreSQL e Next.js 16, o projeto adota padrões modernos de desenvolvimento.',
      'A arquitetura é documentada através de ADRs que garantem decisões técnicas fundamentadas e rastreáveis.',
    ],
  },
  {
    title: '3. Contribuições e comunidade',
    paragraphs: [
      'O projeto está aberto a contribuições que agreguem valor técnico e respeitem os padrões estabelecidos.',
      'Contribuidores encontram documentação clara sobre regras críticas, design system e boas práticas no repositório.',
    ],
  },
  {
    title: '4. Sobre a Pupunha Code',
    paragraphs: [
      'A Pupunha Code é uma comunidade de desenvolvedores do Amapá focada em conectar talentos locais, compartilhar conhecimento e fortalecer o ecossistema tech.',
      'O BeatWave representa um dos projetos colaborativos da comunidade, demonstrando como construir produtos digitais com qualidade e execução consistente.',
    ],
  },
]

export default function PupunhaCodePage() {
  return (
    <div className="mx-auto max-w-4xl">
      <Card className="p-8 md:p-10">
        <div className="space-y-6">
          <div>
            <div className="inline-flex items-center border-2 border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-blue)]">
              Pupunha Code
            </div>
            <h1 className="mt-4 text-4xl font-black tracking-tight text-[var(--text-primary)] md:text-6xl">
              Projeto open source da Pupunha Code
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)] md:text-lg">
              O BeatWave é desenvolvido pela <Link href="https://pupunhacode.com" target="_blank" rel="noreferrer" className="font-bold text-[var(--text-primary)] underline underline-offset-4 transition-colors duration-200 hover:text-[var(--accent-blue)]">Pupunha Code</Link>, comunidade de desenvolvedores do Amapá focada em conectar talentos locais, compartilhar conhecimento e fortalecer o ecossistema tech.
            </p>
          </div>

          <div className="space-y-5">
            {contentBlocks.map((block) => (
              <section key={block.title} className="border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 shadow-[3px_3px_0px_0px_var(--border-strong)]">
                <h2 className="text-2xl font-black text-[var(--text-primary)]">{block.title}</h2>
                <div className="mt-3 space-y-3">
                  {block.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="leading-relaxed text-[var(--text-secondary)]">
                      {paragraph}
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
