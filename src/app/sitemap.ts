import type { MetadataRoute } from "next";

// Required so Next.js emits sitemap.xml statically inside `out/`
export const dynamic = "force-static";

// Uses NEXT_PUBLIC_SITE_URL when deployed with a custom domain; update fallback if needed.
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://raftaar-typing-hub.softgalaxydev.workers.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
