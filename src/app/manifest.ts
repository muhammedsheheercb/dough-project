import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Dough Project",
    short_name: "Dough Project",
    start_url: "/",
    display: "browser",
    background_color: "#130b0a",
    theme_color: "#130b0a",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
