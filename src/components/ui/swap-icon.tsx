"use client";

import { AnimatePresence, m } from "motion/react";

/** Cross-fades between two icons, e.g. Share → Check after copying. */
export function SwapIcon({
  active,
  idle,
  done,
}: {
  active: boolean;
  idle: React.ReactNode;
  done: React.ReactNode;
}) {
  return (
    <span className="relative inline-flex size-[18px] items-center justify-center" aria-hidden>
      <AnimatePresence mode="popLayout" initial={false}>
        <m.span
          key={active ? "done" : "idle"}
          className="inline-flex"
          initial={{ opacity: 0, scale: 0.6, filter: "blur(2px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, scale: 0.6, filter: "blur(2px)" }}
          transition={{ type: "spring", stiffness: 520, damping: 30 }}
        >
          {active ? done : idle}
        </m.span>
      </AnimatePresence>
    </span>
  );
}
