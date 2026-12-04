import { NewsPage } from "@gmhlab/blocks";
import type { Metadata } from "next";

import { NEWS, NEWS_HERO_IMAGE, TEAM } from "@/content";

export const metadata: Metadata = {
  title: "News | GW Global Mental Health",
  description:
    "Events, awards, research and reflections from the GW Center for Global Mental Health and its partners.",
};

/* A server component: every prop is data. The address is /blog (the old
   site's, so its links still land); everything a reader sees says "News". */
export default function Page() {
  return <NewsPage
      articles={NEWS}
      people={TEAM}
      heroImage={NEWS_HERO_IMAGE}
      basePath="/blog"
    />;
}
