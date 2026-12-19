"use client";

import { useMotionValue, useScroll, useTransform } from "framer-motion";
import * as m from "framer-motion/m";
import { type ReactNode, useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion-preference";

type WalkScrollerProps = {
  id: string;
  labelledBy: string;
  backdrop: ReactNode;
  lastLabel: string;
  children: ReactNode;
};

/**
 * Pins its stage and turns vertical scroll into a sideways walk. The section
 * is made exactly as tall as the track is wide, so 1px down moves 1px across.
 */
export function WalkScroller({
  id,
  labelledBy,
  backdrop,
  lastLabel,
  children,
}: WalkScrollerProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const top = useMotionValue(0);
  const distance = useMotionValue(0);

  const progress = useTransform(() => {
    const travelled = scrollY.get() - top.get();
    return Math.min(1, Math.max(0, travelled / Math.max(1, distance.get())));
  });
  const transform = useTransform(
    () =>
      `translate3d(${(-distance.get() * progress.get()).toFixed(1)}px, 0, 0)`,
  );

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    if (prefersReducedMotion()) {
      section.setAttribute("data-still", "");
      return;
    }

    const measure = () => {
      const overflow = Math.max(0, track.scrollWidth - window.innerWidth);
      section.style.height = `${overflow + window.innerHeight}px`;
      distance.set(overflow);
      top.set(section.getBoundingClientRect().top + window.scrollY);
    };
    measure();
    // Watching the body catches layout changes above the section.
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    observer.observe(document.body);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [distance, top]);

  return (
    <section
      ref={sectionRef}
      id={id}
      className="v3-walk"
      aria-labelledby={labelledBy}
    >
      <div className="v3-walk-stage">
        {backdrop}
        <m.div ref={trackRef} className="v3-walk-track" style={{ transform }}>
          {children}
        </m.div>
        <div aria-hidden className="v3-walk-progress">
          <span className="v3-label">01</span>
          <span className="v3-walk-line">
            <m.i style={{ scaleX: progress, originX: 0 }} />
          </span>
          <span className="v3-label">{lastLabel}</span>
        </div>
      </div>
    </section>
  );
}
