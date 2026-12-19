export type DayKey = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";

export type OpeningHours = { closed: boolean; open: string; close: string };

export type Restaurant = {
  name: string;
  timezone: string;
  address: string;
  openingHours: Record<DayKey, OpeningHours>;
};

const NOON_TO_TEN: OpeningHours = {
  closed: false,
  open: "12:00",
  close: "22:00",
};

export const RESTAURANT: Restaurant = {
  name: "Dough Project",
  timezone: "Europe/London",
  address: "22 Northenden Road, Sale, M33 3BR",
  openingHours: {
    mon: NOON_TO_TEN,
    tue: NOON_TO_TEN,
    wed: NOON_TO_TEN,
    thu: NOON_TO_TEN,
    fri: NOON_TO_TEN,
    sat: NOON_TO_TEN,
    sun: NOON_TO_TEN,
  },
};

export const DIRECTIONS_URL = "https://maps.app.goo.gl/1yHWzS8L2scVhJyg8";
