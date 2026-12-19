"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion-preference";

/** Pivot and bulb positions as fractions of the rail image. */
const CORDS = [
  { pivot: [0.1656, 0.4007], bulb: [0.1828, 0.8318], length: 0.4311 },
  { pivot: [0.3312, 0.4007], bulb: [0.3356, 0.6925], length: 0.2918 },
  { pivot: [0.3594, 0.4007], bulb: [0.3993, 0.8186], length: 0.418 },
  { pivot: [0.5437, 0.4007], bulb: [0.5459, 0.6688], length: 0.2681 },
  { pivot: [0.6344, 0.4007], bulb: [0.645, 0.8362], length: 0.4355 },
  { pivot: [0.7719, 0.4007], bulb: [0.799, 0.6812], length: 0.2806 },
] as const;

const MAX_ANGLE = 16;
const MAX_PUSH = 320;

const clamp = (value: number, limit: number) =>
  Math.max(-limit, Math.min(limit, value));

const percent = (fraction: number) => `${fraction * 100}%`;

/** Each cord is a damped pendulum; shorter cords swing faster. */
function createPendulums() {
  return CORDS.map(({ length }, index) => ({
    angle: 0,
    velocity: 0,
    frequency: 2.6 + (0.44 - length) * 9,
    phase: 1.7 * index,
    idle: 0.5 + ((37 * index) % 5) * 0.08,
    response: 0.8 + (index % 3) * 0.15,
  }));
}

/** Hanging bulbs that sway gently and swing when the page is scrolled. */
export function LampRail() {
  const railRef = useRef<HTMLDivElement>(null);
  const cordRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail || prefersReducedMotion()) return;

    const pendulums = createPendulums();
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    let frame = 0;
    let visible = false;
    let last = 0;
    let lastScroll = 0;
    let lastSpeed = 0;
    let acceleration = 0;

    const tick = (now: number) => {
      frame = 0;
      if (!visible) return;
      frame = requestAnimationFrame(tick);
      if (coarse && last && now - last < 30) return;

      const delta = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
      last = now;
      const scroll = window.scrollY;
      const speed = (scroll - lastScroll) / delta;
      lastScroll = scroll;
      acceleration += ((speed - lastSpeed) / delta - acceleration) * 0.25;
      lastSpeed = speed;
      const push = clamp(-0.01 * acceleration, MAX_PUSH);

      pendulums.forEach((cord, index) => {
        const stiffness = cord.frequency ** 2;
        const sway =
          Math.sin((now / 1000) * cord.frequency * 0.33 + cord.phase) *
          cord.idle *
          stiffness *
          0.1;
        const force =
          -stiffness * cord.angle -
          0.18 * cord.frequency * cord.velocity +
          push * cord.response +
          sway;
        cord.velocity += force * delta;
        cord.angle = clamp(cord.angle + cord.velocity * delta, MAX_ANGLE);
        const element = cordRefs.current[index];
        if (element) {
          element.style.transform = `rotate(${cord.angle.toFixed(2)}deg)`;
        }
      });
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      if (!visible || frame) return;
      last = 0;
      lastScroll = window.scrollY;
      lastSpeed = 0;
      acceleration = 0;
      frame = requestAnimationFrame(tick);
    });
    observer.observe(rail);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={railRef} aria-hidden className="room-light">
      <div className="room-light-pool" />
      <Image
        className="room-light-img"
        src="/brand/lamp-base.webp"
        width={640}
        height={589}
        alt=""
        unoptimized
      />
      {CORDS.map(({ pivot, bulb }, index) => (
        <div
          key={pivot[0]}
          ref={(element) => {
            cordRefs.current[index] = element;
          }}
          className="room-cord"
          style={{
            transformOrigin: `${percent(pivot[0])} ${percent(pivot[1])}`,
          }}
        >
          <Image
            className="room-light-img"
            src={`/brand/lamp-cord-${index}.webp`}
            width={640}
            height={589}
            alt=""
            unoptimized
          />
          <span
            className="room-bulb"
            style={{
              left: percent(bulb[0]),
              top: percent(bulb[1]),
              animationDelay: `${-0.7 * index}s`,
            }}
          />
        </div>
      ))}
    </div>
  );
}
