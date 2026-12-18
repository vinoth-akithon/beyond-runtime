import type { MetadataRoute } from "next";
import { brand } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: brand.name,
    short_name: "Beyond Runtime",
    description: brand.description,
    start_url: "/",
    display: "standalone",
    background_color: "#0A0F1C",
    theme_color: "#0A0F1C",
    icons: [
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
    ],
  };
}
