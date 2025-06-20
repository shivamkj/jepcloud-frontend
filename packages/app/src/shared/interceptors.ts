// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { getErrorInterceptor, getRequestInterceptor } from 'auth/interceptor'
import { httpClient, HttpResponse, RequestConfig } from 'core/request'
import { InternalError } from 'core/utils'

const authReqInterceptor = getRequestInterceptor()
const authErrorInterceptor = getErrorInterceptor()

async function onRequest(request: RequestConfig) {
  await authReqInterceptor(request)
  return request
}

function onResponse(response: HttpResponse) {
  return response
}

async function onError(error: any) {
  if (error instanceof InternalError && error.status == 401) {
    await authErrorInterceptor(error)
    return
  }
  console.error('onError', error)
}

export function addHttpInterceptors() {
  httpClient.addInterceptors({ onRequest, onResponse, onError })
}
