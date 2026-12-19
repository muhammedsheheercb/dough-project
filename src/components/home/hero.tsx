import Image from "next/image";
import type { CSSProperties } from "react";
import { preload } from "react-dom";
import { Button } from "@/components/ui/button";
import { OpenChip } from "@/components/ui/open-chip";
import { ROUTES } from "@/lib/routes";
import { HeroFilm } from "./hero-film";

const POSTER = "/video/hero-poster.jpg";

const riseAfter = (delay: string) => ({ "--d": delay }) as CSSProperties;

export function Hero() {
  preload(POSTER, { as: "image", fetchPriority: "high" });

  return (
    <section id="home" className="v3-hero" aria-label="Dough Project, Sale">
      <HeroFilm src="/video/hero.mp4" poster={POSTER} />
      <div aria-hidden className="v3-hero-shade" />
      <div className="v3-hero-foot">
        <div className="v3-hero-brand">
          <h1 className="sr-only">Dough Project, Sale</h1>
          <p className="v3-label v3-hero-kinds rise" style={riseAfter("0.15s")}>
            Pizzas · Garlic Bread · Fatayer · Doner · Sale
          </p>
          <div className="v3-hero-actions rise" style={riseAfter("0.2s")}>
            <Button asChild variant="cream">
              <a href={ROUTES.order}>Order online</a>
            </Button>
            <Button asChild variant="line">
              <a href={ROUTES.menu}>Menu</a>
            </Button>
          </div>
          <div className="rise mt-3" style={riseAfter("0.3s")}>
            <OpenChip className="v3-hero-open" />
          </div>
        </div>
      </div>
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        className="v3-seam-back"
      >
        <defs>
          <linearGradient id="seam-back" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#a92216" />
            <stop offset="0.45" stopColor="#bd281c" />
            <stop offset="1" stopColor="#c42a1e" />
          </linearGradient>
        </defs>
        <path
          d="M0 150C220 170 420 150 600 118C780 86 880 40 1040 30C1200 20 1330 44 1440 60V200H0Z"
          fill="url(#seam-back)"
        />
      </svg>
      <div className="v3-seam-logo rise" style={riseAfter("0.4s")}>
        <div className="v3-seam-arch v3-glow">
          <Image
            src="/brand/logo-card"
            width={800}
            height={1156}
            sizes="(min-width: 768px) 270px, 36vw"
            alt="Dough Project logo"
            preload
          />
        </div>
      </div>
    </section>
  );
}
