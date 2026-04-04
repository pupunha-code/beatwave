'use client'
import type { IAlbumInfoResponse, IAlbumReviewResponse, Track } from '@beatwave/types'
import api from '@/services/Api'
import { ENDPOINTS_ALBUM, ENDPOINTS_TRACKS } from '@/Utils/enpoints'
import { useMutation, useQuery, useQueryClient, useSuspenseQuery } from '@tanstack/react-query'
import { useParams, useSearchParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Calendar, Circle, RotateCcw, Star } from 'lucide-react'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { handleCalculateDuration } from '@/app/Utils/Utils'
import { Separator } from '@/components/ui/separator'
import { useState } from 'react'
import type { Dispatch, SetStateAction } from 'react'
import TableTrackList from './TableTrackList'
import ReviewsModal from './Review'
import { Button } from '@/components/ui/button'
import { formatDate } from 'date-fns'
import RatingStars from '@/components/RatingStars'
import { useAuth } from '@/hooks/useAuth'
import { toast } from 'sonner'

export default function Page() {
  const searchParams = useSearchParams()
  const album = searchParams.get('album')
  const artist = searchParams.get('artist')
  const queryClient = useQueryClient()
  const { id } = useParams()
  const [tracksOverride, setTracksOverride] = useState<Track[] | null>(null)
  const { user } = useAuth()

  const { data } = useSuspenseQuery({
    queryKey: ['albumInfo', id],
    queryFn: async () => {
      const response = await api.get(`${ENDPOINTS_ALBUM.getInfoAlbum}/${id}`, {
        params: {
          album,
          artist
        }
      })

      return response.data as IAlbumInfoResponse
    },
  })

  const { data: albumReview } = useSuspenseQuery({
    queryKey: ['albumReviews', data.album.id],
    queryFn: async () => {
      const response = await api.get(`${ENDPOINTS_ALBUM.reviewsList}/${data.album.id}`)
      return response.data as IAlbumReviewResponse[]
    },
  })

  useQuery({
    queryKey: ['albumRating', data.album.id],
    queryFn: async () => {
      const response = await api.get(`${ENDPOINTS_ALBUM.rating}/${data.album.id}`)
      setRating(response.data.rating)
      return response.data
    },
    enabled: Boolean(data.album.id)
  })

  const ratingMutate = useMutation({
    mutationFn: async (value: number) => {
      return await api.post(`${ENDPOINTS_ALBUM.rating}`, {
        rating: value,
        id_album: data.album.id,
      })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['albumReviews', data.album.id]
      })
    }
  })

  const resetOrderMutate = useMutation({
    mutationFn: async () => {
      return await api.delete(`${ENDPOINTS_TRACKS.getOrder}/${data.album.id}`)
    },
    onSuccess: () => {
      setTracksOverride(data.tracks)
      queryClient.invalidateQueries({
        queryKey: ['albumTracklistOrder', data.album.id]
      })
    }
  })

  const tracksOrder = useQuery({
    queryKey: ['albumTracklistOrder', data.album.id],
    queryFn: async () => {
      const response = await api.get(`${ENDPOINTS_TRACKS.getOrder}/${data.album.id}`)
      return response.data as Track[]
    },
    enabled: Boolean(user)
  })

  const tracks =
    tracksOverride ??
    (tracksOrder.isSuccess && tracksOrder.data && tracksOrder.data.length > 0
      ? tracksOrder.data
      : data.tracks)

  const handleSetTracks: Dispatch<SetStateAction<Track[]>> = (nextValue) => {
    if (typeof nextValue === 'function') {
      setTracksOverride((currentTracks) => nextValue(currentTracks ?? tracks))
      return
    }

    setTracksOverride(nextValue)
  }

  const [rating, setRating] = useState(0)
  const [ratingHover, setRatingHover] = useState(0)

  function handleRatingChange(e: React.MouseEvent, starValue: number) {
    if (!user) {
      toast.warning('Você precisa estar logado para avaliar um álbum.')
      return
    }
    const { left, width } = (e.currentTarget as HTMLElement).getBoundingClientRect()
    const x = e.clientX - left
    const isHalf = x < width / 2
    const newRating = isHalf ? starValue - 0.5 : starValue

    ratingMutate.mutate(newRating)
    setRating(newRating)
  }

  function handleMouseMove(e: React.MouseEvent, starValue: number) {
    const { left, width } = (e.currentTarget as HTMLElement).getBoundingClientRect()
    const x = e.clientX - left
    const isHalf = x < width / 2
    const newHoverRating = isHalf ? starValue - 0.5 : starValue
    setRatingHover(newHoverRating)
  }

  function handleMouseLeave() {
    setRatingHover(0)
  }

  return (
    <div className="max-w-[84rem] mx-auto mt-14">
      <div className="grid gap-8 xl:grid-cols-[280px_minmax(0,1.2fr)_minmax(290px,0.9fr)] 2xl:grid-cols-[300px_minmax(0,1.25fr)_340px] xl:items-start">
        <div className="space-y-6 xl:sticky xl:top-8 self-start">
          <div className="bg-[var(--bg-surface)] border-2 border-[var(--border-strong)] shadow-[4px_4px_0px_0px_var(--border-strong)] p-3">
            <Image
              className="w-full border-2 border-[var(--border-subtle)] object-cover"
              src={data.album.cover}
              alt={data.album.name}
              height={500}
              width={400}
            />
          </div>

          <Card className="py-5">
            <CardContent className="px-5">
              <div className="flex justify-center" onMouseLeave={handleMouseLeave}>
                {[1, 2, 3, 4, 5].map((star, index) => {
                  const isFull = (ratingHover || rating) >= star
                  const isHalf = (ratingHover || rating) >= star - 0.5 && (ratingHover || rating) < star

                  return (
                    <span
                      key={index}
                      onMouseMove={(e) => handleMouseMove(e, star)}
                      onClick={(e) => handleRatingChange(e, star)}
                      className="relative cursor-pointer transition-transform duration-200 hover:scale-105"
                    >
                      <Star className="size-10 text-[var(--border-subtle)]" />
                      {isFull && (
                        <Star className="absolute top-0 left-0 size-10 fill-[var(--rating-star)] text-[var(--rating-star)]" />
                      )}
                      {isHalf && (
                        <Star
                          className="absolute top-0 left-0 size-10 fill-[var(--rating-star)] text-[var(--rating-star)]"
                          style={{ clipPath: 'inset(0 50% 0 0)' }}
                        />
                      )}
                    </span>
                  )
                })}
              </div>
              <p className="mt-4 text-center text-sm font-bold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                Sua nota
              </p>
              <Separator className="mt-4 h-[2px] bg-[var(--border-subtle)]" />
            </CardContent>
            <CardFooter className="flex-col px-5 pt-0">
              <ReviewsModal id_album={data.album.id} />
            </CardFooter>
          </Card>
        </div>

        <div className="space-y-8 min-w-0">
          <Card className="p-8">
            <div className="space-y-6">
              <div>
                <div className="inline-flex items-center bg-[var(--bg-elevated)] px-3 py-1 border-2 border-[var(--border-subtle)] text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-blue)]">
                  Álbum
                </div>
                <h1 className="mt-4 text-4xl md:text-6xl font-black tracking-tight text-[var(--text-primary)]">
                  {data.album.name}
                </h1>
                <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-[var(--text-secondary)]">
                  <span className="font-semibold text-[var(--text-primary)]">{data.album.Artist.name}</span>
                  {data.album.release_date && !Number.isNaN(new Date(data.album.release_date).getTime()) && (
                    <span className="flex items-center gap-2"><Circle className="size-2 fill-current" /> {new Date(data.album.release_date).getFullYear()}</span>
                  )}
                  <span className="flex items-center gap-2"><Circle className="size-2 fill-current" /> {data.album.tracks_count} músicas</span>
                  <span>{handleCalculateDuration(data.tracks.reduce((total, track) => total + track.duration, 0), false)}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {data.album.tags.map((item, index) => (
                  <span
                    key={index}
                    className="bg-[var(--bg-elevated)] border-2 border-[var(--border-subtle)] px-3 py-1 text-sm font-semibold text-[var(--text-secondary)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-black text-[var(--text-primary)]">Tracklist</h2>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">Arraste para reorganizar as faixas do jeito que fizer mais sentido para você.</p>
              </div>
              <Button
                variant="outline"
                onClick={() => {
                  if (!user) {
                    toast.warning('Você precisa estar logado para resetar a ordem das faixas.')
                    return
                  }
                  resetOrderMutate.mutate()
                }}
              >
                <RotateCcw />
                Ordem original
              </Button>
            </div>

            <div className="mt-6 overflow-y-auto xl:max-h-[calc(100vh-14rem)]">
              <TableTrackList id_album={data.album.id} tracks={tracks} setTracks={handleSetTracks} />
            </div>
          </Card>
        </div>

        <div className="xl:min-w-0 xl:sticky xl:top-8 self-start">
          <Card className="p-6 xl:max-h-[calc(100vh-4rem)]">
            <div className="mb-6 xl:mb-5">
              <h2 className="text-2xl font-black text-[var(--text-primary)]">Reviews</h2>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">Veja como outras pessoas ouviram, sentiram e avaliaram este álbum.</p>
            </div>

            <div className="space-y-4 xl:max-h-[calc(100vh-13rem)] xl:overflow-y-auto xl:pr-1">
              {albumReview && albumReview.length > 0 ? albumReview.map((review) => (
                <div key={review.id} className="border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 shadow-[3px_3px_0px_0px_var(--border-strong)]">
                  <p className="leading-relaxed text-[var(--text-primary)]">{review.review ?? 'Sem texto de review.'}</p>
                  <div className="mt-4 space-y-2">
                    <RatingStars rating={review?.Ratings[0]?.rating} />
                    {review.User.username ? (
                      <Link href={`/profile/${review.User.username}`} className="inline-flex items-center gap-3 transition-colors duration-200 hover:text-[var(--accent-blue)]">
                        <Avatar className="h-10 w-10 border-2 border-[var(--border-strong)] bg-[var(--bg-surface)]">
                          <AvatarImage src={review.User.image ?? ''} className="object-cover" />
                          <AvatarFallback className="bg-[var(--bg-elevated)] text-[var(--text-primary)] font-bold">
                            {review.User.name.slice(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <span className="flex flex-col">
                          <span className="font-bold text-[var(--text-primary)]">{review.User.name}</span>
                          <span className="text-sm font-medium text-[var(--text-secondary)]">(@{review.User.username})</span>
                        </span>
                      </Link>
                    ) : (
                      <div className="inline-flex items-center gap-3">
                        <Avatar className="h-10 w-10 border-2 border-[var(--border-strong)] bg-[var(--bg-surface)]">
                          <AvatarImage src={review.User.image ?? ''} className="object-cover" />
                          <AvatarFallback className="bg-[var(--bg-elevated)] text-[var(--text-primary)] font-bold">
                            {review.User.name.slice(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-bold text-[var(--text-primary)]">{review.User.name}</span>
                      </div>
                    )}
                    <p className="flex gap-2 items-center text-sm text-[var(--text-secondary)]">
                      <Calendar className="size-4 text-[var(--accent-blue)]" />
                      {formatDate(review.listen_at, 'dd/MM/yyyy')}
                    </p>
                  </div>
                </div>
              )) : (
                <div className="bg-[var(--bg-elevated)] border-2 border-[var(--border-subtle)] p-5 text-center">
                  <p className="font-semibold text-[var(--text-secondary)]">Nenhuma review foi encontrada para esse álbum.</p>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
