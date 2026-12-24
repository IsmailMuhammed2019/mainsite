import type { WaitlistPayload } from "@/types";
import { ENDPOINTS } from "./endpoints";
import { httpClient } from "./http";

export const waitlistService = {
  join: (payload: WaitlistPayload) => httpClient.post<unknown>(ENDPOINTS.waitlist, payload),
};
