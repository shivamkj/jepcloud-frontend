// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { httpClient, HttpResponse, put, RequestConfig } from 'core/request'
import { toast } from 'core/toast-manager'
import { InternalError } from 'core/utils'
import { logout, saveSessionTime, useAuth } from './auth'
import { apiUrl } from './constants'

async function onRequest(request: RequestConfig) {
  const authState = useAuth.getState()

  if (!authState.loggedIn || request.url.endsWith('/refresh') || request.url.endsWith('/logout')) {
    return request
  }

  if (authState.sessionEndTime! < Date.now()) {
    await put(`${apiUrl}/auth/refresh`)
    saveSessionTime()
  }
  return request
}

function onResponse(response: HttpResponse) {
  return response
}

async function onError(error: any) {
  if (error instanceof InternalError && error.status == 401) {
    await logout()
    toast.error('Session Expired', { description: 'Login again please!' })
    return
  }
  console.error('onError', error)
}

export function addHttpInterceptors() {
  httpClient.addInterceptors({ onRequest, onResponse, onError })
}
