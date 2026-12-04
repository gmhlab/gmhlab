import { NewsPage } from "@gmhlab/blocks";

import { INDEX_METADATA } from "@/page-metadata";
import { NEWS, NEWS_HERO_IMAGE, TEAM } from "@/content";

export const metadata = INDEX_METADATA.news;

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
