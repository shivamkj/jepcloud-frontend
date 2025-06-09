// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { useClerk, useUser } from '@clerk/clerk-react'
import { useState } from 'react'
import { SpinnerScreen } from 'ui/notify/spinner'
import { AuthService, getAuthService } from './auth-provider'

export function useLogout() {
  const [isLoading, setIsLoading] = useState(false)
  const authService = getAuthService()

  if (authService == AuthService.clerk) {
    const { signOut } = useClerk()

    async function handleSignOut() {
      setIsLoading(true)
      try {
        await signOut({ redirectUrl: '/' })
      } catch (error) {
        console.error('Error during sign out:', error)
        setIsLoading(false)
      }
    }

    return { logOut: handleSignOut, isPending: isLoading }
  }

  throw new Error('Unsupported provider')
}

interface UserInfo {
  id: string
  firstName: string
  lastName: string | undefined | null
  fullName: string
  email: string
}

export function useUserInfo(): UserInfo {
  const authService = getAuthService()

  if (authService == AuthService.clerk) {
    const { user } = useUser()

    return {
      id: user!.id,
      firstName: user!.firstName!,
      lastName: user!.lastName,
      fullName: user!.fullName!,
      email: user!.primaryEmailAddress!.emailAddress,
    }
  }

  throw new Error('Unsupported provider')
}

export function protectedRoute(route: React.ReactNode): React.ReactNode {
  const authService = getAuthService()

  if (authService == AuthService.clerk) {
    const clerk = useClerk()

    if (!clerk.loaded) return <SpinnerScreen />

    if (clerk.isSignedIn) return route

    void clerk.redirectToSignIn()
    return <SpinnerScreen />
  }

  throw new Error('Unsupported provider')
}
