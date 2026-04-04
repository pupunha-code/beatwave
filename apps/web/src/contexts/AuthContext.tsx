'use client'

import React, { createContext, useEffect, useState } from 'react'
import { authClient, signIn, signOut, signUp } from '@/lib/auth-client'
import api from '@/services/Api'
import { ENDPOINTS_PROFILE } from '@/Utils/enpoints'

export type UserCreateData = {
  email: string
  password: string
  photo_url?: string | null
  name: string
  username?: string
}

export type LoginUser = {
  email: string
  password: string
}

export type SessionUser = {
  id: string
  name: string
  email: string
  image?: string | null
  username?: string | null
  avatars: {
    photo_url: string
  }
}

export type UserProfileUpdateData = {
  name?: string
  username?: string
  image?: string | null
}

export interface AuthContextType {
  user: SessionUser | null
  isPending: boolean
  createUserWithEmail: (data: UserCreateData) => Promise<void>
  loginWithEmail: (data: LoginUser) => Promise<void>
  loginWithGoogle: () => Promise<void>
  loginWithTwitter: () => Promise<void>
  loginWithSpotify: () => Promise<void>
  completeUsername: (username: string) => Promise<void>
  isUsernameAvailable: (username: string) => Promise<boolean>
  updateProfile: (data: UserProfileUpdateData) => Promise<SessionUser>
  logout: () => Promise<void>
}

export const AuthContext = createContext<AuthContextType | null>(null)

function unwrapAuthResult<T extends { error: unknown }>(result: T) {
  if (result.error) {
    throw result.error
  }

  return result
}

function sleep(ms: number) {
  return new Promise((resolve) => window.setTimeout(resolve, ms))
}

function toSessionUser(profile: {
  id: string
  name: string
  email: string
  image?: string | null
  username?: string | null
}): SessionUser {
  return {
    id: profile.id,
    name: profile.name,
    email: profile.email,
    image: profile.image ?? null,
    username: profile.username ?? null,
    avatars: {
      photo_url: profile.image ?? '',
    },
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { data: session, isPending } = authClient.useSession()
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? '/'
  const [profileOverride, setProfileOverride] = useState<Partial<SessionUser> | null>(null)
  const sessionUserId = session?.user?.id ?? null

  const effectiveProfileOverride =
    profileOverride && session?.user?.id === profileOverride.id ? profileOverride : null

  const user: SessionUser | null = session?.user
    ? {
        id: session.user.id,
        name: effectiveProfileOverride?.name ?? session.user.name,
        email: session.user.email,
        image: effectiveProfileOverride?.image ?? session.user.image,
        username:
          effectiveProfileOverride?.username ??
          (session.user as typeof session.user & { username?: string | null }).username ??
          null,
        avatars: {
          photo_url: effectiveProfileOverride?.image ?? session.user.image ?? '',
        },
      }
    : null

  useEffect(() => {
    let isMounted = true

    if (!sessionUserId) {
      return () => {
        isMounted = false
      }
    }

    void api
      .get(ENDPOINTS_PROFILE.me)
      .then((response) => {
        if (!isMounted) {
          return
        }

        setProfileOverride(toSessionUser(response.data))
      })
      .catch(() => undefined)

    return () => {
      isMounted = false
    }
  }, [sessionUserId])

  async function updateProfile(data: UserProfileUpdateData) {
    const response = await api.patch(ENDPOINTS_PROFILE.me, data)
    const normalizedUser = toSessionUser(response.data)

    setProfileOverride(normalizedUser)
    return normalizedUser
  }

  async function createUserWithEmail({ name, email, password, username, photo_url }: UserCreateData) {
    unwrapAuthResult(
      await signUp.email({
        name,
        email,
        password,
        username,
        callbackURL: appUrl,
      } as Parameters<typeof signUp.email>[0]),
    )

    if (photo_url) {
      let lastError: unknown = null

      for (const delay of [0, 250, 500]) {
        try {
          if (delay > 0) {
            await sleep(delay)
          }

          await updateProfile({ image: photo_url })
          lastError = null
          break
        } catch (error) {
          lastError = error
        }
      }

      if (lastError) {
        throw lastError
      }
    }
  }

  async function loginWithEmail({ email, password }: LoginUser) {
    unwrapAuthResult(await signIn.email({ email, password, callbackURL: appUrl }))
  }

  async function loginWithGoogle() {
    unwrapAuthResult(await signIn.social({ provider: 'google', callbackURL: appUrl }))
  }

  async function loginWithTwitter() {
    unwrapAuthResult(await signIn.social({ provider: 'twitter', callbackURL: appUrl }))
  }

  async function loginWithSpotify() {
    unwrapAuthResult(await signIn.social({ provider: 'spotify', callbackURL: appUrl }))
  }

  async function isUsernameAvailable(username: string) {
    const response = await api.get(ENDPOINTS_PROFILE.usernameAvailable, {
      params: {
        username,
      },
    })
    return Boolean(response.data?.available)
  }

  async function completeUsername(username: string) {
    await updateProfile({ username })
  }

  async function logout() {
    await signOut()
    setProfileOverride(null)
    window.location.href = '/'
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isPending,
        createUserWithEmail,
        loginWithEmail,
        loginWithGoogle,
        loginWithTwitter,
        loginWithSpotify,
        completeUsername,
        isUsernameAvailable,
        updateProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
