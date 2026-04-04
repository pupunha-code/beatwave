'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { AtSign, ImagePlus, Mail, Save, User2 } from 'lucide-react'
import type { IUserProfileResponse } from '@beatwave/types'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import ConnectionsCard from '@/components/profile/ConnectionsCard'
import { useAuth } from '@/hooks/useAuth'
import api from '@/services/Api'
import { ENDPOINTS_PROFILE } from '@/Utils/enpoints'
import { isValidNormalizedUsername, normalizeUsername } from '@/components/CompleteUsernameModal'

function extractStorageKey(url: string | null | undefined) {
  if (!url) return null

  try {
    const parsedUrl = new URL(url)
    if (!parsedUrl.hostname.includes('beatwave')) {
      return null
    }
    const key = parsedUrl.pathname.replace(/^\//, '')
    return key || null
  } catch {
    return null
  }
}

export default function Page() {
  const { user, updateProfile } = useAuth()
  const queryClient = useQueryClient()
  const [name, setName] = useState('')
  const [username, setUsername] = useState('')
  const [preview, setPreview] = useState<string | null>(null)
  const [selectedImage, setSelectedImage] = useState<File | null>(null)
  const initializedProfileIdRef = useRef<string | null>(null)

  const profileQuery = useQuery({
    queryKey: ['profile-me'],
    enabled: Boolean(user),
    queryFn: async () => {
      const response = await api.get(ENDPOINTS_PROFILE.me)
      return response.data as IUserProfileResponse
    },
  })

  const profile = profileQuery.data

  useEffect(() => {
    if (!profile) return

    if (initializedProfileIdRef.current === profile.id) {
      return
    }

    initializedProfileIdRef.current = profile.id

    setName(profile.name)
    setUsername(profile.username ?? '')
    setPreview(profile.image)
    setSelectedImage(null)
  }, [profile])

  const currentImage = preview ?? profile?.image ?? user?.avatars.photo_url ?? ''
  const normalizedUsername = normalizeUsername(username)
  const isUsernameValid = isValidNormalizedUsername(normalizedUsername)

  const hasChanges = useMemo(() => {
    if (!profile) return false

    return (
      name.trim() !== profile.name ||
      normalizedUsername !== (profile.username ?? '') ||
      Boolean(selectedImage)
    )
  }, [name, normalizedUsername, profile, selectedImage])

  const onDrop = (acceptedFiles: File[]) => {
    const file = acceptedFiles[0]

    if (!file) return

    const reader = new FileReader()
    reader.onload = () => setPreview(reader.result as string)
    reader.readAsDataURL(file)
    setSelectedImage(file)
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    maxFiles: 1,
    maxSize: 1000000,
    accept: { 'image/png': [], 'image/jpg': [], 'image/jpeg': [] },
  })

  const saveProfileMutation = useMutation({
    mutationFn: async () => {
      if (!profile) return

      let uploadedImageUrl: string | null | undefined
      let uploadedImageKey = ''

      try {
        if (!isValidNormalizedUsername(normalizedUsername)) {
          throw new Error('Username inválido')
        }

        if (selectedImage) {
          const formData = new FormData()
          formData.append('file', selectedImage)

          const uploadResponse = await api.post(ENDPOINTS_PROFILE.avatar, formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
          })

          uploadedImageUrl = uploadResponse.data.url
          uploadedImageKey = uploadResponse.data.key
        }

        const updatedUser = await updateProfile({
          name: name.trim(),
          username: normalizedUsername,
          ...(uploadedImageUrl ? { image: uploadedImageUrl } : {}),
        })

        const previousImageKey = extractStorageKey(profile.image)
        if (uploadedImageUrl && previousImageKey && previousImageKey !== uploadedImageKey) {
          await api.delete(`${ENDPOINTS_PROFILE.avatar}/avatar/${previousImageKey}`)
        }

        return updatedUser
      } catch (error) {
        if (uploadedImageKey) {
          await api.delete(`${ENDPOINTS_PROFILE.avatar}/avatar/${uploadedImageKey}`)
        }

        throw error
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile-me'] })
      if (profile?.username) {
        queryClient.invalidateQueries({ queryKey: ['public-profile', profile.username] })
      }
      if (normalizedUsername) {
        queryClient.invalidateQueries({ queryKey: ['public-profile', normalizedUsername] })
      }
      toast.success('Perfil atualizado com sucesso!')
      setSelectedImage(null)
    },
    onError: (error: unknown) => {
      console.error(error)
      toast.error('Não foi possível atualizar o perfil')
    },
  })

  if (!user) {
    return (
      <div className="max-w-2xl mx-auto mt-16">
        <Card className="p-8 md:p-10">
          <div className="text-center">
            <h1 className="font-black text-3xl md:text-5xl tracking-tight leading-tight text-[var(--text-primary)]">
              <span className="inline-block bg-[var(--accent-blue)] px-5 py-2 text-white border-2 border-[var(--border-strong)] shadow-[3px_3px_0px_0px_var(--border-strong)]">
                Acesso negado
              </span>
            </h1>
            <p className="mt-5 text-base md:text-lg text-[var(--text-secondary)] leading-relaxed">
              Você precisa estar logado para acessar esta página.
            </p>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto mt-16 space-y-8">
      <Card className="p-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
          <div className="flex w-full max-w-sm flex-col items-center gap-4 lg:items-start">
            <div
              {...getRootProps()}
              className={`flex w-full cursor-pointer flex-col items-center gap-4 border-2 border-dashed bg-[var(--bg-elevated)] p-6 text-center transition-all duration-200 ${
                isDragActive
                  ? 'border-[var(--accent-blue)] shadow-[4px_4px_0px_0px_var(--accent-blue)]'
                  : 'border-[var(--border-strong)] shadow-[4px_4px_0px_0px_var(--border-strong)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[3px_3px_0px_0px_var(--border-strong)]'
              }`}
            >
              <Avatar className="h-32 w-32 border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-[4px_4px_0px_0px_var(--border-strong)]">
                <AvatarImage src={currentImage} className="object-cover" />
                <AvatarFallback className="bg-[var(--bg-elevated)] text-[var(--text-primary)] font-bold">
                  {(name || user.name).slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold text-[var(--text-primary)]">Trocar foto de perfil</p>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">PNG, JPG ou JPEG com até 1 MB</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center border-2 border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                <ImagePlus className="size-6 text-[var(--accent-blue)]" />
              </div>
              <Input {...getInputProps()} type="file" className="hidden" />
            </div>
          </div>

          <div className="flex-1 space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center bg-[var(--bg-elevated)] px-3 py-1 border-2 border-[var(--border-subtle)] text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-blue)]">
                Perfil
              </div>
              <h1 className="text-3xl md:text-5xl font-black tracking-tight text-[var(--text-primary)]">
                Seu espaço no BeatWave
              </h1>
              <p className="text-[var(--text-secondary)] leading-relaxed max-w-2xl">
                Atualize seus dados principais e acompanhe quem segue você e quem você acompanha.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div className="space-y-2 md:col-span-2">
                <label className="block text-sm font-bold uppercase tracking-[0.12em] text-[var(--text-primary)]">
                  Nome
                </label>
                <Input value={name} onChange={(event) => setName(event.target.value)} placeholder="Seu nome completo" />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-bold uppercase tracking-[0.12em] text-[var(--text-primary)]">
                  Username
                </label>
                <Input
                  value={username}
                  onChange={(event) => setUsername(normalizeUsername(event.target.value))}
                  placeholder="seu_username"
                />
                {username && !isUsernameValid && (
                  <p className="text-sm font-semibold text-[var(--state-error)]">
                    O username deve ter entre 3 e 30 caracteres usando apenas letras, números ou underscore.
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-bold uppercase tracking-[0.12em] text-[var(--text-primary)]">
                  Email
                </label>
                <Input value={profile?.email ?? user.email} readOnly />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="bg-[var(--bg-elevated)] border-2 border-[var(--border-subtle)] p-4">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--text-secondary)]">Seguindo</p>
                <div className="mt-2 flex items-center gap-2 text-[var(--text-primary)]">
                  <User2 className="size-4 text-[var(--accent-blue)]" />
                  <span className="text-2xl font-black">{profile?.followingCount ?? 0}</span>
                </div>
              </div>

              <div className="bg-[var(--bg-elevated)] border-2 border-[var(--border-subtle)] p-4">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--text-secondary)]">Seguidores</p>
                <div className="mt-2 flex items-center gap-2 text-[var(--text-primary)]">
                  <User2 className="size-4 text-[var(--accent-blue)]" />
                  <span className="text-2xl font-black">{profile?.followersCount ?? 0}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 text-sm text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-2 bg-[var(--bg-elevated)] px-3 py-2 border-2 border-[var(--border-subtle)]">
                <Mail className="size-4 text-[var(--accent-blue)]" />
                {profile?.email ?? user.email}
              </span>
              <span className="inline-flex items-center gap-2 bg-[var(--bg-elevated)] px-3 py-2 border-2 border-[var(--border-subtle)]">
                <AtSign className="size-4 text-[var(--accent-blue)]" />
                {normalizeUsername(username) || 'sem-username'}
              </span>
            </div>

            <div className="flex justify-start">
              <Button
                disabled={!hasChanges || !isUsernameValid || saveProfileMutation.isPending || profileQuery.isLoading}
                onClick={() => saveProfileMutation.mutate()}
                className="px-6"
              >
                <Save />
                {saveProfileMutation.isPending ? 'Salvando...' : 'Salvar alterações'}
              </Button>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <ConnectionsCard
          title="Seguindo"
          users={profile?.following ?? []}
          emptyText="Você ainda não está seguindo ninguém."
        />
        <ConnectionsCard
          title="Seguidores"
          users={profile?.followers ?? []}
          emptyText="Seu perfil ainda não tem seguidores."
        />
      </div>
    </div>
  )
}
