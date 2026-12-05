import {
  Badge,
  Button,
  ContourGlobe,
  Flex,
  PhotoBackdrop,
  Section,
  TextBlockquote,
  TextLink,
  TextSmall,
  TextTitlePage,
  WaveDivider,
} from "@gmhlab/ui";
import { useEffect, useMemo, useState, type CSSProperties } from "react";
import type { Project } from "../projects/projects-types";
import { GMH_NEWS_COPY } from "../shared/gmh-copy";
import { Aurora, CountUp, Panel, useLitReveal } from "../shared/lit";
import { PersonAvatar } from "../team/team-page";
import { personDisplayName, type Person } from "../team/team-types";
import { NewsByline, NewsCard, NewsInline, OrganizationAvatar } from "./news-parts";
import {
  NEWS_CATEGORY_LABEL,
  newsAuthor,
  sortNews,
  type NewsArticle,
  type NewsBlock,
} from "./news-types";
import "./news-article-page.css";

export type NewsArticlePageProps = {
  article: NewsArticle;
  /** Every story, for the "More stories" strip. Omit for none. */
  articles?: NewsArticle[];
  /** Everyone on the team page, for the byline. */
  people?: Person[];
  /** The project portfolio, to name the projects a story is tagged with. */
  projects?: Project[];
  /** Slugs that have a project page; other tags render unlinked. */
  projectDetailSlugs?: string[];
  basePath?: string;
  projectsHref?: string;
  teamHref?: string;
  /** Who a story with no author is credited to. Omit for the Center. */
  organizationName?: string;
};

/* -- Body ------------------------------------------------------------------ */

