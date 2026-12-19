import { Reveal } from "@/components/motion/reveal";
import { CrownMark } from "@/components/ui/crown-mark";
import { PIZZAS } from "@/content/home";
import { MenuSample } from "./menu-sample";
import { OvenPhoto } from "./oven-photo";
import { SectionHeading } from "./section-heading";

export function Oven() {
  return (
    <section id="oven" className="v3-spit" aria-labelledby="oven-h">
      <div className="v3-wrap grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <div className="relative text-center">
          <div aria-hidden className="v3-spit-glow" />
          <OvenPhoto>
            <div className="keystone">
              <CrownMark
                label="Dough Project crown"
                className="h-12 md:h-[4.5rem]"
              />
            </div>
          </OvenPhoto>
          <p className="v3-label mt-6 text-cream/55">The brick oven</p>
        </div>
        <div>
          <SectionHeading
            id="oven-h"
            label="From the oven"
            title={
              <>
                Out of the <em className="v3-warm">fire</em>,
                <br />
                onto the table.
              </>
            }
          >
            <Reveal
              as="p"
              index={1}
              className="mt-6 max-w-[44ch] text-cream/72"
            >
              Dough Project is a pizza house first: the dough is stretched on
              the counter and every pizza finishes in the brick oven.
            </Reveal>
          </SectionHeading>
          <MenuSample {...PIZZAS} />
        </div>
      </div>
    </section>
  );
}
