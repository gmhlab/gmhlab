import {
  Badge,
  Button,
  Flex,
  Section,
  TextSmall,
  WaveDivider,
} from "@gmhlab/ui";
import { useMemo, useState } from "react";
import type { PageCta } from "../shared/page-copy";
import { GMH_NEWS_COPY } from "../shared/gmh-copy";
import { Aurora, useLitReveal } from "../shared/lit";
import { PageCtaSection } from "../shared/page-cta";
import { PageHero, PageHeroStats } from "../shared/page-hero";
import type { Person } from "../team/team-types";
import { NewsByline, NewsCard } from "./news-parts";
import {
  NEWS_CATEGORY_LABEL,
  NEWS_CATEGORY_LABELS,
  newsAuthor,
  sortNews,
  type NewsArticle,
  type NewsCategory,
} from "./news-types";
import "./news-page.css";

export type NewsPageProps = {
  /** The stories, in any order: the page sorts them newest first. */
  articles: NewsArticle[];
  /** Everyone on the team page, for bylines. */
  people?: Person[];
  /** Where the articles are mounted: each links to `${basePath}/${slug}`. */
  basePath?: string;
  /** Where the team page is mounted; a byline links to the person's card there. */
  teamHref?: string;
  /** Hero photograph. Omit for the care-rings motif. */
  heroImage?: string;
  title?: string;
  /** Omit for the GW Center's (`GMH_NEWS_COPY`); `null` renders none. */
  subtitle?: string | null;
  /** Who a story with no author is credited to. Omit for the Center. */
  organizationName?: string;
  /** The closing call to action. Omit for the Center's; `null` for none. */
  cta?: PageCta | null;
};

type Filter = NewsCategory | "all";

/**
 * The news index: the newest story as a feature on a lit band, then every
 * other story as a photo card, filterable by category.
 */
export function NewsPage({
  articles,
  people = [],
  basePath = "/news",
  teamHref = "/team",
  heroImage,
  title = "News",
  subtitle = GMH_NEWS_COPY.subtitle,
  organizationName = GMH_NEWS_COPY.organizationName,
  cta = GMH_NEWS_COPY.cta,
}: NewsPageProps) {
  const sorted = useMemo(() => sortNews(articles), [articles]);
  const [filter, setFilter] = useState<Filter>("all");
  const revealRef = useLitReveal<HTMLDivElement>();

  const stats = useMemo(() => {
    const voices = new Set(sorted.map((a) => a.author ?? "")).size;
    const first = sorted.at(-1)?.date.slice(0, 4);
    return [
      { value: sorted.length, label: sorted.length === 1 ? "Story" : "Stories" },
      { value: voices, label: voices === 1 ? "Voice" : "Voices" },
      ...(first ? [{ value: first, label: "Telling them since" }] : []),
    ];
  }, [sorted]);

  // One facet, so each count is simply its category's size.
  const options = useMemo(() => {
    const categories = (Object.keys(NEWS_CATEGORY_LABELS) as NewsCategory[]).filter(
      (c) => sorted.some((a) => a.category === c),
    );
    return [
      { value: "all" as Filter, label: "All", count: sorted.length },
      ...categories.map((c) => ({
        value: c as Filter,
        label: NEWS_CATEGORY_LABELS[c],
        count: sorted.filter((a) => a.category === c).length,
      })),
    ];
  }, [sorted]);

  const [featured, ...rest] = sorted;
  const featuredImage = featured ? (featured.feature ?? featured.cover) : undefined;
  // The feature leads only the unfiltered page; a filter lists its matches.
  const listed =
    filter === "all" ? rest : sorted.filter((a) => a.category === filter);
  const hrefOf = (a: NewsArticle) => `${basePath}/${a.slug}`;

  return (
    <div className="news-page lit-canvas" ref={revealRef}>
      <PageHero title={title} subtitle={subtitle} image={heroImage} motif="rings">
        <PageHeroStats stats={stats} />
      </PageHero>

      {featured && featuredImage ? (
        <Section className="news-feature-band lit-band" variant="brand" padding="1600">
          <WaveDivider />
          <Aurora />
          <Flex container direction="column" alignSecondary="stretch">
            <article className="news-feature lit-reveal">
              <div className="news-feature-photo" data-fit={featuredImage.fit}>
                <img
                  src={featuredImage.src}
                  alt={featuredImage.alt}
                  decoding="async"
                  style={
                    featuredImage.position
                      ? { objectPosition: featuredImage.position }
                      : undefined
                  }
                />
              </div>
              <div className="news-feature-copy">
                <div className="news-feature-kicker">
                  <span className="news-feature-latest">Latest</span>
                  <Badge variant="accent" className="news-feature-category">{NEWS_CATEGORY_LABEL[featured.category]}</Badge>
                </div>
                <h2 className="news-feature-title">
                  <a href={hrefOf(featured)} className="news-card-link">
                    {featured.title}
                  </a>
                </h2>
                <p className="news-feature-dek">{featured.dek}</p>
                <NewsByline
                  article={featured}
                  author={newsAuthor(featured, people)}
                  organizationName={organizationName}
                  teamHref={teamHref}
                  size="large"
                  showRole
                />
                <span className="news-feature-more" aria-hidden="true">
                  Read the story <span className="news-arrow">→</span>
                </span>
              </div>
            </article>
          </Flex>
        </Section>
      ) : null}

      <Section className="news-list" padding="1600">
        <Flex container direction="column" alignSecondary="stretch" gap="800">
          <div className="news-list-head">
          <h2 className="news-list-heading">
            {filter === "all"
              ? featured
                ? "More stories"
                : "All stories"
              : NEWS_CATEGORY_LABELS[filter]}
          </h2>
          <Flex
            className="news-filter"
            role="group"
            aria-label="Filter by category"
            wrap
            alignSecondary="center"
            gap="200"
          >
            {options.map((option) => {
              const selected = option.value === filter;
              return (
                <Button
                  key={option.value}
                  size="sm"
                  variant={selected ? "default" : "outline"}
                  aria-pressed={selected}
                  disabled={option.count === 0 && !selected}
                  onClick={() => setFilter(option.value)}
                >
                  {option.label}
                  <span className="news-filter-count">{option.count}</span>
                </Button>
              );
            })}
          </Flex>
          </div>


          {listed.length ? (
            <div className="news-grid" aria-live="polite">
              {listed.map((article, i) => (
                <NewsCard
                  key={article.slug}
                  article={article}
                  author={newsAuthor(article, people)}
                  href={hrefOf(article)}
                  organizationName={organizationName}
                  teamHref={teamHref}
                  index={i}
                />
              ))}
            </div>
          ) : (
            <TextSmall className="news-empty">No stories yet.</TextSmall>
          )}
        </Flex>
      </Section>

      {cta ? <PageCtaSection cta={cta} copyClassName="news-cta-copy" /> : null}
    </div>
  );
}
