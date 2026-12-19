import { Reveal } from "@/components/motion/reveal";

export function Story() {
  return (
    <section
      id="story"
      className="v3-paper v3-story v3-wavetop"
      aria-labelledby="story-h"
    >
      <div className="mx-auto max-w-[900px] px-5 text-center">
        <Reveal
          as="p"
          className="v3-label v3-ruled justify-center text-[#6b5c49]"
        >
          Pizza, döner &amp; burgers
        </Reveal>
        <Reveal as="h2" id="story-h" className="v3-pressed mt-6">
          Fired in brick,
          <br />
          served in <em className="v3-red">red</em>.
        </Reveal>
        <Reveal
          as="p"
          index={1}
          className="v3-story-text mx-auto mt-8 max-w-[46ch]"
        >
          It starts at the oven: a brick dome burning in the corner of the shop.
          Around it, the döner turns on the spit, dough is stretched on the
          counter and burgers come off the grill. Come in and watch it made, or
          order it to collect.
        </Reveal>
        <Reveal
          as="a"
          index={2}
          href="#inside"
          className="v3-btn v3-btn-dark mt-10"
        >
          Step inside
        </Reveal>
      </div>
    </section>
  );
}
