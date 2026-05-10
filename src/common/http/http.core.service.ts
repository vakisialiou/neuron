import { InternalAxiosRequestConfig, AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios'
import { LoggerCommonService } from '@src/common/logger'
import type { IHttpClientOptions } from './interface'
import { HttpException } from '@nestjs/common'
import { HttpService } from '@nestjs/axios'
import { firstValueFrom } from 'rxjs'
import { stringify } from 'qs'

interface ErrorResponse {
  message?: string
  error?: string
}

export class HttpCoreService<T extends IHttpClientOptions = IHttpClientOptions> {
  constructor(
    protected readonly config: T,
    protected readonly http: HttpService,
    protected readonly logger: LoggerCommonService,
  ) {
    this.logger.setContext(HttpCoreService.name)
    this.http.axiosRef.interceptors.request.clear()
    this.http.axiosRef.interceptors.response.clear()
    this.http.axiosRef.interceptors.request.use((config: InternalAxiosRequestConfig) => {
      this.logger.debug('Axios Request', {
        url: config.url,
        method: config.method,
        data: config.data,
      } as Partial<{ [key: string]: unknown }>)
      return config
    })

    this.http.axiosRef.interceptors.response.use(
      (response: AxiosResponse) => {
        this.logger.debug('Axios Response', {
          url: response.config.url,
          status: response.status,
          data: response.data,
        } as Partial<{ [key: string]: unknown }>)
        return response
      },
      (error: AxiosError<ErrorResponse>) => {
        if (!error.isAxiosError) {
          return Promise.reject(error)
        }

        const timestamp = new Date().toISOString()
        const path = error.config?.url || 'unknown url'
        const method = error.config?.method?.toUpperCase() || 'UNKNOWN'

        const status = error.response?.status || 500
        const message = error.response?.data?.message || error.message

        const response = { timestamp, status, path, method, message }
        this.logger.error('Axios Error', { response })
        return Promise.reject(new HttpException(response, status))
      },
    )
  }

  public generateURL(path: string): string {
    const parts = [this.config.url.replace(/\/$/, '')]
    const prefix = this.config.prefix || ''
    const cleanPrefix = prefix.startsWith('/') ? prefix.slice(1) : prefix

    if (cleanPrefix) {
      parts.push(cleanPrefix)
    }

    parts.push(path.startsWith('/') ? path.slice(1) : path)
    return parts.join('/').replace(/(?<!:)\/+/g, '/')
  }

  public generatePath(
    path: string,
    query?: Record<string, unknown>,
    options?: { arrayFormat?: 'comma' | 'brackets' },
  ) {
    const arrayFormat = options?.arrayFormat || 'comma'
    const queryString = stringify({ ...query }, { skipNulls: true, arrayFormat })
    return queryString ? `${path}?${queryString}` : path
  }

  async get<T>(path: string, options?: AxiosRequestConfig): Promise<T> {
    const url = this.generateURL(path)
    const response = await firstValueFrom(this.http.get(url, options))
    return response?.data as T
  }

  async post<T, D>(path: string, data?: D, options?: AxiosRequestConfig): Promise<T> {
    const url = this.generateURL(path)
    const response = await firstValueFrom(this.http.post(url, data, options))
    return response.data as T
  }

  async put<T, D>(path: string, data?: D, options?: AxiosRequestConfig): Promise<T> {
    const url = this.generateURL(path)
    const response = await firstValueFrom(this.http.put(url, data, options))
    return response.data as T
  }

  async patch<T, D>(path: string, data?: D, options?: AxiosRequestConfig): Promise<T> {
    const url = this.generateURL(path)
    const response = await firstValueFrom(this.http.patch(url, data, options))
    return response.data as T
  }

  async delete<T>(path: string, options?: AxiosRequestConfig): Promise<T> {
    const url = this.generateURL(path)
    const response = await firstValueFrom(this.http.delete(url, options))
    return response.data as T
  }
}
