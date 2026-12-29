import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kadi: when names don't match",
    short_name: "Kadi",
    start_url: "/",
    display: "minimal-ui",
    background_color: "#ffb800",
    theme_color: "#ffb800",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
