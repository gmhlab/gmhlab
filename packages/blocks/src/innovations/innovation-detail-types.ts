/**
 * The content model for an *innovation detail* page — the contract the
 * `InnovationDetailPage` block renders.
 *
 * The records themselves are **content, not library code**, and live in the
 * consuming app (`apps/web/src/content/innovation-detail-data.ts`).
 *
 * ## Why this shape
 *
 * An innovation is a *thing the centre built and hands to other people* — a
 * platform, a toolkit, an instrument set. A project page argues that a study
 * is well designed; this one answers the questions someone asks before they
 * pick a tool up: what is it, how do I use it, how have you tested it, who
 * has used it, what builds on it, how do I get it. The sections are those
 * questions, in that order, and the headings are the questions themselves.
 *
 * Every field except the identity block is optional and each section is
 * conditional on its data, so one component serves a platform, a toolkit and
 * a validated instrument set.
 *
 * ## The questions belong to the component, the answers to the record
 *
 * Headings are fixed. The `*Note` line under a heading names the innovation,
 * so it is content and sits on the record.
 *
 * ## Publications are references, not restated citations
 *
 * `publications` holds slugs into a bibliography, so the section renders real
 * journals, DOIs and years. The page shows at most
 * `INNOVATION_PUBLICATION_LIMIT`: this is a product page, and the full list
 * belongs to the project page and the publications index.
 */

import type { ResearchGlyphName } from "@gmhlab/ui";
import type { InnovationStatus } from "./innovations-types";
import type { PublicationRef } from "../publications/publications-types";
import type { PageAction, PageCta } from "../shared/page-copy";

/** The most publications an innovation page lists. Order the record's
 *  `publications` most-important first; the rest are not shown. */
export const INNOVATION_PUBLICATION_LIMIT = 5;

/** A headline quantity — countries, trainings, languages. */
export type InnovationStat = { value: string; label: string };

/** A pill above the title: the partnership, the lifecycle state. */
export type InnovationBadge = { label: string; tone: InnovationStatus };

/** Kept as a named alias of the shared {@link PageAction}. */
export type InnovationAction = PageAction;

/** A claim in the "What is it?" panel, opened in place for its detail. */
export type InnovationHighlight = { heading: string; body: string };

/**
 * The illustration beside a process step. Rendered as a square white tile, so
 * supply a square image on a pure white ground (it is the tile's ground too).
 */
export type InnovationProcessImage = {
  src: string;
  /** What the picture shows. */
  alt: string;
};

/** One step of using it. Numbered by position. */
export type InnovationProcessStep = {
  heading: string;
  body: string;
  image?: InnovationProcessImage;
};

/** One of the parts the innovation ships as. */
export type InnovationComponent = {
  /** The graphics-kit glyph on the component's card. */
  glyph: ResearchGlyphName;
  heading: string;
  body: string;
};

/** A place it runs and the organization running it. */
export type InnovationSite = {
  /** Emoji flag, rendered `aria-hidden` beside the name. */
  flag: string;
  name: string;
  partner: string;
};

/**
 * A result drawn as a chart. Plain data, so a record stays serialisable.
 *
 * - `area`: a running total over time, one series, one point per period.
 *   `points` must be evenly spaced and in order; the axis labels the point
 *   that opens each `tick` group.
 * - `columns`: a few labelled groups, one or two series, every column
 *   printed with its value.
 */
export type InnovationChart = {
  kind: "area" | "columns";
  /** What the chart shows, for its accessible name and its table's caption. */
  title: string;
  /** One name per value in each point. Two or more get a legend. */
  series: string[];
  points: InnovationChartPoint[];
  /** Area only: names the change since the previous point in the tooltip,
   *  e.g. "added that month". */
  changeLabel?: string;
};

export type InnovationChartPoint = {
  label: string;
  values: number[];
  /** Area only: the axis label this point opens, e.g. "2023". */
  tick?: string;
};

