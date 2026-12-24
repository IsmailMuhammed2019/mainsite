import type { ContactPayload } from "@/types";
import { ENDPOINTS } from "./endpoints";
import { httpClient } from "./http";

export const contactService = {
  send: (payload: ContactPayload) => httpClient.post<unknown>(ENDPOINTS.contact, payload),
};
