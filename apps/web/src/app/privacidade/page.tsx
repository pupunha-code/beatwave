import { Card } from '@/components/ui/card'

const sections = [
  {
    title: '1. Dados que coletamos',
    paragraphs: [
      'Coletamos os dados que você informa ao criar conta, como nome, email, username e imagem de perfil.',
      'Também armazenamos informações técnicas mínimas para autenticação, sessão e segurança da plataforma.',
    ],
  },
  {
    title: '2. Como usamos esses dados',
    paragraphs: [
      'Os dados são usados para autenticação, personalização do perfil, publicação de reviews, avaliações e funcionamento básico da aplicação.',
      'Não usamos seus dados para venda a terceiros ou publicidade comportamental dentro do BeatWave.',
    ],
  },
  {
    title: '3. Cookies e sessão',
    paragraphs: [
      'Usamos cookies principalmente para manter sua sessão autenticada e lembrar preferências necessárias ao funcionamento da interface.',
      'Sem esses cookies, partes relevantes da aplicação deixam de funcionar corretamente.',
    ],
  },
  {
    title: '4. Armazenamento e integrações',
    paragraphs: [
      'Imagens de perfil podem ser armazenadas em infraestrutura de storage compatível com S3.',
      'Logins sociais dependem de provedores externos como Google, Spotify e Twitter, sujeitos também às políticas desses serviços.',
    ],
  },
  {
    title: '5. Seus controles',
    paragraphs: [
      'Você pode atualizar dados de perfil como nome, username e avatar dentro da própria aplicação.',
      'Se precisar remover conta ou dados além do que está disponível na interface, o caminho recomendado é abrir contato direto com a equipe do projeto.',
    ],
  },
]

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <Card className="p-8 md:p-10">
        <div className="space-y-6">
          <div>
            <div className="inline-flex items-center border-2 border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-blue)]">
              Transparência
            </div>
            <h1 className="mt-4 text-4xl font-black tracking-tight text-[var(--text-primary)] md:text-6xl">
              Política de privacidade
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)] md:text-lg">
              Esta página resume de forma objetiva como o BeatWave trata dados de conta, sessão e uso básico da plataforma.
            </p>
          </div>

          <div className="space-y-5">
            {sections.map((section) => (
              <section key={section.title} className="border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 shadow-[3px_3px_0px_0px_var(--border-strong)]">
                <h2 className="text-2xl font-black text-[var(--text-primary)]">{section.title}</h2>
                <div className="mt-3 space-y-3">
                  {section.paragraphs.map((paragraph) => (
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
