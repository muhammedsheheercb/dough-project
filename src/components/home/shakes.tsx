import type { CSSProperties } from "react";
import { Reveal } from "@/components/motion/reveal";
import { MILKSHAKES } from "@/content/home";
import { cn } from "@/lib/utils";
import { MenuSample } from "./menu-sample";
import { SectionHeading } from "./section-heading";

function SketchArch({ src, className }: { src: string; className: string }) {
  return (
    <div className={cn("v3-arch v3-glow absolute", className)}>
      <span
        className="v3-arch-sketch"
        style={{ "--sk": `url(${src})` } as CSSProperties}
      />
    </div>
  );
}

export function Shakes() {
  return (
    <section id="shakes" className="v3-shakes" aria-labelledby="shakes-h">
      <div className="v3-wrap grid items-center gap-14 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-16">
        <div>
          <SectionHeading
            id="shakes-h"
            label="From the counter"
            title={
              <>
                Thick, cold,
                <br />
                <em className="v3-warm">sweet</em>.
              </>
            }
          >
            <Reveal
              as="p"
              index={1}
              className="mt-6 max-w-[40ch] text-cream/72"
            >
              For after the pizza, or instead of it.
            </Reveal>
          </SectionHeading>
          <MenuSample {...MILKSHAKES} />
        </div>
        <div className="relative mx-auto h-[min(118vw,600px)] w-full max-w-[520px]">
          <SketchArch
            src="/images/sketch/juice.svg"
            className="right-0 top-0 w-[68%]"
          />
          <SketchArch
            src="/images/sketch/ice-cream.svg"
            className="bottom-0 left-0 w-[46%]"
          />
        </div>
      </div>
    </section>
  );
}
