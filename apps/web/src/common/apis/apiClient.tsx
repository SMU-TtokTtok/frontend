/* eslint-disable @typescript-eslint/no-explicit-any */

import { HTTP_STATUS } from '../constants/httpStatus';

type HTTPMethod = 'GET' | 'POST' | 'PATCH' | 'DELETE' | 'PUT';

/** 조회 요청별 옵션. 서버 렌더링의 캐시 주기(next)와 추가 헤더를 지정할 때 쓴다. */
export interface GetOptions extends Pick<RequestInit, 'cache' | 'next'> {
  headers?: Record<string, string>;
}

export class CustomHttpError extends Error {
  status: number;
  details?: string;

  constructor(message: string, status: number, details?: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

export default class ApiClient {
  private baseUrl: string;
  private tokenKey: string;

  constructor(baseUrl: string, tokenKey: string) {
    this.baseUrl = baseUrl;
    this.tokenKey = tokenKey;
  }

  async get<T = any>(path: string, options?: GetOptions): Promise<T> {
    const response = await this.request('GET', path, undefined, options);
    return this.handleResponse<T>(response);
  }

  async getBlob(path: string): Promise<Blob> {
    const response = await this.request('GET', path);
    return response.blob();
  }

  async post<T = any>(path: string, body: any): Promise<T> {
    const response = await this.request('POST', path, body);
    return this.handleResponse<T>(response);
  }

  async patch<T = any>(path: string, body: any): Promise<T> {
    const response = await this.request('PATCH', path, body);
    return this.handleResponse<T>(response);
  }

  async put<T = any>(path: string, body: any): Promise<T> {
    const response = await this.request('PUT', path, body);
    return this.handleResponse<T>(response);
  }

  async delete<T = any>(path: string, body?: any): Promise<T> {
    const response = await this.request('DELETE', path, body);
    return this.handleResponse<T>(response);
  }

  private async request(
    method: HTTPMethod,
    path: string,
    body?: any,
    options?: GetOptions,
  ): Promise<Response> {
    try {
      const url = `${this.baseUrl}${path}`;

      const isFormData = body instanceof FormData;

      const headers: HeadersInit = isFormData
        ? {}
        : {
            'Content-Type': 'application/json',
          };
      if (typeof window !== 'undefined') {
        const accessToken = localStorage.getItem(this.tokenKey);
        if (accessToken) {
          headers['Authorization'] = `Bearer ${accessToken}`;
        }
      }

      const response = await fetch(url, {
        ...options,
        method,
        headers: { ...headers, ...options?.headers },
        body: isFormData ? body : body ? JSON.stringify(body) : undefined,
        credentials: 'include',
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => null);
        throw new CustomHttpError(
          `HTTP ${response.status}: ${response.statusText}`,
          response.status,
          typeof errorBody?.details === 'string' ? errorBody.details : undefined,
        );
      }

      return response;
    } catch (error) {
      if (error instanceof CustomHttpError) {
        throw error;
      }
      throw new CustomHttpError(`API 요청 실패: ${error}`, (error as CustomHttpError).status);
    }
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    if (response.status === HTTP_STATUS.NO_CONTENT) {
      return {} as T;
    }

    return (await response.json()) as T;
  }
}
