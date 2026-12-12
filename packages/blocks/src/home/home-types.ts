/**
 * The contract for `HomePage` — a research centre's landing page.
 *
 * Like the other GW page blocks, the renderer names no organisation: every
 * string, number and link arrives in a `HomeContent` record. Everything except
 * `hero` and `stats` is optional, and each section renders only when its
 * record is present, so a site without partners or a pull quote simply has no
 * such section rather than an empty heading.
 */

import type { ResearchGlyphName } from "@gmhlab/ui";
import type { SceneName } from "../shared/scenes";

export type HomeLink = {
  label: string;
  href: string;
};

export type HomeImage = {
  src: string;
  /** Empty string for a purely decorative image. */
  alt: string;
  caption?: string;
};

export type HomeHero = {
  eyebrow?: string;
  /** The headline. */
  title: string;
  /**
   * A substring of `title` to set in gold italic — the one phrase the
   * headline turns on. Must appear verbatim in `title`; if it does not, the
   * title renders plain rather than throwing.
   */
  emphasis?: string;
  lede: string;
  primary: HomeLink;
  secondary?: HomeLink;
  /**
   * A photograph beside the copy, in full colour in a lit frame. Omit it and
   * the GMH mark stands large in that place.
   */
  image?: HomeImage;
  /**
   * A photograph across the whole hero, in full colour under a navy fade from
   * the left. The mark sits high on the right, so pick one with open space
   * there (sky, not the subject). Decorative (no alt text); independent of
   * `image`.
   */
  background?: string;
};

export type HomeStat = {
  /** Display value, as written ("343", "2,400+"). Shown in the hero as a glass tile. */
  value: string;
  label: string;
};

/**
 * The signature figure: `total` people drawn as a field, `reached` of them
 * lit gold. Put the citation in `source` — a figure like this is only as
 * honest as the number behind it.
 */
export type HomeGap = {
  eyebrow?: string;
  heading: string;
  body: string;
  total: number;
  reached: number;
  reachedLabel: string;
  unreachedLabel: string;
  source?: string;
};

export type HomeFocusItem = {
  /** Small gold kicker above the heading. */
  tag: string;
  heading: string;
  body: string;
  href: string;
  linkLabel?: string;
  /**
   * The card's cover. A photograph when there is a real one (full colour
   * under a navy fade, the glyph in its badge); otherwise the graphics-kit
   * glyph as cover art, big and faint behind a crisp one. `image` wins when
   * both are set.
   */
  image?: HomeImage;
  glyph?: ResearchGlyphName;
  /**
   * An illustration instead (the shared `Scene`), with the heading set over
   * it. Wins over `image` and `glyph`. Give every card one or none — one
   * picture language per grid.
   */
  scene?: SceneName;
};

/**
 * One way the organisation works — a photograph with the work it stands for.
 * Rendered in natural colour: these are the page's people, and the duotone
 * is kept for backdrops.
 */
export type HomeApproachItem = {
  heading: string;
  body?: string;
  /** Short list under the body — the concrete activities. */
  points?: string[];
  image?: HomeImage;
};

export type HomeSectionHead = {
  eyebrow?: string;
  heading: string;
  lede?: string;
};

/** A place the work happens. */
export type HomeMapSite = {
  /** Country name, as the page should say it. */
  country: string;
  /** ISO 3166-1 alpha-2 code ("NP"): which of the map's dots are this country. */
  countryCode: string;
  /**
   * The city or district, where the source names one. Omit it and the marker is
   * labelled with the country alone, so the map never claims more precision
   * than the record has. `lat`/`lng` are then just somewhere sensible inside it.
   */
  place?: string;
  lat: number;
  lng: number;
};

export type HomeMapProject = {
  slug: string;
  name: string;
  tagline: string;
  href: string;
  /** The project's own square logo. */
  logo?: string;
  /** Small label over the name ("Active"). */
  status?: string;
  sites: HomeMapSite[];
  /**
   * The project runs everywhere rather than at its sites: all the land glows,
   * the camera stays back, and the row says `reach`.
   */
  worldwide?: boolean;
  /** Replaces the row's derived "Nepal" / "3 countries". */
  reach?: string;
  /** Says what the marked sites are ("Piloted in"). Default "Sites". */
  sitesLabel?: string;
};

