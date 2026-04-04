import { createAuthClient } from 'better-auth/react'
import { usernameClient } from 'better-auth/client/plugins'

export const authClient: ReturnType<typeof createAuthClient> = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_API_LOCAL_URL,
  plugins: [usernameClient()],
})

export const { signIn, signUp, signOut } = authClient
