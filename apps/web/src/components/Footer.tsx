'use client'

import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="mt-16 border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-[4px_4px_0px_0px_var(--border-strong)]">
      <div className="flex flex-col gap-6 px-6 py-6 md:flex-row md:items-end md:justify-between md:px-8">
        <div className="max-w-xl space-y-2">
          <p className="text-sm font-black uppercase tracking-[0.16em] text-[var(--accent-blue)]">
            BeatWave
          </p>
          <p className="text-base font-semibold text-[var(--text-primary)]">
            Reviews, descobertas e organização musical em uma interface direta e sem ruído.
          </p>
          <p className="text-sm text-[var(--text-secondary)]">
            Plataforma em evolução contínua. Feedback e contribuições ajudam a moldar o produto.
          </p>
        </div>

        <div className="flex flex-col gap-2 text-sm font-semibold text-[var(--text-primary)] md:items-end">
          <Link href="/" className="transition-colors duration-200 hover:text-[var(--accent-blue)]">
            Início
          </Link>
          <Link href="/pupunha-code" className="transition-colors duration-200 hover:text-[var(--accent-blue)]">
            Pupunha Code
          </Link>
          <Link href="/privacidade" className="transition-colors duration-200 hover:text-[var(--accent-blue)]">
            Privacidade
          </Link>
          <Link href="/contribuir" className="transition-colors duration-200 hover:text-[var(--accent-blue)]">
            Como contribuir
          </Link>
        </div>
      </div>
    </footer>
  )
}
