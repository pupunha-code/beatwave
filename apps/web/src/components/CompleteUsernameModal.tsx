'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import z from 'zod'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { toast } from 'sonner'

const formSchema = z.object({
  username: z
    .string({ message: 'O username é obrigatório' })
    .min(3, 'O username deve ter pelo menos 3 caracteres')
    .max(30, 'O username deve ter no máximo 30 caracteres'),
})

function normalizeUsername(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9_]+/g, '_')
    .replace(/^_+|_+$/g, '')
}

function isValidNormalizedUsername(value: string) {
  return /^[a-z0-9_]{3,30}$/.test(value)
}

export { isValidNormalizedUsername, normalizeUsername }

export default function CompleteUsernameModal() {
  const { user, isPending, completeUsername, isUsernameAvailable } = useAuth()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const wasOpenRef = useRef(false)

  const shouldOpen = !isPending && !!user && !user.username

  const suggestedUsername = useMemo(() => {
    if (!user) return ''

    const base = normalizeUsername(user.name) || normalizeUsername(user.email.split('@')[0])
    return base.slice(0, 30)
  }, [user])

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: '',
    },
  })

  useEffect(() => {
    if (shouldOpen && !wasOpenRef.current) {
      form.reset({
        username: suggestedUsername,
      })
    }

    wasOpenRef.current = shouldOpen
  }, [form, shouldOpen, suggestedUsername])

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const username = normalizeUsername(values.username)

    if (!isValidNormalizedUsername(username)) {
      form.setError('username', { message: 'Escolha um username válido' })
      return
    }

    try {
      setIsSubmitting(true)

      const available = await isUsernameAvailable(username)

      if (!available) {
        form.setError('username', { message: 'Esse username já está em uso' })
        return
      }

      await completeUsername(username)
      toast.success('Username salvo com sucesso!')
    } catch (error) {
      console.error(error)
      toast.error('Não foi possível salvar seu username')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={shouldOpen} onOpenChange={() => undefined}>
      <DialogContent
        className="[&>button]:hidden sm:max-w-xl"
        onEscapeKeyDown={(event) => event.preventDefault()}
        onInteractOutside={(event) => event.preventDefault()}
        onPointerDownOutside={(event) => event.preventDefault()}
      >
        <DialogHeader>
          <DialogTitle className="text-2xl font-black text-[var(--text-primary)]">
            Escolha seu username
          </DialogTitle>
          <DialogDescription className="text-[var(--text-secondary)] leading-relaxed">
            Para concluir seu primeiro login social, defina um username exclusivo. Ele vai identificar seu perfil dentro do BeatWave.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-bold uppercase tracking-[0.12em] text-[var(--text-primary)]">
                    Username
                  </FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      autoFocus
                      autoCapitalize="none"
                      autoCorrect="off"
                      spellCheck={false}
                      placeholder="seu_username"
                      onChange={(event) => {
                        field.onChange(normalizeUsername(event.target.value))
                      }}
                    />
                  </FormControl>
                  <p className="text-sm text-[var(--text-secondary)]">
                    Seu perfil ficará disponível com esse identificador.
                  </p>
                  <FormMessage className="font-semibold" />
                </FormItem>
              )}
            />

            <Button disabled={isSubmitting} type="submit" className="w-full">
              {isSubmitting ? 'Salvando...' : 'Continuar'}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
