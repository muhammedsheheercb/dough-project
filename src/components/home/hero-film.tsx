"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion-preference";

type HeroFilmProps = { src: string; poster: string };

/** Background film that only plays while it is on screen. */
export function HeroFilm({ src, poster }: HeroFilmProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (prefersReducedMotion()) {
      video.pause();
      video.removeAttribute("autoplay");
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <div aria-hidden className="v3-hero-film">
      <video
        ref={videoRef}
        muted
        autoPlay
        loop
        playsInline
        preload="metadata"
        disablePictureInPicture
        poster={poster}
      >
        <source src={src} type="video/mp4" />
      </video>
    </div>
  );
}
