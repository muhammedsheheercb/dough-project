"use client";

import { RESTAURANT } from "@/content/restaurant";
import { useNow } from "@/hooks/use-now";
import { getOpenStatus } from "@/lib/opening-hours";
import { cn } from "@/lib/utils";

export function OpenChip({ className }: { className?: string }) {
  const now = useNow();
  const status = now && getOpenStatus(now, RESTAURANT);

  return (
    <p
      className={cn(
        "inline-flex min-h-8 items-center gap-2.5 text-[0.9375rem] font-medium",
        className,
      )}
      aria-live="polite"
    >
      {status && (
        <>
          <span
            aria-hidden
            className={cn(
              "size-2.5 rounded-full",
              status.open
                ? "bg-emerald-400 shadow-[0_0_0_4px_rgb(52_211_153/0.18)]"
                : "bg-muted",
            )}
          />
          <span>{status.label}</span>
        </>
      )}
    </p>
  );
}
