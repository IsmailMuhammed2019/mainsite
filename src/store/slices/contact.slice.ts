import { contactService } from "@/services";
import type { ContactSlice, SliceCreator } from "@/types";

export const createContactSlice: SliceCreator<ContactSlice> = (_set, get) => ({
  sendMessage: (payload) =>
    get().trackRequest(payload.source, () => contactService.send(payload), "Thank you. Your message has been sent."),
});
