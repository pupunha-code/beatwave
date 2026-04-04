'use client'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { DialogDescription, DialogHeader } from '@/components/ui/dialog'
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Textarea } from '@/components/ui/textarea'
import { Pen, Calendar as CalendarIcon } from 'lucide-react'
import { useSearchParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { cn } from '@/lib/utils'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import api from '@/services/Api'
import { ENDPOINTS_ALBUM } from '@/Utils/enpoints'
import { useState } from 'react'
import RatingStarsControlled from '@/components/RatingStarsControlled'
import { useAuth } from '@/hooks/useAuth'
import { toast } from 'sonner'

export default function ReviewsModal({ id_album }: { id_album?: string }) {
  const [open, setOpen] = useState<boolean>(false)
  const { user } = useAuth()

  function formatListenDate(date: Date) {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  }

  function onOpenChange(nextOpen: boolean) {
    if (nextOpen && !user) {
      toast.warning('Você precisa estar logado para adicionar uma review')
      return
    }
    setOpen(nextOpen)
  }

  const [openCalendar, setOpenCalendar] = useState<boolean>(false)
  const [rating, setRating] = useState(0)
  const [ratingHover, setRatingHover] = useState(0)
  const searchParams = useSearchParams()
  const formSchema = z.object({
    review: z.string({
      required_error: 'Sua review não pode ser vazia'
    }).min(5, {
      message: 'Sua review deve ter no mínimo 5 caracteres'
    }),
    listen_at: z.date({
      required_error: 'Escolha uma data'
    }),
  })
  const album = searchParams.get('album')

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema)
  })

  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: async (values: z.infer<typeof formSchema>) => {
      toast.loading('Salvando sua review...')
      await api.post(ENDPOINTS_ALBUM.reviewsCreate, {
        ...values,
        listen_at: formatListenDate(values.listen_at),
        rating,
        id_album
      })
    },
    onSuccess: () => {
      form.reset()
      setOpen(false)
      setRating(0)
      setRatingHover(0)
      queryClient.invalidateQueries({
        queryKey: ['albumReviews', id_album]
      })
      queryClient.invalidateQueries({
        queryKey: ['albumRating', id_album]
      })
      toast.dismiss()
      toast.success('Review adicionada com sucesso!')
    }
  })

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger
        type="button"
        className="inline-flex min-w-[13.5rem] items-center justify-center gap-2 border-2 border-[var(--border-strong)] bg-[var(--cta-bg)] px-4 py-3 font-bold text-white shadow-[4px_4px_0px_0px_var(--border-strong)] transition-all duration-200 hover:bg-[var(--cta-hover)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[3px_3px_0px_0px_var(--border-strong)]"
      >
        <Pen className="size-4" />
        <span>Adicionar avaliação</span>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <Form {...form}>
          <form onSubmit={form.handleSubmit((values) => mutation.mutate(values))} className="space-y-6">
            <DialogHeader>
              <DialogTitle className="text-left text-2xl font-black text-[var(--text-primary)]">
                O que achou do álbum?
              </DialogTitle>
              <DialogDescription className="text-left text-[var(--text-secondary)] leading-relaxed">
                Registre sua nota e escreva uma review sobre {album}.
              </DialogDescription>
            </DialogHeader>

            <FormField
              control={form.control}
              name="listen_at"
              defaultValue={new Date()}
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormLabel className="text-sm font-bold uppercase tracking-[0.12em] text-[var(--text-primary)]">
                    Escutou quando
                  </FormLabel>
                  <Popover open={openCalendar} onOpenChange={setOpenCalendar}>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant="outline"
                          className={cn(
                            'w-full justify-between pl-3 text-left font-semibold',
                            !field.value && 'text-muted-foreground'
                          )}
                        >
                          {field.value ? new Date(field.value).toLocaleDateString('pt-BR') : new Date().toLocaleDateString('pt-BR')}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-70" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={(e) => {
                          field.onChange(e)
                          setOpenCalendar(false)
                        }}
                        captionLayout="dropdown"
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage className="font-semibold" />
                </FormItem>
              )}
            />

            <div className="space-y-2">
              <p className="text-sm font-bold uppercase tracking-[0.12em] text-[var(--text-primary)]">
                Sua nota
              </p>
              <div className="bg-[var(--bg-elevated)] border-2 border-[var(--border-subtle)] p-4">
                <RatingStarsControlled
                  ratingHover={ratingHover}
                  rating={rating}
                  setRating={setRating}
                  setRatingHover={setRatingHover}
                />
              </div>
            </div>

            <FormField
              control={form.control}
              name="review"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-bold uppercase tracking-[0.12em] text-[var(--text-primary)]">
                    Review
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      {...field}
                      className="min-h-[14rem]"
                      placeholder={`Compartilhe suas reflexões, sentimentos e opiniões sobre ${album}`}
                    />
                  </FormControl>
                  <FormMessage className="font-semibold" />
                </FormItem>
              )}
            />

            <Button disabled={mutation.isPending} type="submit" className="w-full">
              Salvar avaliação
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
