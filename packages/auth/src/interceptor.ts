// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import type { ErrorInterceptor, RequestConfig, RequestInterceptor } from 'core/request'
import { toast } from 'core/toast-manager'
import { wait } from 'core/utils'
import { AuthService, getAuthService } from './auth-provider'

export function getErrorInterceptor(): ErrorInterceptor {
  const authService = getAuthService()

  if (authService == AuthService.clerk || authService == AuthService.auth0 || authService == AuthService.stytch) {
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

  if (authService == AuthService.clerk || authService == AuthService.auth0 || authService == AuthService.stytch) {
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
