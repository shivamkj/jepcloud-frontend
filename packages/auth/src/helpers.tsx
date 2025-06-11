// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { useAuth0 } from '@auth0/auth0-react'
import { useClerk, useAuth as useClerkAuth, useUser } from '@clerk/clerk-react'
import type { ErrorInterceptor, RequestConfig, RequestInterceptor } from 'core/request'
import { toast } from 'core/toast-manager'
import { wait } from 'core/utils'
import { useState } from 'react'
import { SpinnerScreen } from 'ui/notify/spinner'
import { AuthService, getAuthService } from './auth-provider'

export type LogoutFunc = () => { logOut: () => Promise<void>; isPending: boolean }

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
  } else if (authService == AuthService.auth0) {
    const { logout } = useAuth0()

    async function handleSignOut() {
      setIsLoading(true)
      try {
        await logout()
      } catch (error) {
        console.error('Error during sign out:', error)
        setIsLoading(false)
      }
    }

    return { logOut: handleSignOut, isPending: isLoading }
  }

  throw new Error('Unsupported provider')
}

export function getErrorInterceptor(): ErrorInterceptor {
  const authService = getAuthService()

  if (authService == AuthService.clerk || authService == AuthService.auth0) {
    return async (error: any) => {
      toast.error('Session Expired', { description: 'Login again please!' })
      console.error(error)
      await wait(300)
    }
  }

  throw new Error('Unsupported provider')
}

export function getRequestInterceptor(): RequestInterceptor {
  const authService = getAuthService()

  if (authService == AuthService.clerk || authService == AuthService.auth0) {
    return (request: RequestConfig) => {
      return request
    }
  }

  // const authState = useAuth.getState()

  // if (!authState.loggedIn || request.url.endsWith('/refresh') || request.url.endsWith('/logout')) {
  //   return request
  // }

  // if (authState.sessionEndTime! < Date.now()) {
  //   await put(`${apiUrl}/auth/refresh`)
  //   saveSessionTime()
  // }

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
  } else if (authService == AuthService.auth0) {
    const { user } = useAuth0()
    return {
      id: user!.id,
      firstName: user!.name!,
      lastName: user!.family_name,
      fullName: user!.given_name!,
      email: user!.email!,
    }
  }

  throw new Error('Unsupported provider')
}

export function protectedRoute(route: React.ReactNode): React.ReactNode {
  const authService = getAuthService()

  if (authService == AuthService.clerk) {
    const clerk = useClerk()
    const { getToken } = useClerkAuth()

    if (!clerk.loaded) return <SpinnerScreen />

    if (clerk.isSignedIn) {
      void getToken().then(console.log)
      return route
    }

    void clerk.redirectToSignIn()
    return <SpinnerScreen />
  } else if (authService == AuthService.auth0) {
    const auth0 = useAuth0()

    if (auth0.isLoading) return <SpinnerScreen />

    if (auth0.isAuthenticated) {
      auth0.getAccessTokenSilently({ detailedResponse: true }).then((token) => console.log(token.id_token))
      return route
    }

    void auth0.loginWithRedirect()
    return <SpinnerScreen />
  }

  throw new Error('Unsupported provider')
}
