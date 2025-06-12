// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { useAuth0 } from '@auth0/auth0-react'
import { useClerk } from '@clerk/clerk-react'
import { useState } from 'react'
import { AuthService, getAuthService, stytch } from './auth-provider'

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
  } else if (authService == AuthService.stytch) {
    async function handleSignOut() {
      setIsLoading(true)
      try {
        await stytch!.session.revoke()
      } catch (error) {
        console.error('Error during sign out:', error)
        setIsLoading(false)
      }
    }

    return { logOut: handleSignOut, isPending: isLoading }
  }

  throw new Error('Unsupported provider')
}
