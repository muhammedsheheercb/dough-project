"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion-preference";

type Puff = { x: number; y: number; age: number; life: number; size: number };

const SPRITE_SIZE = 32;
const PUFFS_PER_SECOND = 260;
/** Frames simulated up front so the plume is already full when first seen. */
const WARM_UP_FRAMES = 160;

function createSprite() {
  const sprite = document.createElement("canvas");
  sprite.width = SPRITE_SIZE;
  sprite.height = SPRITE_SIZE;
  const context = sprite.getContext("2d");
  if (!context) return sprite;
  const puff = context.createRadialGradient(16, 16, 0, 16, 16, 16);
  puff.addColorStop(0, "rgba(238,236,240,1)");
  puff.addColorStop(0.35, "rgba(225,224,230,0.55)");
  puff.addColorStop(1, "rgba(210,210,220,0)");
  context.fillStyle = puff;
  context.fillRect(0, 0, SPRITE_SIZE, SPRITE_SIZE);
  return sprite;
}

/** Repeatable random numbers, so the plume looks the same on every visit. */
function createRandom(seed: number) {
  let state = seed;
  return () => {
    state = (16807 * state) % 0x7fffffff;
    return state / 0x7fffffff;
  };
}

/** Smoke plume rising from the chimney, carried by a swirling flow field. */
export function OvenSmoke() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context || prefersReducedMotion()) return;

    const sprite = createSprite();
    const random = createRandom(7);
    const puffs: Puff[] = [];
    let width = 0;
    let height = 0;
    let ratio = 1;
    let pending = 0;
    let clock = 0;
    let last = 0;
    let frame = 0;
    let running = false;

    const resize = () => {
      ratio = Math.min(2, window.devicePixelRatio || 1);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
    };

    const flow = (x: number, y: number) => {
      const u = x / width;
      const v = (y + clock * height * 0.16) / height;
      return (
        Math.sin(7.1 * u + 0.35 * clock) * Math.cos(6.3 * v - 0.2 * clock) +
        Math.sin(13.7 * u - 0.5 * clock + 1.3) *
          Math.cos(11.9 * v + 0.27 * clock + 0.7) *
          0.45 +
        Math.sin(23.3 * u + 0.8 * clock + 2.1) *
          Math.cos(21.1 * v - 0.6 * clock + 1.9) *
          0.18
      );
    };

    const simulate = (delta: number) => {
      clock += delta;
      const gust =
        0.8 + 0.25 * Math.sin(1.3 * clock) + 0.15 * Math.sin(3.1 * clock);
      pending += PUFFS_PER_SECOND * gust * delta;
      while (pending >= 1) {
        pending -= 1;
        puffs.push({
          x: width / 2 + (random() - 0.5) * width * 0.012,
          y: height - 1,
          age: 0,
          life: 4 + 2.2 * random(),
          size: 1.2 + 1.3 * random(),
        });
      }

      for (let i = puffs.length - 1; i >= 0; i--) {
        const puff = puffs[i];
        if (!puff) continue;
        puff.age += delta;
        if (puff.age >= puff.life || puff.y < -10) {
          puffs.splice(i, 1);
          continue;
        }
        const { x, y } = puff;
        const rise = 1 - y / height;
        const swirl = Math.min(1, Math.max(0, (rise - 0.03) / 0.45));
        const curlX =
          ((flow(x, y + 2) - flow(x, y - 2)) / 4) * swirl * height * 4.5;
        const curlY =
          (-(flow(x + 2, y) - flow(x - 2, y)) / 4) * swirl * width * 2.2;
        const lift = 0.2 * height * (1 - 0.55 * rise);
        const wind = 0.03 * width * rise;
        const jitter = 0.11 * width * rise * rise;
        puff.x += (curlX + wind + (random() - 0.5) * jitter * 2) * delta;
        puff.y += (curlY - lift + (random() - 0.5) * jitter) * delta;
      }
    };

    const tick = (now: number) => {
      const delta = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
      last = now;
      simulate(delta);

      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.globalCompositeOperation = "source-over";
      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = "lighter";
      for (const { x, y, age, life, size } of puffs) {
        const progress = age / life;
        const alpha =
          Math.min(1, progress / 0.06) *
          (1 - progress) ** 1.4 *
          (0.13 - 0.05 * (1 - y / height));
        if (alpha <= 0.003) continue;
        const radius = size * (1.6 + 9 * progress);
        context.globalAlpha = alpha;
        context.drawImage(
          sprite,
          x - radius,
          y - radius,
          2 * radius,
          2 * radius,
        );
      }
      context.globalAlpha = 1;
      frame = running ? requestAnimationFrame(tick) : 0;
    };

    const visibility = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting && !running) {
        running = true;
        last = 0;
        if (puffs.length === 0) {
          for (let i = 0; i < WARM_UP_FRAMES; i++) simulate(1 / 30);
        }
        frame = requestAnimationFrame(tick);
      } else if (!entry?.isIntersecting && running) {
        running = false;
        cancelAnimationFrame(frame);
      }
    });
    const resizer = new ResizeObserver(resize);

    resize();
    visibility.observe(canvas);
    resizer.observe(canvas);
    return () => {
      running = false;
      cancelAnimationFrame(frame);
      visibility.disconnect();
      resizer.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className="oven-smoke" />;
}
