import type { ApiErrorCode, ApiErrorDetails } from "@/types";

/** Every failed request rejects with this, whatever went wrong. */
export class ApiError extends Error {
  readonly code: ApiErrorCode;
  readonly status?: number;
  readonly data?: unknown;

  constructor({ code, message, status, data, cause }: ApiErrorDetails) {
    super(message, { cause });
    this.name = "ApiError";
    this.code = code;
    this.status = status;
    this.data = data;
  }
}
