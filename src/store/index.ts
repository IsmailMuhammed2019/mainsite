import { create } from "zustand";
import { devtools } from "zustand/middleware";
import type { AppStore } from "@/types";
import { createContactSlice } from "./slices/contact.slice";
import { createMotionSlice } from "./slices/motion.slice";
import { createRequestSlice } from "./slices/request.slice";
import { createWaitlistSlice } from "./slices/waitlist.slice";

/**
 * One store built from slices. To add state: write a slice in ./slices,
 * add its interface to AppStore in src/types/aliases, and spread it below.
 */
export const useAppStore = create<AppStore>()(
  devtools(
    (...args) => ({
      ...createRequestSlice(...args),
      ...createContactSlice(...args),
      ...createWaitlistSlice(...args),
      ...createMotionSlice(...args),
    }),
    { name: "qsd", enabled: process.env.NODE_ENV === "development" },
  ),
);
