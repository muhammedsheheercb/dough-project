"use client";

import { usePathname } from "next/navigation";
import { Link } from "next-view-transitions";
import { useEffect, useState } from "react";
import { CrownMark } from "@/components/ui/crown-mark";
import { RESTAURANT } from "@/content/restaurant";
import { useNow } from "@/hooks/use-now";
import { getOpenStatus } from "@/lib/opening-hours";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";

const TIGHTEN_AFTER = 0.55;

/** True once the hero is scrolled past, and always on pages without a hero. */
function useTightNav() {
  const isHome = usePathname() === ROUTES.home;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () =>
      setScrolled(window.scrollY > TIGHTEN_AFTER * window.innerHeight);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return scrolled || !isHome;
}

function NavStatus() {
  const now = useNow();
  if (!now) return null;
  const { open, label } = getOpenStatus(now, RESTAURANT);
  const text = open
    ? label.replace("Open now", "Open")
    : label.replace(/^Closed · opens (today at )?/, "Opens ");

  return (
    <p className="v3-pill-status" aria-live="polite">
      <span aria-hidden className={cn("v3-dot", open && "is-open")} />
      {text}
    </p>
  );
}

export function SiteNav() {
  const tight = useTightNav();

  return (
    <header className="v3-nav" data-tight={tight ? "" : undefined}>
      <nav aria-label="Main" className="v3-pill">
        <Link
          href={ROUTES.home}
          className="v3-pill-logo"
          aria-label="Dough Project, home"
        >
          <CrownMark className="h-6" />
          <span className="v3-pill-name">Dough Project</span>
        </Link>
        <ul className="v3-pill-links">
          <li>
            <Link href={ROUTES.home} className="is-on">
              Home
            </Link>
          </li>
          <li>
            <a href={ROUTES.menu}>Menu</a>
          </li>
          <li>
            <a href={ROUTES.visit}>Visit</a>
          </li>
        </ul>
        <NavStatus />
        <a href={ROUTES.menu} className="v3-pill-icon sm:hidden">
          <span className="sr-only">Menu</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 7h14M5 12h14M5 17h9" />
          </svg>
        </a>
        <a href={ROUTES.order} className="v3-pill-cta">
          Order<span className="hidden sm:inline">&nbsp;online</span>
        </a>
      </nav>
    </header>
  );
}
