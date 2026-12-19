"use client";

import { type CSSProperties, useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion-preference";

const FIRE_SRC = "/video/oven-fire.mp4";

/** Where the oven mouth sits in the photo, in percent. */
const MOUTH: CSSProperties = {
  left: "49%",
  top: "66.8%",
  width: "19%",
  height: "8.5%",
};

/** Part of the video frame that shows through the mouth, as fractions. */
const CROP = { x: 0.51, y: 0.21, width: 0.336, height: 0.34 };
const VIDEO_STYLE: CSSProperties = {
  width: `${100 / CROP.width}%`,
  height: `${100 / CROP.height}%`,
  left: `${(-CROP.x / CROP.width) * 100}%`,
  top: `${(-CROP.y / CROP.height) * 100}%`,
};

const FADE = 0.1;
const smoothstep = (value: number) => value * value * (3 - 2 * value);

/** Opacity of the lead video: faded out around its loop point. */
function leadOpacity(progress: number) {
  if (progress < FADE) return smoothstep(progress / FADE);
  if (progress > 1 - FADE) return smoothstep((1 - progress) / FADE);
  return 1;
}

type OvenFireProps = { live: boolean; onLive: () => void };

/**
 * Two copies of the fire video, half a loop apart and cross-faded so the loop
 * has no visible seam. Also drives `--flick`, the glow flicker.
 */
export function OvenFire({ live, onLive }: OvenFireProps) {
  const clipRef = useRef<HTMLDivElement>(null);
  const leadRef = useRef<HTMLVideoElement>(null);
  const followRef = useRef<HTMLVideoElement>(null);
  const onLiveRef = useRef(onLive);

  useEffect(() => {
    onLiveRef.current = onLive;
  }, [onLive]);

  useEffect(() => {
    const clip = clipRef.current;
    const lead = leadRef.current;
    const follow = followRef.current;
    if (!clip || !lead || !follow || prefersReducedMotion()) return;

    const section = clip.closest("section");
    const listeners = new AbortController();
    const once = { once: true, signal: listeners.signal };
    let loaded = false;
    let visible = false;
    let frame = 0;
    let flick = 0.8;
    let flickTarget = 0.8;
    let nextFlick = 0;

    const play = () => {
      lead.play().catch(() => {});
      if (follow.src) follow.play().catch(() => {});
    };
    const pause = () => {
      lead.pause();
      follow.pause();
    };

    const load = () => {
      if (loaded) return;
      loaded = true;
      const loadFollow = () => {
        follow.src = FIRE_SRC;
        follow.load();
        follow.addEventListener(
          "loadedmetadata",
          () => {
            follow.currentTime = lead.duration / 2;
            if (visible) follow.play().catch(() => {});
          },
          once,
        );
      };
      lead.addEventListener("canplaythrough", loadFollow, once);
      lead.addEventListener("playing", () => onLiveRef.current(), once);
      lead.src = FIRE_SRC;
      lead.load();
    };

    const tick = (now: number) => {
      if (!visible) {
        frame = 0;
        return;
      }
      frame = requestAnimationFrame(tick);
      if (lead.duration > 0) {
        const opacity = leadOpacity(lead.currentTime / lead.duration);
        lead.style.opacity = opacity.toFixed(3);
        follow.style.opacity = (1 - opacity).toFixed(3);
      }
      if (now > nextFlick) {
        flickTarget = 0.6 + 0.4 * Math.random();
        nextFlick = now + 80 + 240 * Math.random();
      }
      flick += (flickTarget - flick) * 0.2;
      section?.style.setProperty("--flick", flick.toFixed(3));
    };

    const preloader = new IntersectionObserver(
      ([entry]) => entry?.isIntersecting && load(),
      { rootMargin: "600px 0px" },
    );
    const player = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      if (!visible) {
        pause();
        return;
      }
      load();
      play();
      if (!frame) frame = requestAnimationFrame(tick);
    });
    const onVisibility = () => {
      if (document.hidden) pause();
      else if (visible) play();
    };

    preloader.observe(clip);
    player.observe(clip);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      listeners.abort();
      preloader.disconnect();
      player.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      cancelAnimationFrame(frame);
      pause();
    };
  }, []);

  return (
    <div
      ref={clipRef}
      aria-hidden
      className="oven-fire-clip"
      data-live={live ? "" : undefined}
      style={MOUTH}
    >
      <video
        ref={leadRef}
        muted
        loop
        playsInline
        preload="none"
        disablePictureInPicture
        style={VIDEO_STYLE}
      />
      <video
        ref={followRef}
        muted
        loop
        playsInline
        preload="none"
        disablePictureInPicture
        style={{ ...VIDEO_STYLE, opacity: 0 }}
      />
    </div>
  );
}
