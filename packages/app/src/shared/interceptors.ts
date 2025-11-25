// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { errorInterceptor, requestInterceptor } from 'auth/interceptor'
import { HttpResponse, RequestConfig } from 'fe/core/request'

export async function onRequest(request: RequestConfig) {
  await requestInterceptor(request)
  return request
}

export function onResponse(response: HttpResponse) {
  return response
}

export async function onError(error: any) {
  const authResolved = await errorInterceptor(error)
  if (authResolved) return
  console.error('onError', error)
}
