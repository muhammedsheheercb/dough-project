/**
 * Menu and ordering are out of scope: these paths have no page, so Next.js
 * answers them with `not-found.tsx` and a real 404 status.
 */
export const ROUTES = {
  home: "/",
  visit: "/#visit",
  menu: "/menu",
  order: "/order-online",
} as const;
