/**
 * The content model for a *project detail* page — the contract the
 * `ProjectDetailPage` block renders.
 *
 * The records themselves are **content, not library code**, and live in the
 * consuming app (`apps/web/src/content/project-detail-data.ts`), which is
 * where their provenance is documented.
 *
 * ## Why this shape
 *
 * A typical research-centre project page publishes four things — a status
 * line, an abstract, a partner list and a publication list. That is a
 * *summary* of a study, and it is the same shape whether the project is a
 * clinical trial, a measurement-validation effort or a global training
 * platform.
 *
 * These projects are, almost without exception, **studies with protocols**:
 * they randomize something, enroll a population against written criteria, run
 * a schedule of assessments, and measure named outcomes with named
 * instruments. `ProjectDetail` models that protocol directly, so a detail page
 * can show how a study is designed rather than only asserting that it exists.
 * Every field below is optional except the identity block, and the page omits
 * the whole section when a field is absent — a platform project with no
 * eligibility criteria simply renders no eligibility section rather than an
 * empty heading.
 *
 * ## Two things are deliberately stored as references, not restated
 *
 *   - **Publications.** `publications` holds slugs into a bibliography, so the
 *     evidence section renders real journals, DOIs, citation counts and
 *     open-access status instead of a restated list that drifts. The optional
 *     `note` records what a work *is* to this project (its trial protocol, its
 *     pilot, its primary outcomes) — a relationship the bibliography does not
 *     carry.
 *   - **Related projects.** `relatedSlugs` indexes the portfolio, so a related
 *     card's name and tagline stay in step with it.
 *
 * Both resolve at render time and both fail soft: an unknown slug is skipped,
 * never rendered as a broken row.
 */

import { FEATURED_PUBLICATION_LIMIT } from "@gmhlab/core";
import type { Project, ProjectStatus } from "./projects-types";
import {
  resolvePublicationRefs,
  type Publication,
  type PublicationRef,
  type ResolvedPublication,
} from "../publications/publications-types";
import type { PageCta } from "../shared/page-copy";

/** A headline quantity — enrollment targets, sites, duration. */
export type ProjectFigure = {
  value: string;
  label: string;
  /** Qualifies the number so it is never read as a result. */
  note?: string;
};

/** A term/detail pair in the hero's identity rail. */
export type ProjectFact = { term: string; detail: string };

/** One arm of a randomized comparison. */
export type ProjectArm = {
  name: string;
  abbr?: string;
  body: string;
  /** The arm under test, styled as the emphasis of the pair. */
  isIntervention?: boolean;
};

/** A named component of the implementation strategy. */
export type StrategyElement = { term: string; body: string };

/** An instrument used to assess an objective. */
export type Measure = {
  /** The acronym the field uses, where there is one. */
  abbr?: string;
  name: string;
  detail?: string;
};

/**
 * A study objective. `rank` is the protocol's own primary/secondary
 * designation, not an editorial ordering — it governs statistical power, so it
 * is rendered as a label rather than implied by position.
 *
 * Omit `rank` when the source does not rank its objectives (a validation
 * protocol, a development programme): inventing one would claim a powered
 * endpoint that does not exist. Unranked objectives render with their number
 * only, and the section stops describing the ranks as the protocol's.
 */
export type Objective = {
  rank?: "primary" | "secondary";
  title: string;
  /** A hypothesis qualifier, e.g. a non-inferiority statement. */
  note?: string;
  measures: Measure[];
};

/**
 * A population followed through the study on its own schedule. Tracks are
 * placed by their order in `tracks` — the first on the left of the spine, the
 * second on the right — never by `id`, so ids are free for the record to name.
 * A single track renders as one rail.
 */
export type StudyTrack = {
  id: string;
  label: string;
  /** Who is enrolled on this track. */
  population: string;
};

/**
 * One row of the assessment schedule. `point` is an assessment timepoint and
 * carries the protocol's own code (T0, T1, …); `phase` is the interval of
 * activity between two timepoints and has no code because nothing is measured
 * at it. A `point` without a code is a dated milestone, drawn as a plain node —
 * leave `code` off rather than inventing numbering the source does not use.
 */
