import type { MetadataRoute } from "next";
import { INNOVATION_DETAIL_SLUGS, NEWS, PROJECT_DETAIL_SLUGS } from "@/content";
import { SITE_ORIGIN } from "../site-origin";

/* Every public page, on the real domain. The member workspace, sign-in and
   the API stay out (robots.ts disallows them too). Stories carry their own
   dates; the rest change with deploys, so they carry none. */
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${SITE_ORIGIN}${path}`,
    priority,
  });
  const newest = NEWS.map((a) => a.date).sort().at(-1);
  return [
    page("", 1),
    page("/team", 0.8),
    { ...page("/blog", 0.8), lastModified: newest, changeFrequency: "weekly" },
    page("/projects", 0.8),
    ...PROJECT_DETAIL_SLUGS.map((slug) => page(`/projects/${slug}`, 0.7)),
    page("/innovations", 0.7),
    ...INNOVATION_DETAIL_SLUGS.map((slug) => page(`/innovations/${slug}`, 0.7)),
    page("/publications", 0.7),
    page("/contact", 0.6),
    ...NEWS.map((a) => ({
      ...page(`/blog/${a.slug}`, 0.6),
      lastModified: a.updated ?? a.date,
    })),
  ];
}
