export enum HttpMethod {
  Get = "GET",
  Post = "POST",
  Put = "PUT",
  Patch = "PATCH",
  Delete = "DELETE",
}

export enum ApiErrorCode {
  NotConfigured = "NOT_CONFIGURED",
  Network = "NETWORK",
  Timeout = "TIMEOUT",
  Aborted = "ABORTED",
  Http = "HTTP",
  InvalidResponse = "INVALID_RESPONSE",
}

export enum RequestStatus {
  Idle = "idle",
  Loading = "loading",
  Success = "success",
  Error = "error",
}
