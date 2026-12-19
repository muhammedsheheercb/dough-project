import type { ImageLoaderProps } from "next/image";

/** Widths that exist on disk for each responsive image (`<src>-<width>.webp`). */
const IMAGE_WIDTHS: Record<string, readonly number[]> = {
  "/brand/logo-card": [400, 800],
  "/brand/oven-dome": [720, 1200],
  "/brand/oven-dome-flame": [720, 1200],
  "/brand/wall-lamp": [120, 240],
  "/images/carving": [640, 1280],
  "/images/collecting": [640, 1280],
  "/images/entrance": [640, 1080],
  "/images/interior": [640, 1280],
  "/images/making-pizza": [640, 1280],
  "/images/oven": [640, 1100],
  "/images/shopfront": [640, 1100],
  "/images/shopfront-angle": [640, 1080],
};

/** Maps a requested width to the smallest pre-built file that covers it. */
export default function imageLoader({ src, width }: ImageLoaderProps) {
  const widths = IMAGE_WIDTHS[src];
  if (!widths) return src;
  const match = widths.find((candidate) => candidate >= width) ?? widths.at(-1);
  return `${src}-${match}.webp`;
}
