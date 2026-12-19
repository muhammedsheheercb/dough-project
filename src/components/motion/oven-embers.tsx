"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion-preference";

type Ember = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
  age: number;
  life: number;
};

const MAX_EMBERS = 38;
const EMBERS_PER_SECOND = 11;
const ANCHOR_REFRESH = 0.4;
const SPRITE_SIZE = 32;

const random = (min: number, max: number) => min + Math.random() * (max - min);

function createSprite() {
  const sprite = document.createElement("canvas");
  sprite.width = SPRITE_SIZE;
  sprite.height = SPRITE_SIZE;
  const context = sprite.getContext("2d");
  if (!context) return sprite;
  const glow = context.createRadialGradient(16, 16, 0, 16, 16, 16);
  glow.addColorStop(0, "rgba(255,226,160,1)");
  glow.addColorStop(0.25, "rgba(255,160,60,0.95)");
  glow.addColorStop(0.6, "rgba(255,90,20,0.35)");
  glow.addColorStop(1, "rgba(255,70,10,0)");
  context.fillStyle = glow;
  context.fillRect(0, 0, SPRITE_SIZE, SPRITE_SIZE);
  return sprite;
}

function createEmber(anchor: DOMRect): Ember {
  return {
    x: anchor.left + anchor.width * random(0.3, 0.7),
    y: anchor.top + anchor.height * random(0.3, 0.55),
    vx: random(-16, 16),
    vy: random(-70, -150),
    radius: random(1.6, 4.2),
    alpha: random(0.7, 1),
    phase: random(0, 6.28),
    age: 0,
    life: random(1.8, 3.6),
  };
}

/** Full-screen overlay where embers rise out of the oven on the page. */
export function OvenEmbers() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pathname = usePathname();

  // biome-ignore lint/correctness/useExhaustiveDependencies: each page has its own oven, so look it up again after navigation
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    const oven = document.querySelector("[data-oven]");
    if (!canvas || !context || !oven || prefersReducedMotion()) return;

    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const sprite = createSprite();
    const embers: Ember[] = [];
    let anchor: DOMRect | null = null;
    let ovenVisible = false;
    let refreshIn = 0;
    let pending = 0;
    let ratio = 1;
    let clock = 0;
    let last = 0;
    let frame = 0;

    const resize = () => {
      ratio = Math.min(window.devicePixelRatio || 1, coarse ? 1.5 : 2);
      canvas.width = Math.round(window.innerWidth * ratio);
      canvas.height = Math.round(window.innerHeight * ratio);
    };

    const spawn = (delta: number) => {
      refreshIn -= delta;
      if (refreshIn <= 0) {
        refreshIn = ANCHOR_REFRESH;
        anchor = ovenVisible ? oven.getBoundingClientRect() : null;
      }
      if (!anchor) return;
      pending += EMBERS_PER_SECOND * delta;
      while (pending >= 1) {
        pending -= 1;
        if (embers.length < MAX_EMBERS) embers.push(createEmber(anchor));
      }
    };

    const draw = (ember: Ember, delta: number) => {
      const drift =
        Math.sin(0.011 * ember.y + 1.25 * clock + ember.phase) +
        0.6 * Math.sin(0.027 * ember.y - 0.8 * clock);
      ember.vx = ember.vx * Math.exp(-0.5 * delta) + 22 * drift * delta;
      ember.vy = ember.vy * Math.exp(-0.45 * delta) - 12 * delta;
      ember.x += ember.vx * delta;
      ember.y += ember.vy * delta;

      const progress = ember.age / ember.life;
      const flicker = 0.65 + 0.35 * Math.sin(17 * clock + 5 * ember.phase);
      const alpha = ember.alpha * (1 - progress) * flicker;
      if (alpha < 0.01) return;
      const size = ember.radius * (1.6 - 0.7 * progress);
      context.globalAlpha = Math.min(1, alpha);
      context.drawImage(
        sprite,
        ember.x - 2 * size,
        ember.y - 2 * size,
        4 * size,
        4 * size,
      );
    };

    const tick = (now: number) => {
      const elapsed = (now - last) / 1000;
      if (coarse && elapsed < 1 / 32) {
        frame = requestAnimationFrame(tick);
        return;
      }
      last = now;
      const delta = Math.min(elapsed, 0.05);
      clock += delta;
      spawn(delta);

      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.globalCompositeOperation = "lighter";
      for (let i = embers.length - 1; i >= 0; i--) {
        const ember = embers[i];
        if (!ember) continue;
        ember.age += delta;
        if (ember.age >= ember.life) embers.splice(i, 1);
        else draw(ember, delta);
      }

      // Sleep once the oven is gone and the last ember has burnt out.
      const active = ovenVisible || embers.length > 0;
      frame = active ? requestAnimationFrame(tick) : 0;
    };

    const start = () => {
      if (frame || document.hidden) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    const observer = new IntersectionObserver(([entry]) => {
      ovenVisible = entry?.isIntersecting ?? false;
      if (ovenVisible) start();
    });

    resize();
    observer.observe(oven);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      stop();
      observer.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [pathname]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[5] size-full"
    />
  );
}
