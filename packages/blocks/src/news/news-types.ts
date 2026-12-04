import type { Person } from "../team/team-types";

/**
 * The *contract* for news records: the types the news pages render, plus the
 * pure helpers that read them. The articles themselves are content, not
 * library code, and live in the consuming app (`apps/web/src/content/
 * news-data.ts` in this repo), which documents their provenance.
 *
 * An article's body is a list of **typed blocks**, never HTML. That is what
 * lets the same record come from a content file today and from the member
 * workspace's editor later: a writer picks a block type (heading, paragraph,
 * quote, photo…) rather than formatting free text, and the page renders every
 * block the same way whoever wrote it.
 */

/**
 * Text inside a block. Plain text plus three marks and nothing else:
 * `**bold**`, `*italic*` and `[label](href)`. A single newline is a line
 * break. Internal links are site paths (`/projects/reshape`); absolute
 * `http(s)` links open in a new tab.
 */
export type NewsText = string;

export type NewsBlock =
  /** Body copy. The article's first paragraph opens with a drop cap. */
  | { type: "paragraph"; text: NewsText }
  /** A section heading: the article's H2 (its title is the page's H1). */
  | { type: "heading"; text: string }
  /** A heading under a section: H3. */
  | { type: "subheading"; text: string }
  /**
   * A pull quote: set large between paragraphs. `attribution` names the
   * speaker; a quote lifted from the article's own text needs none.
   */
  | { type: "quote"; text: NewsText; attribution?: string; role?: string }
  /**
   * A photograph or graphic. `alt` describes it for screen readers; the
   * optional `caption` is shown under it. `size`: `column` sits in the
   * reading column (the default), `wide` breaks out of it, `portrait` floats
   * beside the text on wide screens.
   */
  | {
      type: "image";
      src: string;
      alt: string;
      caption?: NewsText;
      credit?: string;
      size?: "column" | "wide" | "portrait";
    }
  | { type: "list"; items: NewsText[]; ordered?: boolean }
  /**
   * Key figures as large numbers. A numeric `value` counts up when it
   * scrolls into view; `suffix` follows it ("%", "+").
   */
  | {
      type: "stats";
      heading?: string;
      items: { value: number; suffix?: string; decimals?: number; label: string }[];
    };

export type NewsBlockType = NewsBlock["type"];

/** What kind of story it is: the index page's filter. */
export type NewsCategory = "announcement" | "event" | "research" | "spotlight" | "reflection";

export const NEWS_CATEGORY_LABELS: Record<NewsCategory, string> = {
  announcement: "Announcements",
  event: "Events",
  research: "Research",
  spotlight: "Spotlight",
  reflection: "Reflections",
};

/** One label per article, singular: the chip on a card. */
export const NEWS_CATEGORY_LABEL: Record<NewsCategory, string> = {
  announcement: "Announcement",
  event: "Event",
  research: "Research",
  spotlight: "Spotlight",
  reflection: "Reflection",
};

/** A story's lead image. */
export type NewsImage = {
  src: string;
  alt: string;
  /** CSS `object-position`, for crops that need to keep a face or a sign. */
  position?: string;
  /** `"contain"` shows lettered artwork whole on navy instead of cropping it. */
  fit?: "cover" | "contain";
};

export type NewsArticle = {
  /** The URL segment, `/news/<slug>`. Never changes once published. */
  slug: string;
  title: string;
  /** One or two sentences under the title, on cards and in search results. */
  dek: string;
  /** Publication date, ISO `YYYY-MM-DD`. */
  date: string;
  /** Last substantive edit, ISO `YYYY-MM-DD`. */
  updated?: string;
  /**
   * The byline: the slug of a team person record (listed on the team page or
   * `unlisted`). **Bylines are team members only** — never an account that
   * merely registered or was granted access. A story without one is the
   * organisation's own, credited to `organizationName`.
   */
  author?: string;
  category: NewsCategory;
  /**
   * The lead image: the hero's backdrop and the card's photo. `position` is
   * a CSS `object-position` for crops that need to keep a face or a sign.
   * `fit: "contain"` shows artwork whole (on navy) instead of cropping it to
   * the frame — for graphics with lettering, which a crop would cut.
   */
  cover: NewsImage;
  /**
   * The image when this story is featured on the index, if not the cover —
   * e.g. the person a story is about, where the cover is an emblem.
   */
  feature?: NewsImage;
  body: NewsBlock[];
  /** Slugs into the project portfolio this story is about. */
  projects?: string[];
};

/** Newest first; ties keep their record order. */
export function sortNews(articles: NewsArticle[]): NewsArticle[] {
  return [...articles].sort((a, b) => b.date.localeCompare(a.date));
}

/** The byline's person, or `undefined` for the organisation's own stories. */
export function newsAuthor(article: NewsArticle, people: Person[]): Person | undefined {
  return article.author ? people.find((p) => p.slug === article.author) : undefined;
}

/** Strips the inline marks, for word counts and plain-text summaries. */
export function newsPlainText(text: NewsText): string {
  return text
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\*\*|\*/g, "");
}

/** Reading time at 220 words a minute, never less than one. */
export function newsReadMinutes(article: NewsArticle): number {
  const words = article.body
    .flatMap((block) => {
      switch (block.type) {
        case "list":
          return block.items;
        case "stats":
          return block.items.map((item) => item.label);
        case "image":
          return block.caption ? [block.caption] : [];
        default:
          return [block.text];
      }
    })
    .map(newsPlainText)
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

/** "June 2, 2025". Parsed as a calendar date, so no timezone shifts it a day. */
export function formatNewsDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    timeZone: "UTC",
    year: "numeric",
  });
}
