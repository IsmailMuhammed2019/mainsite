import { env } from "@/config/env";
import { createHttpClient } from "./create-http-client";

export { ApiError } from "./api-error";
export { createHttpClient };

/** Shared instance for the main API. */
export const httpClient = createHttpClient({ baseUrl: env.apiBaseUrl });
