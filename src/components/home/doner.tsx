import { Reveal } from "@/components/motion/reveal";
import { DONER } from "@/content/home";
import { ArchImage } from "./arch-image";
import { MenuSample } from "./menu-sample";
import { SectionHeading } from "./section-heading";

export function Doner() {
  return (
    <section id="spit" className="v3-oven" aria-labelledby="spit-h">
      <div className="v3-wrap grid items-center gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-20">
        <Reveal className="mx-auto w-[min(78vw,430px)]">
          <ArchImage
            src="/images/carving"
            width={1280}
            height={853}
            sizes="(min-width: 768px) 430px, 78vw"
            alt="A chef carving döner off the spit"
            position="62% 45%"
          />
        </Reveal>
        <div>
          <SectionHeading
            id="spit-h"
            label="Off the spit"
            title={
              <>
                Slow turn,
                <br />
                <em className="v3-warm">sharp</em> knife.
              </>
            }
          >
            <Reveal
              as="p"
              index={1}
              className="mt-6 max-w-[44ch] text-cream/72"
            >
              Turning in front of the heat and carved to order, into warm bread
              with salad and your sauce.
            </Reveal>
          </SectionHeading>
          <MenuSample {...DONER} />
        </div>
      </div>
    </section>
  );
}
