"use client";

import { OpenChip } from "@/components/ui/open-chip";
import { RESTAURANT } from "@/content/restaurant";
import { useNow } from "@/hooks/use-now";
import { getToday, getWeek } from "@/lib/opening-hours";
import { ROUTES } from "@/lib/routes";

export function FooterToday() {
  const now = useNow();
  const today = now && getToday(now, RESTAURANT);
  const hours = getWeek(RESTAURANT).find(({ key }) => key === today);

  return (
    <div>
      <p className="v3-label text-cream/55">Today</p>
      <p className="v3-display mt-2 min-h-[2.4rem] text-[2rem] leading-none tabular-nums">
        {hours?.text}
      </p>
      <OpenChip className="v3-label mt-2 !text-[0.78rem]" />
      <a
        href={ROUTES.visit}
        className="v3-label mt-3 block w-fit underline underline-offset-4"
      >
        All opening hours
      </a>
    </div>
  );
}
