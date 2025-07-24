// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { put, type RequestConfig } from 'core/request'
import { getProjectId } from 'core/routing/custom_utils'
import { InternalError } from 'core/utils'
import { apiUrl, logout, saveToken, useAuth } from './auth'

export async function errorInterceptor(err: any): Promise<boolean> {
  const authErr = err instanceof InternalError
  if (authErr && err.status == 401) {
    await logout()
    return true
  } else if (authErr && err.status == 403) {
    // This shouldn't be triggered, as we check for token refresh before sending API call
    console.warn('Error 403 received')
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
  const tokenDetail = authState.tokenDetails.get(projectId)
  if (tokenDetail?.expiryTime == null || tokenDetail.expiryTime < Date.now()) {
    const token = await refreshSession(projectId)
    request.headers = { ...request.headers, Authorization: token }
  } else {
    request.headers = { ...request.headers, Authorization: tokenDetail.token }
  }

  return request
}

async function refreshSession(projectId: number) {
  const accessToken = await put<string>(`${apiUrl}/secure/refresh`, undefined, {
    query: { pId: projectId.toString() }
  })
  saveToken(projectId, accessToken)
  return accessToken
}
