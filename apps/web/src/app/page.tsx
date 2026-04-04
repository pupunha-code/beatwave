'use client'
import Features from "@/components/Features";
import { useAuth } from "@/hooks/useAuth";
import Link from 'next/link'

export default function Home() {
  const { user } = useAuth()

  return (
    <div className="max-w-4xl mx-auto">
      <div className="relative mt-16 mb-20">
        <div className="relative bg-[var(--bg-surface)] border-2 border-[var(--border-strong)] shadow-[4px_4px_0px_0px_var(--border-strong)] p-8 md:p-12">
          <div className="text-center">
            <h1 className="font-black text-3xl sm:text-5xl md:text-7xl tracking-tight leading-tight">
              <span className="inline-block bg-[var(--accent-blue)] text-white! px-4 py-1.5 border-2 border-[var(--border-strong)] shadow-[3px_3px_0px_0px_var(--border-strong)]">
                Bem-vindo
              </span>
              <br />
              <span className="inline-block mt-4 text-[var(--text-primary)]">
                ao BeatWave
              </span>
            </h1>

            <div className="mt-8">
              <p className="text-lg md:text-xl font-semibold text-[var(--accent-blue)] tracking-widest uppercase">
                Descubra &nbsp;·&nbsp; Explore &nbsp;·&nbsp; Compartilhe
              </p>
            </div>

            <p className="text-base md:text-lg mt-4 max-w-2xl mx-auto leading-relaxed text-[var(--text-secondary)]">
              As melhores reviews de álbuns em um só lugar
            </p>

            {!user && (
              <div className="flex flex-col items-center mt-10">
                <Link
                  href="/login"
                  className="bg-[var(--cta-bg)] hover:bg-[var(--cta-hover)] text-white! font-bold text-lg px-10 py-4 border-2 border-[var(--border-strong)] shadow-[4px_4px_0px_0px_var(--border-strong)] transition-all duration-200 hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[3px_3px_0px_0px_var(--border-strong)]"
                >
                  Vamos começar
                </Link>
              </div>
            )}
          </div>
        </div>
        </div>

        <div className="bg-[var(--bg-surface)] border-2 border-[var(--border-strong)] shadow-[4px_4px_0px_0px_var(--border-strong)] p-6">
          <Features />
        </div>
      </div>
  );
}
