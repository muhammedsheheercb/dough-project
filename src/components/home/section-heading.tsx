import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";

type SectionHeadingProps = {
  id: string;
  label: string;
  title: ReactNode;
  children: ReactNode;
};

/** Label, title and intro shared by the döner, oven and shakes sections. */
export function SectionHeading({
  id,
  label,
  title,
  children,
}: SectionHeadingProps) {
  return (
    <>
      <Reveal as="p" className="v3-label v3-ruled text-[#f0b48a]">
        {label}
      </Reveal>
      <Reveal
        as="h2"
        id={id}
        className="v3-display mt-5 text-[clamp(2.7rem,6vw,5rem)] leading-[1.02]"
      >
        {title}
      </Reveal>
      {children}
    </>
  );
}
