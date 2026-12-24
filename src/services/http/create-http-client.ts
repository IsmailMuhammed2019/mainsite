import { ApiErrorCode, HttpMethod } from "@/types";
import type { HttpClient, HttpClientConfig, SendOptions } from "@/types";
import { buildUrl } from "@/utils/url";
import { ApiError } from "./api-error";

const DEFAULT_TIMEOUT_MS = 15_000;

async function readBody(response: Response): Promise<unknown> {
  const text = await response.text();
  if (!text) return undefined;
  if (!response.headers.get("content-type")?.includes("json")) return text;
  try {
    return JSON.parse(text);
  } catch (cause) {
    // A broken error body shouldn't hide the status code.
    if (!response.ok) return text;
    throw new ApiError({
      code: ApiErrorCode.InvalidResponse,
      message: "The response was not valid JSON",
      status: response.status,
      cause,
    });
  }
}

/**
 * Creates a reusable fetch instance. Make one per API:
 *   const billing = createHttpClient({ baseUrl: env.billingUrl });
 */
export function createHttpClient(config: HttpClientConfig): HttpClient {
  async function run<T>(path: string, options: SendOptions): Promise<T> {
    if (!config.baseUrl) {
      throw new ApiError({ code: ApiErrorCode.NotConfigured, message: "No API base URL is set" });
    }

    const { method, body, query, signal } = options;
    const controller = new AbortController();
    const abort = () => controller.abort();
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      abort();
    }, options.timeoutMs ?? config.timeoutMs ?? DEFAULT_TIMEOUT_MS);

    if (signal?.aborted) abort();
    signal?.addEventListener("abort", abort, { once: true });

    try {
      const headers = new Headers({ Accept: "application/json" });
      new Headers(config.headers).forEach((value, key) => headers.set(key, value));
      new Headers(options.headers).forEach((value, key) => headers.set(key, value));

      // FormData sets its own content type, including the boundary.
      const isFormData = body instanceof FormData;
      if (body !== undefined && !isFormData && !headers.has("Content-Type")) {
        headers.set("Content-Type", "application/json");
      }

      let request = new Request(buildUrl(config.baseUrl, path, query), {
        method,
        headers,
        body: body === undefined ? undefined : isFormData ? body : JSON.stringify(body),
        signal: controller.signal,
      });
      if (config.onRequest) request = await config.onRequest(request);

      const response = await fetch(request);
      const data = await readBody(response);
      if (!response.ok) {
        throw new ApiError({
          code: ApiErrorCode.Http,
          message: `${method} ${path} failed with status ${response.status}`,
          status: response.status,
          data,
        });
      }
      return data as T;
    } catch (cause) {
      if (cause instanceof ApiError) throw cause;
      if (timedOut) throw new ApiError({ code: ApiErrorCode.Timeout, message: "The request timed out", cause });
      if (controller.signal.aborted) {
        throw new ApiError({ code: ApiErrorCode.Aborted, message: "The request was cancelled", cause });
      }
      throw new ApiError({ code: ApiErrorCode.Network, message: "The request could not be completed", cause });
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener("abort", abort);
    }
  }

  async function send<T>(path: string, options: SendOptions): Promise<T> {
    try {
      return await run<T>(path, options);
    } catch (error) {
      config.onError?.(error as Error);
      throw error;
    }
  }

  return {
    get: (path, options) => send(path, { ...options, method: HttpMethod.Get }),
    post: (path, body, options) => send(path, { ...options, method: HttpMethod.Post, body }),
    put: (path, body, options) => send(path, { ...options, method: HttpMethod.Put, body }),
    patch: (path, body, options) => send(path, { ...options, method: HttpMethod.Patch, body }),
    delete: (path, options) => send(path, { ...options, method: HttpMethod.Delete }),
  };
}
