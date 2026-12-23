import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Steven Morano",
    short_name: "Steven Morano",
    description:
      "Marketing and technology professional with 10+ years of experience across marketing operations, CRM, automation, ecommerce, business systems, and AI-assisted application development.",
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
