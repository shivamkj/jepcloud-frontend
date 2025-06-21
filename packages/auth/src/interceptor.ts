// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { put, type RequestConfig } from 'core/request'
import { wait } from 'core/utils'
import { apiUrl, saveSessionTime, useAuth } from './auth'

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

export async function requestInterceptor(request: RequestConfig): Promise<RequestConfig> {
  const authState = useAuth.getState()

  if (!authState.loggedIn || request.url.endsWith('/refresh') || request.url.endsWith('/logout')) {
    return request
  }

  if (authState.sessionEndTime! < Date.now()) {
    await put(`${apiUrl}/secure/refresh`)
    saveSessionTime()
  }

  return request
}
