"use client";

import { RESTAURANT } from "@/content/restaurant";
import { useNow } from "@/hooks/use-now";
import { getToday, getWeek } from "@/lib/opening-hours";

const WEEK = getWeek(RESTAURANT);

export function HoursList() {
  const now = useNow();
  const today = now && getToday(now, RESTAURANT);

  return (
    <ul className="v3-hours mt-2" aria-label="Opening hours">
      {WEEK.map(({ key, long, text }) => {
        const isToday = key === today;
        return (
          <li
            key={key}
            data-today={isToday ? "" : undefined}
            aria-current={isToday ? "date" : undefined}
          >
            <span className="v3-display text-[1.15rem]">
              {long}
              {isToday && (
                <span className="v3-label ml-3 text-[0.68rem] text-cream/70">
                  Today
                </span>
              )}
            </span>
            <span className="v3-label tabular-nums">{text}</span>
          </li>
        );
      })}
    </ul>
  );
}
