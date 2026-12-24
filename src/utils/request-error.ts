import { CONTACT_EMAIL } from "@/constants/site";
import { ApiErrorCode } from "@/types";

/** Turns a failure into words for the visitor. */
export function getRequestErrorMessage(code?: ApiErrorCode): string {
  switch (code) {
    case ApiErrorCode.NotConfigured:
      return `This form isn’t connected yet, so nothing was sent. Please email ${CONTACT_EMAIL} instead.`;
    case ApiErrorCode.Timeout:
    case ApiErrorCode.Network:
      return `We couldn’t reach our server. Check your connection and try again, or email ${CONTACT_EMAIL}.`;
    default:
      return `Something went wrong and we may not have received this. Please try again, or email ${CONTACT_EMAIL}.`;
  }
}
