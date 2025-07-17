// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { put, type RequestConfig } from 'core/request'
import { InternalError } from 'core/utils'
import { apiUrl, logout, saveSessionTime, useAuth } from './auth'

export async function errorInterceptor(err: any): Promise<boolean> {
  const authErr = err instanceof InternalError
  if (authErr && err.status == 401) {
    await logout()
    return true
  } else if (authErr && err.status == 403) {
    await refreshSession()
    return true
  }
  return false
}

export async function requestInterceptor(request: RequestConfig): Promise<RequestConfig> {
  const authState = useAuth.getState()

  if (!authState.loggedIn || request.url.endsWith('/refresh') || request.url.endsWith('/logout')) {
    return request
  }

  if (authState.sessionEndTime == null || authState.sessionEndTime < Date.now()) {
    await refreshSession()
  }

  return request
}

async function refreshSession() {
  await put(`${apiUrl}/secure/refresh`)
  saveSessionTime()
}
