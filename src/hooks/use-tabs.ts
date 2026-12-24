"use client";

import { useId, useState } from "react";
import type { KeyboardEvent } from "react";

const MOVES: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

/** State, ids and keyboard support for a set of tabs. */
export function useTabs(count: number) {
  const [active, setActive] = useState(0);
  const id = useId();
  const move = (step: number) => setActive((current) => (current + step + count) % count);

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    const step = MOVES[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (active + step + count) % count;
    setActive(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  }

  return {
    active,
    select: setActive,
    move,
    getTabProps: (index: number) => ({
      id: `${id}-tab-${index}`,
      role: "tab",
      type: "button" as const,
      "aria-selected": index === active,
      "aria-controls": `${id}-panel-${index}`,
      tabIndex: index === active ? 0 : -1,
      onClick: () => setActive(index),
      onKeyDown,
    }),
    getPanelProps: (index: number) => ({
      id: `${id}-panel-${index}`,
      role: "tabpanel",
      "aria-labelledby": `${id}-tab-${index}`,
    }),
  };
}
