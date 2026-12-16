import type { MetadataRoute } from "next";
import { PROFILE_DATA } from "@/data/profile";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${PROFILE_DATA.name} — Data Meets Quality`,
    short_name: PROFILE_DATA.shortName,
    description: PROFILE_DATA.heroSubheadline.en,
    start_url: "/",
    display: "standalone",
    background_color: "#080B18",
    theme_color: "#080B18",
    icons: [
      {
        src: "/icon",
        sizes: "48x48",
        type: "image/png",
      },
    ],
  };
}
