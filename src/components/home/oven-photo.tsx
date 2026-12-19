"use client";

import Image from "next/image";
import {
  type CSSProperties,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { OvenFire } from "./oven-fire";
import { OvenSmoke } from "./oven-smoke";

const SPARKS = [0, 1, 2, 3, 4, 5, 6];
const SIZES = "(min-width: 768px) 560px, 92vw";

/** The oven: photo, live fire, chimney smoke and sparks. */
export function OvenPhoto({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [offscreen, setOffscreen] = useState(false);
  const [burning, setBurning] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => setOffscreen(!entry?.isIntersecting),
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="oven oven-photo oven-dome v3-oven-object"
      data-pause
      data-offscreen={offscreen ? "" : undefined}
    >
      <div aria-hidden className="oven-chimney">
        <OvenSmoke />
        {SPARKS.map((index) => (
          <b
            key={index}
            className="oven-spark"
            style={{ "--i": index } as CSSProperties}
          />
        ))}
      </div>
      <Image
        className="oven-photo-img"
        src="/brand/oven-dome"
        width={1200}
        height={1527}
        sizes={SIZES}
        alt="A red-domed pizza oven with a brick arch and a steel flue, logs burning inside"
      />
      <Image
        aria-hidden
        className="oven-photo-img oven-photo-still"
        src="/brand/oven-dome-flame"
        width={1200}
        height={1527}
        sizes={SIZES}
        alt=""
        style={{ opacity: burning ? 0 : undefined }}
      />
      <div aria-hidden className="oven-photo-glow" />
      <OvenFire live={burning} onLive={() => setBurning(true)} />
      <span aria-hidden data-oven className="oven-photo-sparks" />
      {children}
    </div>
  );
}
