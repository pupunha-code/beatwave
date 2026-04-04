'use client'
import { useCallback, useState } from 'react'
import { Input } from '@/components/ui/input'
import { useForm } from 'react-hook-form'
import z from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { useDropzone } from 'react-dropzone'
import { ImagePlus } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import api from '@/services/Api'
import { ENDPOINTS_PROFILE } from '@/Utils/enpoints'
import { useAuth } from '@/hooks/useAuth'
import { toast } from 'sonner'
import Link from 'next/link'
import { redirect } from 'next/navigation'

function Register() {
  const { user, isPending, createUserWithEmail } = useAuth()
  const [preview, setPreview] = useState<string | ArrayBuffer | null>('')

  if (!isPending && user) {
    redirect('/')
  }

  const formSchema = z.object({
    username: z.string({
      message: 'O nome de usuário é obrigatório'
    }).min(3, 'O nome de usuário deve ter pelo menos 3 caracteres'),
    fullName: z.string({
      message: 'O nome completo é obrigatório'
    }).min(3, 'O nome completo deve ter pelo menos 3 caracteres'),
    email: z.string({
      message: 'O email é obrigatório'
    }).email('Email inválido'),
    password: z.string({
      message: 'A senha é obrigatória'
    }).min(6, 'A senha deve ter pelo menos 6 caracteres'),
    repeatPassword: z.string({
      message: 'A confirmação de senha é obrigatória'
    }).min(6, 'A senha deve ter pelo menos 6 caracteres'),
    image: z.instanceof(File, {
      message: 'A imagem é obrigatória'
    }).refine((file) => file.size !== 0, 'Faça upload de uma imagem')
  }).refine((data) => data.password === data.repeatPassword, {
    message: 'As senhas não coincidem',
    path: ['repeatPassword'],
  })

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: '',
      fullName: '',
      email: '',
      password: '',
      repeatPassword: '',
      image: new File([], '')
    }
  })

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const reader = new FileReader()
      try {
        reader.onload = () => setPreview(reader.result)
        reader.readAsDataURL(acceptedFiles[0])
        form.setValue('image', acceptedFiles[0])
        form.clearErrors('image')
      } catch (error) {
        console.error(error)
        setPreview(null)
        form.resetField('image')
      }
    },
    [form],
  )

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    maxFiles: 1,
    maxSize: 1000000,
    accept: { 'image/png': [], 'image/jpg': [], 'image/jpeg': [] },
  })

  async function onSubmit(data: z.infer<typeof formSchema>) {
    try {
      toast.loading('Criando sua conta...')
      const formData = new FormData()
      formData.append('file', data.image)
      const avatarData = await api.post(ENDPOINTS_PROFILE.avatar, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })

      await createUserWithEmail({
        email: data.email,
        password: data.password,
        photo_url: avatarData.data.url,
        name: data.fullName,
        username: data.username,
      })

      toast.dismiss()
      toast.success('Conta criada com sucesso!')
    } catch (error) {
      toast.dismiss()
      console.error(error)
      toast.error('Erro ao criar a conta')
    }
  }

  const hasImageError = !!form.formState.errors.image

  return (
    <div className="max-w-3xl mx-auto px-4">
      <div className="mt-16 mb-20 bg-[var(--bg-surface)] border-2 border-[var(--border-strong)] shadow-[4px_4px_0px_0px_var(--border-strong)] p-8 md:p-10">
        <div className="text-center">
          <h1 className="font-black text-3xl md:text-5xl tracking-tight leading-tight text-[var(--text-primary)]">
            <span className="inline-block bg-[var(--accent-blue)] px-5 py-2 text-white border-2 border-[var(--border-strong)] shadow-[3px_3px_0px_0px_var(--border-strong)]">
              Criar conta
            </span>
            <br />
            <span className="inline-block mt-4">no BeatWave</span>
          </h1>
          <p className="mt-4 text-base md:text-lg leading-relaxed text-[var(--text-secondary)] max-w-2xl mx-auto">
            Configure seu perfil, envie sua foto e comece a descobrir, avaliar e reorganizar seus álbuns favoritos.
          </p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} method="post" className="mt-10 space-y-8">
            <FormField
              control={form.control}
              name="image"
              render={() => (
                <FormItem>
                  <FormLabel className="justify-center text-sm font-bold uppercase tracking-[0.12em] text-[var(--text-primary)]">
                    Foto de perfil
                  </FormLabel>
                  <FormControl>
                    <div
                      {...getRootProps()}
                      className={`mx-auto flex min-h-[210px] w-full max-w-md cursor-pointer flex-col items-center justify-center gap-4 border-2 border-dashed bg-[var(--bg-elevated)] px-6 py-8 text-center transition-all duration-200 ${
                        hasImageError
                          ? 'border-[var(--state-error)] shadow-[4px_4px_0px_0px_var(--state-error)]'
                          : 'border-[var(--border-strong)] shadow-[4px_4px_0px_0px_var(--border-strong)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[3px_3px_0px_0px_var(--border-strong)]'
                      }`}
                    >
                      {preview ? (
                        <Avatar className="size-24 border-2 border-[var(--border-strong)] shadow-[3px_3px_0px_0px_var(--border-strong)] bg-[var(--bg-surface)]">
                          <AvatarImage src={preview as string} alt="Preview do avatar" />
                          <AvatarFallback className="font-bold bg-[var(--bg-surface)] text-[var(--text-primary)]">IMG</AvatarFallback>
                        </Avatar>
                      ) : (
                        <div className="flex h-16 w-16 items-center justify-center border-2 border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                          <ImagePlus className={`size-8 ${hasImageError ? 'text-[var(--state-error)]' : 'text-[var(--accent-blue)]'}`} />
                        </div>
                      )}

                      <div>
                        <p className="font-semibold text-[var(--text-primary)]">
                          {preview ? 'Clique para trocar sua imagem' : 'Clique ou arraste uma foto'}
                        </p>
                        <p className="mt-1 text-sm text-[var(--text-secondary)]">
                          PNG, JPG ou JPEG com até 1 MB
                        </p>
                      </div>
                      <Input {...getInputProps()} type="file" className="hidden" />
                    </div>
                  </FormControl>
                  <div className="flex justify-center">
                    <FormMessage className="font-semibold" />
                  </div>
                </FormItem>
              )}
            />

            <div className="grid gap-5 md:grid-cols-2">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-bold uppercase tracking-[0.12em] text-[var(--text-primary)]">
                      Nome completo
                    </FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Seu nome completo" />
                    </FormControl>
                    <FormMessage className="font-semibold text-xs" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="username"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-bold uppercase tracking-[0.12em] text-[var(--text-primary)]">
                      Nome de usuário
                    </FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="@seu_usuario" />
                    </FormControl>
                    <FormMessage className="font-semibold text-xs" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="md:col-span-2">
                    <FormLabel className="text-sm font-bold uppercase tracking-[0.12em] text-[var(--text-primary)]">
                      Email
                    </FormLabel>
                    <FormControl>
                      <Input {...field} type="email" placeholder="seu@email.com" />
                    </FormControl>
                    <FormMessage className="font-semibold text-xs" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-bold uppercase tracking-[0.12em] text-[var(--text-primary)]">
                      Senha
                    </FormLabel>
                    <FormControl>
                      <Input {...field} type="password" placeholder="••••••••" />
                    </FormControl>
                    <FormMessage className="font-semibold text-xs" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="repeatPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-bold uppercase tracking-[0.12em] text-[var(--text-primary)]">
                      Repetir senha
                    </FormLabel>
                    <FormControl>
                      <Input {...field} type="password" placeholder="••••••••" />
                    </FormControl>
                    <FormMessage className="font-semibold text-xs" />
                  </FormItem>
                )}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[var(--cta-bg)] hover:bg-[var(--cta-hover)] text-white font-bold text-base px-6 py-3 border-2 border-[var(--border-strong)] shadow-[4px_4px_0px_0px_var(--border-strong)] transition-all duration-200 hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[3px_3px_0px_0px_var(--border-strong)]"
            >
              Criar conta
            </button>

            <div className="text-center">
              <p className="text-sm text-[var(--text-secondary)]">Já tem uma conta?</p>
              <Link
                href="/login"
                className="mt-3 inline-flex items-center justify-center bg-[var(--bg-elevated)] hover:bg-[var(--bg-page)] text-[var(--text-primary)] font-bold px-5 py-2 border-2 border-[var(--border-strong)] shadow-[3px_3px_0px_0px_var(--border-strong)] transition-all duration-200 hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_var(--border-strong)]"
              >
                Entrar
              </Link>
            </div>
          </form>
        </Form>
      </div>
    </div>
  )
}

export default Register
