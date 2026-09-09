import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Steven Morano",
    short_name: "Steven Morano",
    description:
      "Marketing leader with 12+ years of experience across growth, marketing operations, ecommerce, paid acquisition, CRM, automation, analytics, and AI-assisted technology.",
    start_url: "/",
    display: "standalone",
    background_color: "#05070b",
    theme_color: "#05070b",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
