import { ApiError } from "@/services";
import { RequestStatus } from "@/types";
import type { RequestSlice, RequestState, SliceCreator } from "@/types";
import { getRequestErrorMessage } from "@/utils/request-error";

export const createRequestSlice: SliceCreator<RequestSlice> = (set, get) => ({
  requests: {},

  trackRequest: async (formId, request, successMessage) => {
    if (get().requests[formId]?.status === RequestStatus.Loading) return false;

    const record = (state: RequestState) =>
      set(({ requests }) => ({ requests: { ...requests, [formId]: state } }), false, `request/${formId}/${state.status}`);
    // The visitor may have left the page, which clears the entry.
    const isCurrent = () => get().requests[formId] !== undefined;

    record({ status: RequestStatus.Loading, message: "Sending" });
    try {
      await request();
      if (isCurrent()) record({ status: RequestStatus.Success, message: successMessage });
      return true;
    } catch (error) {
      const code = error instanceof ApiError ? error.code : undefined;
      if (isCurrent()) record({ status: RequestStatus.Error, message: getRequestErrorMessage(code) });
      return false;
    }
  },

  clearRequest: (formId) =>
    set(({ requests }) => ({ requests: { ...requests, [formId]: undefined } }), false, `request/${formId}/clear`),
});
