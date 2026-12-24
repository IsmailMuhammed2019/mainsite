import type { QueryParams } from "../aliases";
import type { ApiErrorCode, ContactTopic, FormId, HttpMethod, ProductId, WaitlistInterest } from "../enums";

export interface HttpClientConfig {
  baseUrl: string;
  timeoutMs?: number;
  headers?: HeadersInit;
  /** Runs before every request, for example to add an auth header. */
  onRequest?: (request: Request) => Request | Promise<Request>;
  /** Runs on every failure, for example to report it. */
  onError?: (error: Error) => void;
}

export interface RequestOptions {
  query?: QueryParams;
  headers?: HeadersInit;
  signal?: AbortSignal;
  timeoutMs?: number;
}

export interface SendOptions extends RequestOptions {
  method: HttpMethod;
  body?: unknown;
}

export interface HttpClient {
  get<T>(path: string, options?: RequestOptions): Promise<T>;
  post<T>(path: string, body?: unknown, options?: RequestOptions): Promise<T>;
  put<T>(path: string, body?: unknown, options?: RequestOptions): Promise<T>;
  patch<T>(path: string, body?: unknown, options?: RequestOptions): Promise<T>;
  delete<T>(path: string, options?: RequestOptions): Promise<T>;
}

export interface ApiErrorDetails {
  code: ApiErrorCode;
  message: string;
  status?: number;
  data?: unknown;
  cause?: unknown;
}

export interface ContactPayload {
  source: FormId;
  topic: ContactTopic;
  name: string;
  email: string;
  message: string;
  product?: ProductId;
  organisation?: string;
  newsletter?: boolean;
}

export interface WaitlistPayload {
  source: FormId;
  product: ProductId;
  email: string;
  name?: string;
  interest?: WaitlistInterest;
}
