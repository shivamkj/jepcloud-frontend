// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import type { RequestConfig } from 'core/request'
import { wait } from 'core/utils'

// const authErrorInterceptor: (error: any) => Promise<any>

export async function errorInterceptor(_: any): Promise<any> {
  // const authService = getAuthService()

  // if (authService == AuthService.clerk || authService == AuthService.auth0 || authService == AuthService.stytch) {
  //   return async (error: any) => {
  //     toast.error('Session Expired', { description: 'Login again please!' })
  //     console.error(error)
  //     await wait(300)
  //   }
  // }

  await wait(50)
  return null
}

// const authReqInterceptor: (request: RequestConfig) => RequestConfig | Promise<RequestConfig>

export function requestInterceptor(request: RequestConfig): RequestConfig | Promise<RequestConfig> {
  // const authState = useAuth.getState()

  // if (!authState.loggedIn || request.url.endsWith('/refresh') || request.url.endsWith('/logout')) {
  //   return request
  // }

  // if (authState.sessionEndTime! < Date.now()) {
  //   await put(`${apiUrl}/auth/refresh`)
  //   saveSessionTime()
  // }

  return request
}
