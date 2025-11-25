// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { put, type RequestConfig } from 'fe/core/request'
import { getProjectId } from 'fe/core/routing'
import { InternalError } from 'fe/core/utils'
import { hasToken, logout, saveTokenExpiry, useAuth } from './auth'
import { authUrl } from './utils/helpers'

export async function errorInterceptor(err: any): Promise<boolean> {
  const authErr = err instanceof InternalError
  if (authErr && err.status == 401) {
    await logout()
    return true
  }
  return false
}

export async function requestInterceptor(request: RequestConfig): Promise<RequestConfig> {
  const authState = useAuth.getState()

  const isRefreshOrLogoutApi = request.url.endsWith('/refresh') || request.url.endsWith('/logout')
  if (!authState.loggedIn || isRefreshOrLogoutApi) {
    return request
  }

  const projectId = getProjectId()
  const validToken = hasToken(projectId)
  if (!validToken) await refreshSession(projectId)

  return request
}

async function refreshSession(projectId: number) {
  await put(`${authUrl}/secure/refresh`, undefined, {
    query: { pId: projectId.toString() }
  })
  saveTokenExpiry(projectId)
}