export type TimelineEntry = {
  kind: "point" | "phase";
  /** Matches a `StudyTrack.id`. */
  track: string;
  /** Present on `point` entries only. */
  code?: string;
  when: string;
  title: string;
  detail?: string;
  /** Sub-populations an assessment is completed with. */
  cohorts?: string[];
};

export type EligibilityGroup = {
  group: string;
  criteria: string[];
};

/**
 * A publication slug plus what that work is to this project. Structurally the
 * shared `PublicationRef`; kept as a named alias because the detail record
 * reads better with it.
 */
export type ProjectPublicationRef = PublicationRef;

export type ProjectResource = {
  label: string;
  href: string;
  /**
   * Distinguishes a PDF download from an outbound page; `page` is a page on
   * the same site (e.g. the project's innovation page).
   */
  kind?: "document" | "site" | "page";
};

/**
 * The one resource a page leads with, in a warm Buff panel straight under
 * the hero: a newly released output (a manual, a toolkit) the project wants
 * people to take away. The everyday reading list is `resources`; list the
 * file there too, so it is still found at the foot of the page.
 */
export type ProjectSpotlight = {
  /** The small label over the title. Defaults to "Featured resource". */
  eyebrow?: string;
  title: string;
  /** The document's subtitle, set under the title. */
  subtitle?: string;
  summary: string;
  href: string;
  /**
   * Defaults to `document`: a file the button downloads. `site` opens the
   * publisher's own page in a new tab instead (a document it hosts, so
   * readers get the current edition from the source).
   */
  kind?: ProjectResource["kind"];
  /** Button label. Defaults to "Download PDF" for a document, else "Open". */
  action?: string;
  /** The name a downloaded document is saved under. Defaults to the title. */
  fileName?: string;
  /** Who made it, as a line under the summary. */
  credit?: string;
  /** Short facts beside the button: format and size, pages, licence. */
  meta?: string[];
  /**
   * The document's own cover colour, as a CSS background (a colour or a
   * gradient), so the panel looks like the file it offers. With one, the
   * lettering is black and white; omit it for the brand's Buff panel. A
   * publication's colours, never a way to re-theme a page.
   */
  ground?: string;
  /**
   * Artwork from the document itself (a transparent PNG cut from its cover),
   * shown in place of the book glyph and bled off the panel's bottom-left
   * corner the way it runs off the cover. Decorative: it takes no alt text.
   */
  illustration?: string;
  /**
   * The document's own lettering (an SVG of its cover type), set large in
   * place of the book glyph, with no tile. Decorative: the title says it.
   */
  mark?: string;
};

/** One headline number inside a finding. */
export type FindingStat = {
  value: string;
  label: string;
};

/**
 * One published result: a site, a pilot or a sub-study, with the numbers it
 * reported. `source` is a slug into the bibliography, resolved at render time
 * like `publications`, so the citation under a finding is the real record and
 * an unknown slug simply drops the citation line.
 */
export type ProjectFinding = {
  heading: string;
  /** Instrument, language, sample — what the numbers are numbers of. */
  context?: string;
  stats?: FindingStat[];
  takeaway: string;
  source?: string;
};

export type ProjectContact = {
  name: string;
  role?: string;
  email: string;
};

