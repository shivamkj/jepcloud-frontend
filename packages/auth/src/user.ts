// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { useAuth0 } from '@auth0/auth0-react'
import { useUser } from '@clerk/clerk-react'
import { AuthService, getAuthService } from './auth-provider'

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
  } else if (authService == AuthService.stytch) {
    return {
      id: '34j4',
      firstName: 'Stytch',
      lastName: undefined,
      fullName: 'Stytch',
      email: 'email@Stytch.com',
    }
  }

  throw new Error('Unsupported provider')
}
