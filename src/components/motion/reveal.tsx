"use client";

import { useInView } from "framer-motion";
import * as m from "framer-motion/m";
import {
  type ComponentProps,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

const EASE = [0.16, 1, 0.3, 1] as const;
const STAGGER = 0.08;
const FALLBACK_MS = 1200;

const HIDDEN = { opacity: 0, translate: "0px 28px" };
const VISIBLE = {
  opacity: 1,
  translate: "0px 0px",
  // Drop the offset entirely so the element does not keep its own layer.
  transitionEnd: { translate: "none" },
};

const TAGS = { a: m.a, div: m.div, h2: m.h2, p: m.p };

type RevealProps = Pick<
  ComponentProps<"a">,
  "className" | "id" | "href" | "aria-hidden"
> & {
  as?: keyof typeof TAGS;
  /** Position in a staggered group. */
  index?: number;
  children: ReactNode;
};

/** Fades and lifts its element into place the first time it is scrolled to. */
export function Reveal({
  as = "div",
  index = 0,
  children,
  ...props
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const [overdue, setOverdue] = useState(false);

  // Elements sitting in the bottom 8% of the first screen never cross the
  // trigger line without scrolling, so show them after a short wait.
  useEffect(() => {
    const timer = setTimeout(() => {
      const top = ref.current?.getBoundingClientRect().top;
      if (top !== undefined && top < window.innerHeight) setOverdue(true);
    }, FALLBACK_MS);
    return () => clearTimeout(timer);
  }, []);

  const Tag = TAGS[as] as typeof m.div;
  const delay = index * STAGGER;

  return (
    <Tag
      ref={ref as React.RefObject<HTMLDivElement>}
      data-reveal
      initial={HIDDEN}
      animate={inView || overdue ? VISIBLE : HIDDEN}
      transition={{
        opacity: { duration: 1, ease: EASE, delay },
        translate: { duration: 1.1, ease: EASE, delay },
      }}
      {...(props as ComponentProps<typeof m.div>)}
    >
      {children}
    </Tag>
  );
}
