import type { MetadataRoute } from "next";

// Emitted as a file at build time, not served from a route handler.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://hardi.neelshah.co",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
