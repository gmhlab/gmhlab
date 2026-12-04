import { NewsArticlePage } from "@gmhlab/blocks";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { NEWS, PROJECTS, PROJECT_DETAIL_SLUGS, TEAM } from "@/content";

type Props = { params: Promise<{ slug: string }> };

/* Every story is built at build time; an unknown slug is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return NEWS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = NEWS.find((a) => a.slug === slug);
  if (!article) return {};
  const author = TEAM.find((p) => p.slug === article.author);
  return {
    title: `${article.title} | GW Global Mental Health`,
    description: article.dek,
    authors: [{ name: author?.name ?? "GW Center for Global Mental Health" }],
    openGraph: {
      type: "article",
      title: article.title,
      description: article.dek,
      publishedTime: article.date,
      images: [{ url: article.cover.src, alt: article.cover.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.dek,
      images: [article.cover.src],
    },
  };
}

/* A server component: every prop is data. */
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const article = NEWS.find((a) => a.slug === slug);
  if (!article) notFound();
  return (
    <NewsArticlePage
      article={article}
      articles={NEWS}
      basePath="/blog"
      people={TEAM}
      projects={PROJECTS}
      projectDetailSlugs={PROJECT_DETAIL_SLUGS}
    />
  );
}
