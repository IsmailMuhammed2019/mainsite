import { contactService } from "@/services";
import type { ContactSlice, SliceCreator } from "@/types";

export const createContactSlice: SliceCreator<ContactSlice> = (_set, get) => ({
  sendMessage: (payload) =>
    get().trackRequest(payload.source, () => contactService.send(payload), "Your message has been sent. We’ll reply by email."),
});
