"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion-preference";

/** Runs Lenis on the page scroller. Renders nothing. */
export function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const lastPathname = useRef(pathname);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true });
    lenisRef.current = lenis;
    // Lenis measures anchor targets from its own scroll position, which goes
    // stale after a native jump. Sync it before its click handler runs.
    const sync = () => lenis.reset();
    window.addEventListener("click", sync, { capture: true });
    return () => {
      window.removeEventListener("click", sync, { capture: true });
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Drop leftover momentum so it cannot scroll the next page.
  useEffect(() => {
    if (lastPathname.current === pathname) return;
    lastPathname.current = pathname;
    lenisRef.current?.reset();
  }, [pathname]);

  return null;
}
