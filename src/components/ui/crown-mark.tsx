import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

const MASK: CSSProperties = {
  maskImage: "url(/brand/dp-mark.svg)",
  maskSize: "contain",
  maskRepeat: "no-repeat",
  maskPosition: "center",
};

type CrownMarkProps = { className?: string; label?: string };

/** The DP crown logo, painted in the current background colour. */
export function CrownMark({ className, label }: CrownMarkProps) {
  const classes = cn("inline-block aspect-[888/1152] bg-crimson", className);
  if (!label) return <span aria-hidden className={classes} style={MASK} />;
  return (
    <span role="img" aria-label={label} className={classes} style={MASK} />
  );
}
