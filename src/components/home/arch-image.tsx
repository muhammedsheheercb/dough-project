import Image from "next/image";
import { cn } from "@/lib/utils";

type ArchImageProps = {
  /** Image path without its width and extension, e.g. `/images/carving`. */
  src: string;
  width: number;
  height: number;
  sizes: string;
  alt: string;
  position?: string;
  eager?: boolean;
  frame?: "glow" | "light";
  className?: string;
};

export function ArchImage({
  position,
  eager = false,
  frame = "glow",
  className,
  ...image
}: ArchImageProps) {
  return (
    <div
      className={cn(
        "v3-arch",
        frame === "glow" ? "v3-glow" : "v3-arch-light",
        className,
      )}
    >
      <Image
        {...image}
        alt={image.alt}
        loading={eager ? "eager" : "lazy"}
        style={{ objectPosition: position }}
      />
    </div>
  );
}
