import { Button } from "@/components/ui/button";
import { OpenChip } from "@/components/ui/open-chip";
import { DIRECTIONS_URL, RESTAURANT } from "@/content/restaurant";
import { ArchImage } from "./arch-image";
import { HoursList } from "./hours-list";

export function Visit() {
  return (
    <section
      id="visit"
      className="v3-plaster v3-visit v3-sauce"
      aria-labelledby="visit-h"
    >
      <div className="v3-wrap grid items-start gap-12 md:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] md:gap-20">
        <figure className="mx-auto w-[min(72vw,340px)] md:sticky md:top-28">
          <ArchImage
            src="/images/shopfront"
            width={1100}
            height={1467}
            sizes="(min-width: 768px) 340px, 72vw"
            alt="The shopfront: the crown DP sign over the door"
          />
          <figcaption className="v3-label v3-ruled mt-5 justify-center text-cream/75">
            Look for the crown
          </figcaption>
        </figure>
        <div>
          <p className="v3-label v3-ruled text-cream/75">Visit</p>
          <h2
            id="visit-h"
            className="v3-display mt-5 text-[clamp(2.9rem,6.4vw,5.4rem)] leading-[1.02]"
          >
            See you
            <br />
            <em>under the crown.</em>
          </h2>
          <div className="mt-6">
            <OpenChip className="v3-label !text-[0.8rem] text-cream" />
          </div>
          <p className="v3-label mt-8 text-cream/60">Opening hours</p>
          <HoursList />
          <div className="mt-10">
            <p className="v3-label text-cream/60">Find us</p>
            <p className="v3-display mt-2 text-[1.35rem] leading-snug">
              {RESTAURANT.address}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild variant="cream">
                <a
                  href={DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Directions
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
