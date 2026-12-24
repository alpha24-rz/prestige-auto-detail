import type { MetadataRoute } from "next";
import { STUDIO } from "@/data/studio";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: STUDIO.name,
    short_name: STUDIO.shortCode,
    description:
      "Studio perawatan dan proteksi cat kendaraan premium sejak 2010 di Hang Lekir dan Alam Sutera.",
    start_url: "./",
    display: "browser",
    background_color: "#111111",
    theme_color: "#111111",
    lang: "id",
    icons: [
      {
        src: STUDIO.logoSrc,
        sizes: "501x501",
        type: "image/jpeg",
      },
    ],
  };
}

