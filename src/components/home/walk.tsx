import Image from "next/image";
import { WALK_STOPS } from "@/content/home";
import { ArchImage } from "./arch-image";
import { LampRail } from "./lamp-rail";
import { WalkScroller } from "./walk-scroller";

const pad = (value: number) => String(value).padStart(2, "0");

export function Walk() {
  return (
    <WalkScroller
      id="inside"
      labelledBy="inside-h"
      backdrop={<LampRail />}
      lastLabel={pad(WALK_STOPS.length)}
    >
      <header className="v3-walk-intro">
        <p className="v3-label v3-ruled text-[#f0b48a]">
          A walk through the shop
        </p>
        <h2
          id="inside-h"
          className="v3-display mt-5 text-[clamp(3.4rem,7vw,6.4rem)] leading-[0.95]"
        >
          Step
          <br />
          <em className="v3-warm">inside</em>
        </h2>
        <p className="mt-6 max-w-[30ch] text-[0.98rem] text-cream/70">
          Seven corners of one small shop, from the crown over the door to the
          counter where your order comes out.
        </p>
      </header>
      {WALK_STOPS.map((stop, index) => (
        <figure key={stop.title} className="v3-walk-item">
          {index > 0 && (
            <span aria-hidden className="v3-sconce">
              <Image
                src="/brand/wall-lamp"
                width={240}
                height={360}
                sizes="76px"
                alt=""
              />
            </span>
          )}
          <ArchImage
            src={stop.image}
            width={stop.width}
            height={stop.height}
            sizes="(min-width: 768px) 340px, 66vw"
            alt={`${stop.title}: ${stop.text}`}
            position={stop.position}
            eager={index < 2}
          />
          <figcaption className="v3-walk-cap">
            <span className="v3-label text-[#f0b48a]">{pad(index + 1)}</span>
            <span>
              <span className="v3-display block text-[1.7rem] leading-tight">
                {stop.title}
              </span>
              <span className="mt-1 block max-w-[32ch] text-[0.9rem] text-cream/65">
                {stop.text}
              </span>
            </span>
          </figcaption>
        </figure>
      ))}
    </WalkScroller>
  );
}
