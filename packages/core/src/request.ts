// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

const defaultTimeout = 10000 // in ms

export class HttpError extends Error {
  status: number
  description: string | undefined

  constructor(message: string, status: number, description?: string) {
    super(message)
    this.status = status
    this.description = description
  }
}

type RequestInterceptor = (config: RequestConfig) => RequestConfig | Promise<RequestConfig>
type ResponseInterceptor = <T>(response: HttpResponse<T>) => HttpResponse<T> | Promise<HttpResponse<T>>
type ErrorInterceptor = (error: any) => Promise<any>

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

  async request<T>(method: string, url: string, config: RequestConfig = {}): Promise<HttpResponse<T>> {
    let requestConfig: RequestConfig = { ...config, method, url }

    // Apply request interceptors
    if (this.onRequest != null) requestConfig = await this.onRequest(requestConfig)

    // Extract config values
    const { params, method: finalMethod, url: finalUrl } = requestConfig
    const headers: HttpHeader = requestConfig.headers ?? ({} as HttpHeader)

    // Build URL with query parameters
    const queryParams = params ? `?${new URLSearchParams(params).toString()}` : ''
    const fullURL = `${finalUrl}${queryParams}`

    // Create AbortController for timeout
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), requestConfig.timeout ?? defaultTimeout)

    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
    headers['Content-Type'] ??= 'application/json'

    try {
      const response = await fetch(fullURL, {
        method: finalMethod,
        headers,
        signal: controller.signal,
        body: typeof requestConfig.body == 'object' ? JSON.stringify(requestConfig.body) : requestConfig.body,
        credentials: 'include',
      })

      clearTimeout(timeoutId)
      const data = await response.json()
      if (!response.ok) {
        if (typeof data == 'object') throw new HttpError(data.message, response.status, data.description)
        throw new HttpError(data as string, response.status)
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
        error = new HttpError(`Request timeout after ${(requestConfig.timeout ?? defaultTimeout) / 1000}sec`, 408)
      }

      // Process request interceptor errors
      if (this.onError != null) return Promise.reject((await this.onError(error)) ?? error)
      return Promise.reject(error)
    }
  }

  // HTTP methods
  async get<T>(url: string, config?: RequestConfig): Promise<HttpResponse<T>> {
    return this.request<T>('GET', url, config)
  }

  async post<T>(url: string, data?: any, config?: RequestConfig): Promise<HttpResponse<T>> {
    return this.request<T>('POST', url, { ...config, body: data })
  }

  async put<T>(url: string, data?: any, config?: RequestConfig): Promise<HttpResponse<T>> {
    return this.request<T>('PUT', url, { ...config, body: data })
  }

  async delete<T>(url: string, config?: RequestConfig): Promise<HttpResponse<T>> {
    return this.request<T>('DELETE', url, config)
  }

  async patch<T>(url: string, data?: any, config?: RequestConfig): Promise<HttpResponse<T>> {
    return this.request<T>('PATCH', url, { ...config, body: data })
  }
}

// Create default instance
export const httpClient = new HttpClient()

// export instance methods for default client
export function get<T>(url: string, config?: RequestConfig) {
  return httpClient.get<T>(url, config)
}
export function post<T>(url: string, data?: any, config?: RequestConfig) {
  return httpClient.post<T>(url, data, config)
}
export function put<T>(url: string, data?: any, config?: RequestConfig) {
  return httpClient.put<T>(url, data, config)
}
export function deletes<T>(url: string, config?: RequestConfig) {
  return httpClient.delete<T>(url, config)
}
export function patch<T>(url: string, data?: any, config?: RequestConfig) {
  return httpClient.patch<T>(url, data, config)
}

export function basicAuth(username: string, password: string) {
  return `Basic ${btoa(`${username}:${password}`)}`
}

export interface RequestConfig<T = any> {
  baseURL?: string
  headers?: HttpHeader
  timeout?: number
  params?: Record<string, string>
  body?: T
  method?: string
  url?: string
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

type HttpHeader = Record<HttpHeaderKey, string>
