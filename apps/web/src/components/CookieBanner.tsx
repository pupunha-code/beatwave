'use client'

import Link from 'next/link'
import { useSyncExternalStore } from 'react'

const COOKIE_CONSENT_KEY = 'beatwave-cookie-consent'

function subscribe(onStoreChange: () => void) {
  const handleStorageChange = (event: Event) => {
    if (event instanceof StorageEvent && event.key !== COOKIE_CONSENT_KEY) {
      return
    }

    onStoreChange()
  }

  window.addEventListener('storage', handleStorageChange)
  window.addEventListener('beatwave-cookie-consent-change', handleStorageChange)

  return () => {
    window.removeEventListener('storage', handleStorageChange)
    window.removeEventListener('beatwave-cookie-consent-change', handleStorageChange)
  }
}

function getSnapshot() {
  return window.localStorage.getItem(COOKIE_CONSENT_KEY) ?? 'pending'
}

function getServerSnapshot() {
  return 'accepted'
}

export default function CookieBanner() {
  const consent = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  const isVisible = consent !== 'accepted'

  function handleAccept() {
    window.localStorage.setItem(COOKIE_CONSENT_KEY, 'accepted')
    window.dispatchEvent(new Event('beatwave-cookie-consent-change'))
  }

  if (!isVisible) {
    return null
  }

  return (
    <div className="fixed inset-x-4 bottom-4 z-50 md:inset-x-auto md:right-6 md:max-w-md">
      <div className="border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 shadow-[4px_4px_0px_0px_var(--border-strong)]">
        <p className="text-sm font-black uppercase tracking-[0.16em] text-[var(--accent-blue)]">
          Cookies
        </p>
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
          O BeatWave usa cookies para manter sessão, lembrar preferências e melhorar a experiência. Ao continuar, você concorda com esse uso.
        </p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/privacidade" className="text-sm font-semibold text-[var(--text-primary)] underline underline-offset-4 transition-colors duration-200 hover:text-[var(--accent-blue)]">
            Ler política de privacidade
          </Link>
          <button
            type="button"
            onClick={handleAccept}
            className="border-2 border-[var(--border-strong)] bg-[var(--cta-bg)] px-4 py-2 text-sm font-bold text-white shadow-[3px_3px_0px_0px_var(--border-strong)] transition-all duration-200 hover:bg-[var(--cta-hover)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_var(--border-strong)]"
          >
            Entendi
          </button>
        </div>
      </div>
    </div>
  )
}
