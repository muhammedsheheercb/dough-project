import type { DayKey, OpeningHours, Restaurant } from "@/content/restaurant";

const DAYS: readonly { key: DayKey; short: string; long: string }[] = [
  { key: "mon", short: "Mon", long: "Monday" },
  { key: "tue", short: "Tue", long: "Tuesday" },
  { key: "wed", short: "Wed", long: "Wednesday" },
  { key: "thu", short: "Thu", long: "Thursday" },
  { key: "fri", short: "Fri", long: "Friday" },
  { key: "sat", short: "Sat", long: "Saturday" },
  { key: "sun", short: "Sun", long: "Sunday" },
];

const DAY_MINUTES = 24 * 60;

function toMinutes(time: string) {
  const [hours = 0, minutes = 0] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

/** "22:00" -> "10 pm", "09:30" -> "9:30 am" */
function formatTime(time: string) {
  const total = toMinutes(time);
  const hours = Math.floor(total / 60) % 24;
  const minutes = total % 60;
  const suffix = minutes ? `:${String(minutes).padStart(2, "0")}` : "";
  return `${hours % 12 || 12}${suffix} ${hours >= 12 ? "pm" : "am"}`;
}

/** Opening range in minutes; closing after midnight runs past 24h. */
function toRange({ open, close, closed }: OpeningHours) {
  if (closed) return null;
  const start = toMinutes(open);
  const end = toMinutes(close);
  return { start, end: end <= start ? end + DAY_MINUTES : end };
}

function dayAt(index: number) {
  return DAYS[((index % 7) + 7) % 7] as (typeof DAYS)[number];
}

function localTime(now: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const read = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";
  return {
    day: read("weekday").toLowerCase().slice(0, 3) as DayKey,
    minutes: Number(read("hour")) * 60 + Number(read("minute")),
  };
}

export function getToday(now: Date, restaurant: Restaurant) {
  return localTime(now, restaurant.timezone).day;
}

export function getWeek({ openingHours }: Restaurant) {
  return DAYS.map((day) => {
    const hours = openingHours[day.key];
    return {
      ...day,
      text: hours.closed
        ? "Closed"
        : `${formatTime(hours.open)} – ${formatTime(hours.close)}`,
    };
  });
}

export function getOpenStatus(now: Date, restaurant: Restaurant) {
  const { openingHours, timezone } = restaurant;
  const { day, minutes } = localTime(now, timezone);
  const index = DAYS.findIndex(({ key }) => key === day);

  const yesterday = openingHours[dayAt(index - 1).key];
  const lateRange = toRange(yesterday);
  if (lateRange && minutes < lateRange.end - DAY_MINUTES) {
    return {
      open: true,
      label: `Open now · until ${formatTime(yesterday.close)}`,
    };
  }

  const today = openingHours[day];
  const range = toRange(today);
  if (range && minutes >= range.start && minutes < range.end) {
    return { open: true, label: `Open now · until ${formatTime(today.close)}` };
  }
  if (range && minutes < range.start) {
    return {
      open: false,
      label: `Closed · opens today at ${formatTime(today.open)}`,
    };
  }

  for (let offset = 1; offset <= 7; offset++) {
    const next = dayAt(index + offset);
    const hours = openingHours[next.key];
    if (hours.closed) continue;
    const when = offset === 1 ? "tomorrow" : next.short;
    return {
      open: false,
      label: `Closed · opens ${when} at ${formatTime(hours.open)}`,
    };
  }
  return { open: false, label: "Closed" };
}
