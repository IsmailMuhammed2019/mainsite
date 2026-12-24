import type { RequestMap } from "../aliases";
import type { FormId, RequestStatus } from "../enums";
import type { ContactPayload, WaitlistPayload } from "./api";

export interface RequestState {
  status: RequestStatus;
  message: string;
}

/** Tracks the progress of every form request, keyed by form. */
export interface RequestSlice {
  requests: RequestMap;
  /** Runs a request and records its progress. Resolves to true when it succeeded. */
  trackRequest: (formId: FormId, request: () => Promise<unknown>, successMessage: string) => Promise<boolean>;
  clearRequest: (formId: FormId) => void;
}

export interface ContactSlice {
  sendMessage: (payload: ContactPayload) => Promise<boolean>;
}

export interface WaitlistSlice {
  joinWaitlist: (payload: WaitlistPayload) => Promise<boolean>;
}

/** Whether the visitor has paused decorative motion. */
export interface MotionSlice {
  isMotionPaused: boolean;
  toggleMotion: () => void;
}