/**
 * The interactive world map: the projects down the side, the world as a field
 * of dots that lights up where the chosen one works.
 */
export type HomeMap = HomeSectionHead & {
  projects: HomeMapProject[];
};

export type HomeQuote = {
  /** Kicker above the quote. The quote itself is the heading here. */
  eyebrow?: string;
  quote: string;
  name: string;
  role?: string;
  /** Paragraph under the attribution. */
  body?: string;
  action?: HomeLink;
  image?: HomeImage;
};

export type HomePartner = {
  name: string;
  detail?: string;
};

export type HomeCallToAction = {
  heading: string;
  body: string;
  action: HomeLink;
};

export type HomeContent = {
  hero: HomeHero;
  stats: HomeStat[];
  gap?: HomeGap;
  approach?: HomeSectionHead & {
    items: HomeApproachItem[];
    action?: HomeLink;
  };
  focus?: HomeSectionHead & { items: HomeFocusItem[] };
  map?: HomeMap;
  quote?: HomeQuote;
  partners?: HomeSectionHead & { items: HomePartner[] };
  cta?: HomeCallToAction;
};

/**
 * Splits `title` around `emphasis` for rendering. Returns the title whole
 * when there is no emphasis or it does not occur, so a typo degrades to a
 * plain headline.
 */
export function splitEmphasis(
  title: string,
  emphasis?: string,
): [before: string, emphasised: string, after: string] | [whole: string] {
  if (!emphasis) return [title];
  const at = title.indexOf(emphasis);
  if (at === -1) return [title];
  return [
    title.slice(0, at),
    emphasis,
    title.slice(at + emphasis.length),
  ];
}

/**
 * Which cells of the gap field are lit. A deterministic stride scatter rather
 * than a cluster, so the reached minority reads as distributed through the
 * population — and the same on server and client, so it never mismatches on
 * hydration.
 */
export function gapLitCells(total: number, reached: number): Set<number> {
  const lit = new Set<number>();
  const n = Math.max(0, Math.min(reached, total));
  if (n === 0) return lit;
  const stride = Math.max(1, Math.floor(total / n));
  for (let i = 0; i < n; i++) {
    lit.add((i * stride + (i % Math.max(1, stride - 1))) % total);
  }
  // Collisions are only possible when stride is 1; fill any shortfall.
  for (let i = 0; lit.size < n; i++) lit.add(i);
  return lit;
}

/** The project's countries, each once, in the record's order. */
export function mapProjectCountries(project: HomeMapProject): string[] {
  return [...new Set(project.sites.map((site) => site.country))];
}

/** The short "where" beside a project's name in the map's list. */
export function mapProjectReach(project: HomeMapProject): string {
  if (project.reach) return project.reach;
  if (project.worldwide) return "Worldwide";
  const countries = mapProjectCountries(project);
  return countries.length === 1 ? countries[0] : `${countries.length} countries`;
}

export type HomeMapCountry = {
  code: string;
  name: string;
  lat: number;
  lng: number;
  /** Slugs of the projects that work there, in portfolio order. */
  projects: string[];
};

/**
 * The map's lights at rest: one per country, at the middle of its sites, west
 * to east (the order the arrow keys walk them).
 */
export function mapCountries(projects: HomeMapProject[]): HomeMapCountry[] {
  const found = new Map<string, { name: string; sites: HomeMapSite[]; projects: Set<string> }>();
  for (const project of projects) {
    for (const site of project.sites) {
      const entry = found.get(site.countryCode) ?? {
        name: site.country,
        sites: [],
        projects: new Set<string>(),
      };
      entry.sites.push(site);
      entry.projects.add(project.slug);
      found.set(site.countryCode, entry);
    }
  }
  return [...found]
    .map(([code, { name, sites, projects: slugs }]) => ({
      code,
      name,
      lat: sites.reduce((sum, s) => sum + s.lat, 0) / sites.length,
      lng: sites.reduce((sum, s) => sum + s.lng, 0) / sites.length,
      projects: [...slugs],
    }))
    .sort((a, b) => a.lng - b.lng);
}
