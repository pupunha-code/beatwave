'use client'

import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { AtSign, ArrowLeft, User2 } from 'lucide-react'
import type { IUserProfileResponse } from '@beatwave/types'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import ConnectionsCard from '@/components/profile/ConnectionsCard'
import { useAuth } from '@/hooks/useAuth'
import api from '@/services/Api'
import { ENDPOINTS_PROFILE } from '@/Utils/enpoints'

export default function PublicProfilePage() {
  const params = useParams<{ username: string }>()
  const username = params.username
  const { user } = useAuth()
  const router = useRouter()
  const queryClient = useQueryClient()

  const profileQuery = useQuery({
    queryKey: ['public-profile', username],
    enabled: Boolean(username),
    queryFn: async () => {
      const response = await api.get(`${ENDPOINTS_PROFILE.profile}/${username}`)
      return response.data as IUserProfileResponse
    },
  })

  const profile = profileQuery.data

  const followMutation = useMutation({
    mutationFn: async () => {
      if (!profile) return
      return profile.isFollowing
        ? api.delete(`${ENDPOINTS_PROFILE.profile}/${profile.username}/follow`)
        : api.post(`${ENDPOINTS_PROFILE.profile}/${profile.username}/follow`)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['public-profile', username] })
      queryClient.invalidateQueries({ queryKey: ['profile-me'] })
      toast.success(profile?.isFollowing ? 'Você deixou de seguir este perfil.' : 'Agora você está seguindo este perfil!')
    },
    onError: (error: unknown) => {
      console.error(error)
      toast.error('Não foi possível atualizar essa relação agora')
    },
  })

  if (profileQuery.isLoading) {
    return (
      <div className="max-w-4xl mx-auto mt-16">
        <Card className="p-8">
          <p className="text-[var(--text-secondary)] font-semibold">Carregando perfil...</p>
        </Card>
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="max-w-4xl mx-auto mt-16">
        <Card className="p-8">
          <p className="text-[var(--text-secondary)] font-semibold">Perfil não encontrado.</p>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto mt-16 space-y-8">
      <button
        type="button"
        onClick={() => {
          if (window.history.length > 1) {
            router.back()
            return
          }

          router.push(profile.isOwnProfile ? '/profile' : '/')
        }}
        className="inline-flex items-center gap-2 bg-[var(--bg-surface)] border-2 border-[var(--border-strong)] px-4 py-2 font-semibold text-[var(--text-primary)] shadow-[3px_3px_0px_0px_var(--border-strong)] transition-all duration-200 hover:bg-[var(--bg-elevated)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_var(--border-strong)]"
      >
        <ArrowLeft className="size-4" />
        <span>Voltar</span>
      </button>

      <Card className="p-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
          <div className="flex justify-center lg:justify-start">
            <Avatar className="h-32 w-32 border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-[4px_4px_0px_0px_var(--border-strong)]">
              <AvatarImage src={profile.image ?? ''} className="object-cover" />
              <AvatarFallback className="bg-[var(--bg-elevated)] text-[var(--text-primary)] font-bold">
                {profile.name.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
          </div>

          <div className="flex-1 space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center bg-[var(--bg-elevated)] px-3 py-1 border-2 border-[var(--border-subtle)] text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-blue)]">
                Perfil público
              </div>
              <h1 className="text-3xl md:text-5xl font-black tracking-tight text-[var(--text-primary)]">
                {profile.name}
              </h1>
              <div className="flex flex-wrap gap-3 text-sm text-[var(--text-secondary)]">
                <span className="inline-flex items-center gap-2 bg-[var(--bg-elevated)] px-3 py-2 border-2 border-[var(--border-subtle)]">
                  <AtSign className="size-4 text-[var(--accent-blue)]" />
                  {profile.username ?? 'sem-username'}
                </span>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="bg-[var(--bg-elevated)] border-2 border-[var(--border-subtle)] p-4">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--text-secondary)]">Seguindo</p>
                <div className="mt-2 flex items-center gap-2 text-[var(--text-primary)]">
                  <User2 className="size-4 text-[var(--accent-blue)]" />
                  <span className="text-2xl font-black">{profile.followingCount}</span>
                </div>
              </div>
              <div className="bg-[var(--bg-elevated)] border-2 border-[var(--border-subtle)] p-4">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--text-secondary)]">Seguidores</p>
                <div className="mt-2 flex items-center gap-2 text-[var(--text-primary)]">
                  <User2 className="size-4 text-[var(--accent-blue)]" />
                  <span className="text-2xl font-black">{profile.followersCount}</span>
                </div>
              </div>
            </div>

            {!profile.isOwnProfile && (
              <div className="flex justify-start">
                <Button
                  disabled={followMutation.isPending}
                  onClick={() => {
                    if (!user) {
                      toast.warning('Você precisa estar logado para seguir alguém.')
                      return
                    }
                    followMutation.mutate()
                  }}
                  variant={profile.isFollowing ? 'outline' : 'default'}
                  className="px-6"
                >
                  {followMutation.isPending ? 'Atualizando...' : profile.isFollowing ? 'Seguindo' : 'Seguir'}
                </Button>
              </div>
            )}

            {profile.isOwnProfile && (
              <div className="flex justify-start">
                <Link href="/profile">
                  <Button className="px-6">Editar perfil</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <ConnectionsCard
          title="Seguindo"
          users={profile.following}
          emptyText="Este perfil ainda não segue ninguém."
        />
        <ConnectionsCard
          title="Seguidores"
          users={profile.followers}
          emptyText="Este perfil ainda não tem seguidores."
        />
      </div>
    </div>
  )
}