/**
 * A test result or a usage figure. Only sourced numbers belong here: name
 * the sample and the period in `note`, and cite the work in `source`.
 */
export type InnovationResult = {
  heading: string;
  value: string;
  note: string;
  chart?: InnovationChart;
  facts?: InnovationStat[];
  /** Slug of the publication the figure comes from; its journal and year are
   *  shown, linked to the DOI. Unknown slugs render nothing. */
  source?: string;
};

export type InnovationTesting = {
  /** The problem the innovation answers, as one figure. */
  challenge?: {
    eyebrow: string;
    value: string;
    body: string;
    note?: string;
    source?: { label: string; href: string };
  };
  results?: InnovationResult[];
  /** The closing sentence under the results. */
  takeaway?: string;
};

/** Someone who uses it. Real people only, from a published account. */
export type InnovationStory = {
  heading: string;
  paragraphs: string[];
  /** Their own words, verbatim from the published source. */
  quote?: string;
  name: string;
  role?: string;
  organization?: string;
  /** A portrait of this person. Omit for an initials monogram, never stock. */
  photo?: string;
  stats?: InnovationStat[];
  /** Where the account was published. */
  source?: PageAction;
};

/** Something a reader can open or download. */
export type InnovationResource = {
  glyph: ResearchGlyphName;
  label: string;
  detail?: string;
  href: string;
};

/** A related project. Free text rather than a portfolio slug: these may name
 *  work that is not in the portfolio. */
export type RelatedInnovationProject = {
  heading: string;
  body: string;
  /** The project's own logo, as a URL, on a paper tile. */
  logo?: string;
  /** The whole card links only when set. */
  href?: string;
};

export type InnovationDetail = {
  /* -- Identity ----------------------------------------------------------- */
  slug: string;
  /** Display name, e.g. "EQUIP Platform". */
  name: string;
  /** What the acronym stands for. */
  expandedName?: string;
  /** One line under the title: what it does for whom. */
  tagline?: string;
  /** The innovation's own logo, as a URL, shown on a paper tile. */
  logo?: string;
  badges?: InnovationBadge[];
  /** Background photograph behind the title, fading into the page's navy. */
  heroImage?: string;

  /* -- What is it? -------------------------------------------------------- */
  /** The panel's heading. */
  headline?: string;
  /** The panel's paragraph. */
  summary: string;
  highlights?: InnovationHighlight[];
  actions?: InnovationAction[];
  /** Up to three photographs beside the panel, the first one large. They are
   *  decorative (empty alt): illustrate the work, never stand in for it. */
  photos?: string[];
  /** Art for the media slot when there are no `photos`. */
  glyph?: ResearchGlyphName;
  /** Caption under the media slot. */
  visualCaption?: string;
  stats?: InnovationStat[];

  /** Organizations that built or tested it, as a strip of names. */
  partners?: string[];
  partnersNote?: string;

  /* -- How do I use it? --------------------------------------------------- */
  process?: InnovationProcessStep[];
  processNote?: string;

  /* -- What's in it? ------------------------------------------------------ */
  components?: InnovationComponent[];
  componentsNote?: string;

  /* -- Where is it used? -------------------------------------------------- */
  sites?: InnovationSite[];
  sitesNote?: string;

  /* -- How have we tested it? --------------------------------------------- */
  testing?: InnovationTesting;
  testingNote?: string;
  /** Most important first; see {@link INNOVATION_PUBLICATION_LIMIT}. */
  publications?: PublicationRef[];
  publicationsNote?: string;

  /* -- Who has used it? --------------------------------------------------- */
  story?: InnovationStory;

  /* -- What builds on it? ------------------------------------------------- */
  related?: RelatedInnovationProject[];
  relatedNote?: string;

  /* -- How do I get it? --------------------------------------------------- */
  resources?: InnovationResource[];
  resourcesHeading?: string;
  resourcesNote?: string;

  /* -- Closing CTA -------------------------------------------------------- */
  cta?: PageCta;
};
