'use client'
import { FcGoogle } from 'react-icons/fc'
import { FaSpotify, FaTwitter } from 'react-icons/fa'
import { ChangeEvent, useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { Input } from '@/components/ui/input'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { toast } from 'sonner'

function Login() {
  const [isLoading, setIsLoading] = useState(false)
  const [loginError, setLoginError] = useState<string | null>(null)
  const { user, isPending, loginWithEmail, loginWithGoogle, loginWithTwitter, loginWithSpotify } = useAuth()
  const [dataUserLogin, setDataUserLogin] = useState({ email: '', password: '' })

  if (!isPending && user) {
    redirect('/')
  }

  function handleChangeInput(e: ChangeEvent<HTMLInputElement>) {
    setLoginError(null)
    setDataUserLogin({ ...dataUserLogin, [e.target.name]: e.target.value })
  }

  function getLoginErrorMessage(error: unknown) {
    if (typeof error === 'object' && error !== null && 'message' in error && typeof error.message === 'string') {
      const message = error.message

      if (message === 'Invalid email or password') {
        return 'Email ou senha inválidos.'
      }

      if (message.toLowerCase().includes('verify')) {
        return 'Verifique seu email antes de entrar.'
      }

      return message
    }

    return 'Não foi possível entrar agora. Tente novamente.'
  }

  async function handleLogin() {
    if (!dataUserLogin.email || !dataUserLogin.password) {
      const message = 'Informe email e senha para entrar.'
      setLoginError(message)
      toast.warning(message)
      return
    }

    const loadingToast = toast.loading('Realizando login...')

    try {
      setIsLoading(true)
      setLoginError(null)
      await loginWithEmail({ email: dataUserLogin.email, password: dataUserLogin.password })
      toast.dismiss(loadingToast)
      toast.success('Login realizado com sucesso!')
    } catch (error) {
      console.error(error)
      const message = getLoginErrorMessage(error)
      setLoginError(message)
      toast.dismiss(loadingToast)
      toast.warning(message)
    } finally {
      setIsLoading(false)
    }
  }

  async function handleSocialLogin(provider: 'google' | 'twitter' | 'spotify') {
    try {
      setLoginError(null)
      if (provider === 'google') await loginWithGoogle()
      else if (provider === 'twitter') await loginWithTwitter()
      else await loginWithSpotify()
    } catch (error) {
      console.error(error)
      toast.error('Erro ao realizar login social.')
    }
  }

  const socialButtonClass =
    'w-full bg-[var(--bg-surface)] hover:bg-[var(--bg-elevated)] border-2 border-[var(--border-strong)] px-4 py-3 flex items-center justify-center gap-3 font-semibold text-[var(--text-primary)] shadow-[3px_3px_0px_0px_var(--border-strong)] transition-all duration-200 hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_var(--border-strong)] cursor-pointer'

  return (
    <div className="max-w-xl mx-auto px-4">
      <div className="mt-16 mb-20 bg-[var(--bg-surface)] border-2 border-[var(--border-strong)] shadow-[4px_4px_0px_0px_var(--border-strong)] p-8 md:p-10">
        <div className="text-center">
          <h1 className="font-black text-3xl md:text-5xl tracking-tight leading-tight text-[var(--text-primary)]">
            <span className="inline-block bg-[var(--accent-blue)] px-5 py-2 text-white border-2 border-[var(--border-strong)] shadow-[3px_3px_0px_0px_var(--border-strong)]">
              Entrar
            </span>
            <br />
            <span className="inline-block mt-4">na sua conta</span>
          </h1>
          <p className="mt-4 text-base md:text-lg leading-relaxed text-[var(--text-secondary)] max-w-md mx-auto">
            Acesse suas reviews, avaliações e tracklists personalizadas com uma interface mais limpa e direta.
          </p>
        </div>

        <div className="mt-10 space-y-5">
          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-bold uppercase tracking-[0.12em] text-[var(--text-primary)]">
              Email
            </label>
            <Input
              onChange={handleChangeInput}
              id="email"
              name="email"
              type="email"
              placeholder="seu@email.com"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="block text-sm font-bold uppercase tracking-[0.12em] text-[var(--text-primary)]">
              Senha
            </label>
            <Input
              onChange={handleChangeInput}
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
            />
          </div>

          {loginError ? (
            <div className="border-2 border-[var(--state-error)] bg-[var(--bg-page)] px-4 py-3 text-sm font-semibold text-[var(--state-error)] shadow-[4px_4px_0px_0px_var(--state-error)]">
              {loginError}
            </div>
          ) : null}

          <button
            onClick={handleLogin}
            disabled={isLoading}
            className="w-full bg-[var(--cta-bg)] hover:bg-[var(--cta-hover)] text-white font-bold text-base px-6 py-3 border-2 border-[var(--border-strong)] shadow-[4px_4px_0px_0px_var(--border-strong)] transition-all duration-200 hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[3px_3px_0px_0px_var(--border-strong)] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-x-0 disabled:hover:translate-y-0"
          >
            {isLoading ? 'Entrando...' : 'Entrar'}
          </button>
        </div>

        <div className="flex items-center gap-3 my-8">
          <div className="h-[2px] flex-1 bg-[var(--border-subtle)]"></div>
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent-blue)]">
            ou continue com
          </span>
          <div className="h-[2px] flex-1 bg-[var(--border-subtle)]"></div>
        </div>

        <div className="hidden md:flex flex-col gap-3">
          <button onClick={() => handleSocialLogin('spotify')} className={socialButtonClass}>
            <FaSpotify className="text-[#1DB954] size-5" />
            <span>Continuar com Spotify</span>
          </button>

          <button onClick={() => handleSocialLogin('google')} className={socialButtonClass}>
            <FcGoogle className="size-5" />
            <span>Continuar com Google</span>
          </button>

          <button onClick={() => handleSocialLogin('twitter')} className={socialButtonClass}>
            <FaTwitter className="text-[#1DA1F2] size-5" />
            <span>Continuar com Twitter</span>
          </button>
        </div>

        <div className="grid grid-cols-3 gap-3 md:hidden">
          <button onClick={() => handleSocialLogin('spotify')} className={socialButtonClass}>
            <FaSpotify className="text-[#1DB954] size-6" />
          </button>
          <button onClick={() => handleSocialLogin('google')} className={socialButtonClass}>
            <FcGoogle className="size-6" />
          </button>
          <button onClick={() => handleSocialLogin('twitter')} className={socialButtonClass}>
            <FaTwitter className="text-[#1DA1F2] size-6" />
          </button>
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-[var(--text-secondary)]">Não tem uma conta?</p>
          <Link
            href="/register"
            className="mt-3 inline-flex items-center justify-center bg-[var(--bg-elevated)] hover:bg-[var(--bg-page)] text-[var(--text-primary)] font-bold px-5 py-2 border-2 border-[var(--border-strong)] shadow-[3px_3px_0px_0px_var(--border-strong)] transition-all duration-200 hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_var(--border-strong)]"
          >
            Cadastre-se
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Login
