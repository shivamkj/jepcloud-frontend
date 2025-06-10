// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { ClerkProvider } from '@clerk/clerk-react'
import { getClerkPublishableKey } from './utils/helpers'

export const enum AuthService {
  clerk = 0,
  firebase = 2,
}

interface Props {
  children: React.ReactNode
}

export function AuthProvider(props: Props) {
  const authService = getAuthService()

  if (authService == AuthService.clerk) {
    return (
      <ClerkProvider publishableKey={getClerkPublishableKey()} afterSignOutUrl="/">
        {props.children}
      </ClerkProvider>
    )
  }

  throw new Error('Unsupported provider')
}

export function getAuthService(): AuthService {
  return AuthService.clerk
}

type WindowWithClerk = Window & {
  Clerk?: {
    session?: {
      getToken(): Promise<string | null>
    }
  }
}

export async function getSessionToken() {
  if (!(window as WindowWithClerk).Clerk?.session) return null
  return (await (window as WindowWithClerk).Clerk?.session?.getToken()) ?? null
}
