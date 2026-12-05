"use client";

import { Clock } from "lucide-react";
import { useMemo, useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 15_000);
  return () => window.clearInterval(id);
}

/**
 * Live local time in the owner's time zone — handy for international
 * contacts deciding whether it's a good moment to call. Rendered only on the
 * client (server snapshot is `null`) so the static shell never mismatches.
 */
export function LocalTime({ timeZone, place }: { timeZone: string; place: string }) {
  const formatter = useMemo(
    () =>
      new Intl.DateTimeFormat("en-US", {
        hour: "numeric",
        minute: "2-digit",
        timeZone,
      }),
    [timeZone],
  );

  const time = useSyncExternalStore(
    subscribe,
    () => formatter.format(Date.now()),
    () => null,
  );

  return (
    <p
      className="flex items-center gap-2 font-mono text-xs text-muted-foreground"
      aria-live="off"
    >
      <Clock className="size-3.5 text-subtle-foreground" aria-hidden />
      <span className="sr-only">Local time in {place}: </span>
      <span
        className={time ? "transition-opacity duration-500" : "opacity-0"}
        suppressHydrationWarning
      >
        {time ?? "00:00 AM"}
      </span>
      <span className="text-subtle-foreground" aria-hidden>
        in {place}
      </span>
    </p>
  );
}
