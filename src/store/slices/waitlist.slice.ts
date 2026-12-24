import { waitlistService } from "@/services";
import type { SliceCreator, WaitlistSlice } from "@/types";

export const createWaitlistSlice: SliceCreator<WaitlistSlice> = (_set, get) => ({
  joinWaitlist: (payload) =>
    get().trackRequest(payload.source, () => waitlistService.join(payload), "Thank you. We have your details."),
});
