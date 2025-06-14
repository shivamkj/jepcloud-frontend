// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { InternalError } from './utils'

const defaultTimeout = 10000 // in ms

export type RequestInterceptor = (request: RequestConfig) => RequestConfig | Promise<RequestConfig>
export type ResponseInterceptor = <T>(response: HttpResponse<T>) => HttpResponse<T> | Promise<HttpResponse<T>>
export type ErrorInterceptor = (error: any) => Promise<any>

interface AddInterceptorsParams {
  onRequest?: RequestInterceptor
  onResponse?: ResponseInterceptor
  onError?: ErrorInterceptor
}

// HTTP client class
export class HttpClient {
  private onRequest?: RequestInterceptor
  private onResponse?: ResponseInterceptor
  private onError?: ErrorInterceptor

  addInterceptors(params: AddInterceptorsParams) {
    if (import.meta.env.PROD && (this.onRequest != null || this.onResponse != null || this.onError != null)) {
      console.warn('interceptors already added')
      return
    }
    this.onRequest = params.onRequest
    this.onResponse = params.onResponse
    this.onError = params.onError
  }

  async request<T>(requestConfig: RequestConfig): Promise<HttpResponse<T>> {
    let config = requestConfig

    // Apply request interceptors
    if (this.onRequest != null) config = await this.onRequest(config)

    // Extract config values
    const { query, method: finalMethod, url: finalUrl } = config
    const headers: HttpHeader = config.headers ?? ({} as HttpHeader)

    // Build URL with query parameters
    const queryParams = query != null ? `?${new URLSearchParams(query).toString()}` : null
    const fullURL = queryParams == null ? finalUrl : `${finalUrl}${queryParams}`

    // Create AbortController for timeout
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), config.timeout ?? defaultTimeout)

    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
    headers['Content-Type'] ??= 'application/json'

    try {
      const response = await fetch(fullURL, {
        method: finalMethod,
        headers,
        signal: controller.signal,
        body: typeof config.body == 'object' ? JSON.stringify(config.body) : config.body,
        credentials: 'include',
      })

      clearTimeout(timeoutId)
      const data = response.status == 204 ? null : await response.json()
      if (!response.ok) {
        if (typeof data == 'object') throw new InternalError(data.message, response.status, data.description)
        throw new InternalError(data as string, response.status)
      }

      let result: HttpResponse<T> = {
        data,
        status: response.status,
        statusText: response.statusText,
        headers: response.headers as unknown as HttpHeader,
      }

      // Apply response interceptors
      if (this.onResponse != null) result = await this.onResponse(result)

      return result
    } catch (originalError: any) {
      let error = originalError

      clearTimeout(timeoutId)
      if (error.name === 'AbortError') {
        error = new InternalError(`Request timeout after ${(config.timeout ?? defaultTimeout) / 1000}sec`, 408)
      }

      // Process request interceptor errors
      if (this.onError != null) return Promise.reject((await this.onError(error)) ?? error)
      return Promise.reject(error)
    }
  }
}

// Create default instance
export const httpClient = new HttpClient()

// export instance methods for default client
export async function get<T>(url: string, config?: BaseRequestConfig) {
  const { data } = await httpClient.request<T>({ method: 'GET', url, ...config })
  return data
}
export function getRaw<T>(url: string, config?: BaseRequestConfig) {
  return httpClient.request<T>({ method: 'GET', url, ...config })
}

export async function post<T>(url: string, data?: any, config?: BaseRequestConfig) {
  const { data: resData } = await httpClient.request<T>({ method: 'POST', url, body: data, ...config })
  return resData
}
export function postRaw<T>(url: string, data?: any, config?: BaseRequestConfig) {
  return httpClient.request<T>({ method: 'POST', url, body: data, ...config })
}
export async function put<T>(url: string, data?: any, config?: BaseRequestConfig) {
  const { data: resData } = await httpClient.request<T>({ method: 'PUT', url, body: data, ...config })
  return resData
}
export function putRaw<T>(url: string, data?: any, config?: BaseRequestConfig) {
  return httpClient.request<T>({ method: 'PUT', url, body: data, ...config })
}
export async function deletes<T>(url: string, config?: BaseRequestConfig) {
  const { data } = await httpClient.request<T>({ method: 'DELETE', url, ...config })
  return data
}
export function deletesRaw<T>(url: string, config?: BaseRequestConfig) {
  return httpClient.request<T>({ method: 'DELETE', url, ...config })
}

export function basicAuth(username: string, password: string) {
  return `Basic ${btoa(`${username}:${password}`)}`
}

export interface BaseRequestConfig {
  headers?: HttpHeader
  timeout?: number
  query?: Record<string, string>
  method?: string
}

export interface RequestConfig<T = any> extends BaseRequestConfig {
  method: string
  url: string
  body?: T
}

export interface HttpResponse<T = any> {
  data: T
  status: number
  statusText: string
  headers: HttpHeader
}

type HttpHeaderKey =
  | 'Accept'
  | 'User-Agent'
  | 'Authorization'
  | 'Content-Type'
  | 'Cookie'
  | 'Cache-Control'
  | 'Accept-Language'
  | 'Accept-Encoding'
  | 'Connection'
  | 'Content-Encoding'
  | 'Keep-Alive'

type HttpHeader = Partial<Record<HttpHeaderKey, string>>
