import { Badge, GmhMark, TextLink, cn } from "@gmhlab/ui";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import { PersonAvatar } from "../team/team-page";
import { personDisplayName, type Person } from "../team/team-types";
import {
  NEWS_CATEGORY_LABEL,
  formatNewsDate,
  newsReadMinutes,
  type NewsArticle,
  type NewsText,
} from "./news-types";
import "./news-parts.css";

/* Internal to @gmhlab/blocks — the pieces both news pages share. */

/* -- Inline text ----------------------------------------------------------- */

const INLINE = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*(.+?)\*\*|\*(.+?)\*|\n/s;

/**
 * Renders `NewsText`: `**bold**`, `*italic*`, `[label](href)` and line
 * breaks, nested as written. Links go through ui's `TextLink`, which opens
 * absolute `http(s)` hrefs in a new tab.
 */
export function NewsInline({ text }: { text: NewsText }): ReactNode {
  const out: ReactNode[] = [];
  let rest = text;
  let key = 0;
  while (rest) {
    const match = INLINE.exec(rest);
    if (!match) {
      out.push(rest);
      break;
    }
    if (match.index > 0) out.push(rest.slice(0, match.index));
    const [whole, label, href, strong, em] = match;
    if (label !== undefined) {
      out.push(
        <TextLink key={key++} href={href}>
          <NewsInline text={label} />
        </TextLink>,
      );
    } else if (strong !== undefined) {
      out.push(
        <strong key={key++}>
          <NewsInline text={strong} />
        </strong>,
      );
    } else if (em !== undefined) {
      out.push(
        <em key={key++}>
          <NewsInline text={em} />
        </em>,
      );
    } else {
      out.push(<br key={key++} />);
    }
    rest = rest.slice(match.index + whole.length);
  }
  return <Fragment>{out}</Fragment>;
}

/* -- Byline ---------------------------------------------------------------- */

/** The organisation's own byline: the mark in the avatar's circle. */
export function OrganizationAvatar({ size }: { size: "large" | "small" }) {
  return (
    <span className={`team-avatar team-avatar-${size} team-avatar-core news-org-avatar`}>
      <span className="news-org-mark">
        <GmhMark variant="simple" />
      </span>
    </span>
  );
}

/**
 * Who wrote it and when. A person links to their card on the team page; a
 * story with no author is the organisation's own.
 */
export function NewsByline({
  article,
  author,
  organizationName,
  teamHref,
  size = "small",
  showRole = false,
  className,
}: {
  article: NewsArticle;
  author?: Person;
  organizationName: string;
  teamHref: string;
  size?: "large" | "small";
  showRole?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("news-byline", className)}>
      {author ? (
        <PersonAvatar person={author} size={size} />
      ) : (
        <OrganizationAvatar size={size} />
      )}
      <div className="news-byline-text">
        <span className="news-byline-name">
          {author && !author.unlisted ? (
            <a href={`${teamHref}#${author.slug}`}>{personDisplayName(author)}</a>
          ) : author ? (
            personDisplayName(author)
          ) : (
            organizationName
          )}
        </span>
        <span className="news-byline-meta">
          {showRole && author?.role ? <>{author.role} · </> : null}
          <time dateTime={article.date}>{formatNewsDate(article.date)}</time>
          {" · "}
          {newsReadMinutes(article)} min read
        </span>
      </div>
    </div>
  );
}

/* -- Card ------------------------------------------------------------------ */

/**
 * A story on the index: its photo, category, title and summary, and the
 * byline. The title's link is stretched over the whole card, so the card is
 * one tab stop that reads as its headline.
 */
export function NewsCard({
  article,
  author,
  href,
  organizationName,
  teamHref,
  index = 0,
  headingLevel = 3,
}: {
  article: NewsArticle;
  author?: Person;
  href: string;
  organizationName: string;
  teamHref: string;
  /** Position in its grid: staggers the scroll reveal. */
  index?: number;
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <article
      className="news-card lit-reveal"
      style={{ "--lit-i": index % 3 } as CSSProperties}
    >
      <div className="news-card-photo" data-fit={article.cover.fit}>
        <img
          src={article.cover.src}
          alt=""
          loading="lazy"
          decoding="async"
          style={
            article.cover.position
              ? { objectPosition: article.cover.position }
              : undefined
          }
        />
        <Badge variant="accent" className="news-card-category">
          {NEWS_CATEGORY_LABEL[article.category]}
        </Badge>
      </div>
      <div className="news-card-body">
        <Heading className="news-card-title">
          <a href={href} className="news-card-link">
            {article.title}
          </a>
        </Heading>
        <p className="news-card-dek">{article.dek}</p>
        <NewsByline
          article={article}
          author={author}
          organizationName={organizationName}
          teamHref={teamHref}
          className="news-card-byline"
        />
      </div>
    </article>
  );
}