function Block({ block }: { block: NewsBlock }) {
  switch (block.type) {
    case "paragraph":
      return (
        <p className="news-p">
          <NewsInline text={block.text} />
        </p>
      );
    case "heading":
      return <h2 className="news-h2">{block.text}</h2>;
    case "subheading":
      return <h3 className="news-h3">{block.text}</h3>;
    case "quote":
      return (
        <TextBlockquote
          className="news-quote lit-reveal"
          quote={<NewsInline text={block.text} />}
          name={block.attribution}
          role={block.role}
        />
      );
    case "image":
      return (
        <figure className={`news-figure news-figure-${block.size ?? "column"} lit-reveal`}>
          <img src={block.src} alt={block.alt} loading="lazy" decoding="async" />
          {block.caption || block.credit ? (
            <figcaption>
              {block.caption ? <NewsInline text={block.caption} /> : null}
              {block.credit ? <span className="news-credit">{block.credit}</span> : null}
            </figcaption>
          ) : null}
        </figure>
      );
    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return (
        <List className="news-list-block">
          {block.items.map((item) => (
            <li key={item}>
              <NewsInline text={item} />
            </li>
          ))}
        </List>
      );
    }
    case "stats":
      return (
        <aside className="news-stats lit-reveal" aria-label={block.heading ?? "Key figures"}>
          <Aurora />
          {block.heading ? <p className="news-stats-heading">{block.heading}</p> : null}
          <dl className="news-stats-grid">
            {block.items.map((item, i) => (
              <div
                className="news-stat"
                key={item.label}
                style={{ "--lit-i": i } as CSSProperties}
              >
                <dt>{item.label}</dt>
                <dd>
                  <CountUp to={item.value} suffix={item.suffix} decimals={item.decimals} />
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      );
  }
}

/* -- Share ----------------------------------------------------------------- */

function Share({ title }: { title: string }) {
  const [url, setUrl] = useState("");
  const [copied, setCopied] = useState(false);
  useEffect(() => setUrl(window.location.href), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      /* No clipboard (insecure context): the email link still works. */
    }
  };
  const mail = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`;
  return (
    <div className="news-share">
      <TextSmall className="news-share-label">Share this story</TextSmall>
      <Button size="sm" variant="outline" onClick={copy} disabled={!url}>
        {copied ? "Link copied ✓" : "Copy link"}
      </Button>
      <Button size="sm" variant="outline" nativeButton={false} render={<a href={mail} />}>
        Email
      </Button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Link copied" : ""}
      </span>
    </div>
  );
}

/* -- Page ------------------------------------------------------------------ */

/**
 * One story: a lit photo hero with the byline, the body as a reading column
 * (drop cap, pull quotes, photos that break out of the column, stats that
 * count up), then who wrote it and more stories. A thin gold bar along the
 * top of the window tracks reading progress, in CSS alone.
 */
export function NewsArticlePage({
  article,
  articles = [],
  people = [],
  projects = [],
  projectDetailSlugs = [],
  basePath = "/news",
  projectsHref = "/projects",
  teamHref = "/team",
  organizationName = GMH_NEWS_COPY.organizationName,
}: NewsArticlePageProps) {
  const author = newsAuthor(article, people);
  const revealRef = useLitReveal<HTMLDivElement>();

  const tagged = useMemo(
    () =>
      (article.projects ?? [])
        .map((slug) => projects.find((p) => p.slug === slug))
        .filter((p): p is Project => !!p),
    [article.projects, projects],
  );

  // Same category first, then the most recent; never the story itself.
  const more = useMemo(() => {
    const others = sortNews(articles).filter((a) => a.slug !== article.slug);
    const same = others.filter((a) => a.category === article.category);
    const rest = others.filter((a) => a.category !== article.category);
    return [...same, ...rest].slice(0, 3);
  }, [articles, article.slug, article.category]);

  return (
    <div className="news-article lit-canvas" ref={revealRef}>
      <div className="news-progress" aria-hidden="true" />

      <Section className="news-breadcrumb" variant="neutral" padding="400">
        <nav aria-label="Breadcrumb">
          <Flex container alignSecondary="center" gap="200" wrap>
            <TextLink href="/">Home</TextLink>
            <TextSmall aria-hidden="true">›</TextSmall>
            <TextLink href={basePath}>News</TextLink>
            <TextSmall aria-hidden="true">›</TextSmall>
            <TextSmall className="news-breadcrumb-current">{article.title}</TextSmall>
          </Flex>
        </nav>
      </Section>

      <div className="lit-stage news-hero-stage" data-ground="neutral">
        <Section variant="brand" padding="1600" className="news-hero navy lit-hero lit-hero-photo">
          <PhotoBackdrop src={article.cover.src} position={article.cover.position} />
          <div className="lit-hero-striations news-hero-striations" aria-hidden>
            <ContourGlobe centerpiece="none" />
          </div>
          <Aurora />
          <Flex container direction="column" alignSecondary="start" gap="600">
            <div className="news-hero-kicker lit-enter">
              <Badge variant="accent">{NEWS_CATEGORY_LABEL[article.category]}</Badge>
            </div>
            <div className="news-hero-title lit-enter" style={{ "--lit-i": 1 } as CSSProperties}>
              <TextTitlePage>{article.title}</TextTitlePage>
            </div>
            <p className="news-hero-dek lit-enter" style={{ "--lit-i": 2 } as CSSProperties}>
              {article.dek}
            </p>
            <div className="lit-enter" style={{ "--lit-i": 3 } as CSSProperties}>
              <NewsByline
                article={article}
                author={author}
                organizationName={organizationName}
                teamHref={teamHref}
                size="large"
                showRole
                className="news-hero-byline"
              />
            </div>
          </Flex>
        </Section>
      </div>

      <Section className="news-body" padding="1600">
        <div className="news-prose">
          {article.body.map((block, i) => (
            <Block key={i} block={block} />
          ))}
        </div>

        <div className="news-after">
          {tagged.length ? (
            <div className="news-tags">
              <TextSmall className="news-tags-label">Related projects</TextSmall>
              {tagged.map((project) =>
                projectDetailSlugs.includes(project.slug) ? (
                  <a
                    key={project.slug}
                    className="news-tag"
                    href={`${projectsHref}/${project.slug}`}
                  >
                    {project.name}
                  </a>
                ) : (
                  <span key={project.slug} className="news-tag">
                    {project.name}
                  </span>
                ),
              )}
            </div>
          ) : null}

          <Share title={article.title} />

          <Panel className="news-author lit-reveal">
            {author ? (
              <PersonAvatar person={author} size="large" />
            ) : (
              <OrganizationAvatar size="large" />
            )}
            {author ? (
              <div className="news-author-text">
                <TextSmall className="news-author-eyebrow">Written by</TextSmall>
                <p className="news-author-name">{personDisplayName(author)}</p>
                {author.role ? (
                  <TextSmall className="news-author-role">
                    {[author.role, author.affiliation].filter(Boolean).join(", ")}
                  </TextSmall>
                ) : null}
                {author.unlisted ? null : (
                  <TextLink href={`${teamHref}#${author.slug}`}>
                    View profile <span className="news-arrow">→</span>
                  </TextLink>
                )}
              </div>
            ) : (
              <div className="news-author-text">
                <TextSmall className="news-author-eyebrow">From the newsroom</TextSmall>
                <p className="news-author-name">{organizationName}</p>
                <TextLink href={teamHref}>
                  Meet the team <span className="news-arrow">→</span>
                </TextLink>
              </div>
            )}
          </Panel>
        </div>
      </Section>

      {more.length ? (
        <Section className="news-more lit-band" variant="brand" padding="1600">
          <WaveDivider />
          <Flex container direction="column" alignSecondary="stretch" gap="800">
            <div className="news-more-head">
              <h2 className="news-more-heading">More stories</h2>
              <TextLink href={basePath}>
                All news <span className="news-arrow">→</span>
              </TextLink>
            </div>
            <div className="news-grid">
              {more.map((story, i) => (
                <NewsCard
                  key={story.slug}
                  article={story}
                  author={newsAuthor(story, people)}
                  href={`${basePath}/${story.slug}`}
                  organizationName={organizationName}
                  teamHref={teamHref}
                  index={i}
                />
              ))}
            </div>
          </Flex>
        </Section>
      ) : null}
    </div>
  );
}