export type ProjectDetail = {
  /** Matches a `Project.slug` in `PROJECTS`. */
  slug: string;
  name: string;
  /** Expansion of the acronym, where the name is one. */
  expandedName?: string;
  tagline: string;
  status: ProjectStatus;
  /** The organisation's own wording, e.g. "Enrollment closed". */
  statusLabel: string;
  /** The opening paragraph: what the study is, in one breath. */
  lede: string;
  /**
   * Hero background photograph, shown in the brand duotone under the hero's
   * contour lines. Omit for the contours alone.
   */
  heroImage?: string;
  /**
   * A resource highlighted under the hero (see `ProjectSpotlight`), or a
   * pair of them, set side by side as two cover-coloured panels.
   */
  spotlight?: ProjectSpotlight | ProjectSpotlight[];
  facts: ProjectFact[];
  figures?: ProjectFigure[];
  /** Paragraphs establishing the problem the study addresses. */
  rationale?: string[];
  arms?: ProjectArm[];
  strategy?: {
    heading: string;
    body: string[];
    elements?: StrategyElement[];
  };
  /** Label above the arm cards. Defaults to "What the trial compares". */
  armsLabel?: string;
  objectives?: Objective[];
  /**
   * Subheading for the objectives section. Omit for the default, which
   * describes the ranks as the protocol's when any objective carries one.
   */
  objectivesNote?: string;
  hypotheses?: string[];
  tracks?: StudyTrack[];
  timeline?: TimelineEntry[];
  /**
   * Heading for the schedule. Defaults to "Assessment schedule"; a programme
   * whose timeline is its history rather than a protocol names it here.
   */
  timelineHeading?: string;
  /** Subheading for the schedule. Omit for a default fitted to the track count. */
  timelineNote?: string;
  eligibility?: EligibilityGroup[];
  /** Subheading for the eligibility section. */
  eligibilityNote?: string;
  /**
   * Published results. Rendered as "What it found", one card per finding,
   * after the schedule and eligibility and before the publication list.
   */
  findings?: ProjectFinding[];
  /** Subheading for the findings section. */
  findingsNote?: string;
  publications?: ProjectPublicationRef[];
  /** Subheading for the published-work section — what these works are to the project. */
  publicationsNote?: string;
  partners?: string[];
  resources?: ProjectResource[];
  contact?: ProjectContact;
  relatedSlugs?: string[];
  /**
   * The closing call to action. Omit for the GW Center's default, built from
   * the record ("Work with us on {name}", a "Contact the project" button when
   * `contact` is set, then the Center's address — see `gmhProjectDetailCta`);
   * `null` ends the page after related projects.
   */
  cta?: PageCta | null;
};

/* -- Resolving references ------------------------------------------------- */

export type ResolvedProjectPublication = ResolvedPublication;

/**
 * Resolve a detail record's publication slugs against a bibliography, newest
 * first. The bibliography is passed in rather than imported: the records are
 * the consuming app's content, not this package's.
 */
export function resolveProjectPublications(
  detail: ProjectDetail,
  publications: Publication[],
): ResolvedProjectPublication[] {
  return resolvePublicationRefs(detail.publications, publications);
}

/**
 * Which of a project's works its page features, and the rest. `chosen` is
 * what the project's admins picked (slugs, in order); any that aren't the
 * project's works are ignored, and the remaining places fill in the order the
 * *record* lists its works — a record leads with its protocol or development
 * paper, which newest-first would bury. With nothing chosen that order alone
 * decides. The rest keep the resolver's newest-first order.
 */
export function featuredProjectPublications(
  detail: ProjectDetail,
  publications: Publication[],
  chosen: string[] = [],
): { featured: ResolvedProjectPublication[]; rest: ResolvedProjectPublication[]; all: ResolvedProjectPublication[] } {
  const all = resolveProjectPublications(detail, publications);
  const bySlug = new Map(all.map((entry) => [entry.publication.slug, entry]));
  const picked = chosen.flatMap((slug) => bySlug.get(slug) ?? []);
  const recordOrder = (detail.publications ?? []).flatMap((ref) => bySlug.get(ref.slug) ?? []);
  const featured = [...new Set([...picked, ...recordOrder])].slice(0, FEATURED_PUBLICATION_LIMIT);
  return { featured, rest: all.filter((entry) => !featured.includes(entry)), all };
}

/** Resolve related project slugs against a portfolio, preserving order. */
export function resolveRelatedProjects(
  detail: ProjectDetail,
  projects: Project[],
): Project[] {
  const bySlug = new Map(projects.map((p) => [p.slug, p]));
  return (detail.relatedSlugs ?? [])
    .map((slug) => bySlug.get(slug))
    .filter((project): project is Project => Boolean(project));
}
