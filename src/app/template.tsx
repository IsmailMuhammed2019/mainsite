import { ViewTransition } from "react";
import type { WithChildren } from "@/types";

/** Remounts on every page change, so the old page fades out and the new one arrives. */
export default function Template({ children }: WithChildren) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      {children}
    </ViewTransition>
  );
}
