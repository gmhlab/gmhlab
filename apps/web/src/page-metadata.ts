import type { InnovationDetail, ProjectDetail } from "@gmhlab/blocks";
import type { Metadata } from "next";

/**
 * Every public page's search-result title and description, in one place.
 * Server-only: route `layout.tsx` files (and the server pages) export these,
 * since most page files are client components and cannot export metadata.
 *
 * Descriptions began from the old Wix site's (gwglobalmentalhealth.com,
 * pulled 2026-12-04) and were rewritten: Wix's ran past 200 characters and
 * named nothing specific. Rules for new ones:
 *   - 110–160 characters, so Google shows the whole thing.
 *   - Say what is on the page, with the words people search: places,
 *     intervention names (PM+, mhGAP), partners (WHO, UNICEF).
 *   - No counts that go stale ("389 papers", "eleven projects").
 *   - Name the Center once; the title already carries the site name.
 *
 * Index descriptions are written here, not read from @gmhlab/blocks' copy
 * constants: a server module that imports a value from the "use client"
 * blocks bundle gets a client reference, not the string. News articles use
 * their own `dek` (app/(site)/blog/[slug]/page.tsx).
 */

export const SITE_NAME = "GW Global Mental Health";

/** "Title | GW Global Mental Health", with matching Open Graph tags. */
export function pageMetadata(title: string, description: string, image?: string): Metadata {
  return {
    title: `${title} | ${SITE_NAME}`,
    description,
    openGraph: {
      title,
      description,
      siteName: SITE_NAME,
      type: "website",
      ...(image ? { images: [{ url: image }] } : {}),
    },
  };
}

/* ------------------------------------------------------------------ */
/* Home (the root layout's default, inherited by any page without one) */
/* ------------------------------------------------------------------ */

export const HOME_TITLE = "GW Center for Global Mental Health | George Washington University";

export const HOME_DESCRIPTION =
  "Research, training and capacity building from George Washington University's Center for Global Mental Health: care that works where specialists are scarce.";

/* ------------------------------------------------------------------ */
/* Index pages                                                          */
/* ------------------------------------------------------------------ */

export const INDEX_METADATA = {
  team: pageMetadata(
    "Our Team",
    "Meet the researchers, clinicians, staff and students of the GW Center for Global Mental Health, and the partners they work with from Nepal to Kenya to Uganda.",
  ),
  projects: pageMetadata(
    "Projects",
    "Trials, measurement studies and training programmes from the GW Center for Global Mental Health, in Nepal, Kenya, Uganda, Senegal, New York City and beyond.",
  ),
  innovations: pageMetadata(
    "Innovations",
    "Tools built with communities and tested in research, led by EQUIP: the WHO–UNICEF platform for competency-based training of mental health helpers.",
  ),
  publications: pageMetadata(
    "Publications",
    "Peer-reviewed research from the GW Center for Global Mental Health on stigma, adolescent depression, task-sharing and training, searchable by theme and year.",
  ),
  news: pageMetadata(
    "News",
    "News from the GW Center for Global Mental Health: events, awards, new research and reflections from our team and partners around the world.",
  ),
  contact: pageMetadata(
    "Contact",
    "Contact the GW Center for Global Mental Health about research partnerships, EQUIP training, students or media, and find where to get mental health support.",
  ),
} satisfies Record<string, Metadata>;

/* ------------------------------------------------------------------ */
/* Detail pages                                                         */
/* ------------------------------------------------------------------ */

/**
 * Written descriptions for detail pages, by slug. The record's tagline is
 * the fallback, but taglines are written for the page (no place names, no
 * acronyms spelled out), so a new project should get a line here too.
 */
const PROJECT_DESCRIPTIONS: Record<string, string> = {
  reshape:
    "A trial in Nepal bringing people with lived experience of mental illness into WHO mhGAP training, to reduce stigma among primary care providers.",
  "unicef-mmapp":
    "With UNICEF, validating brief depression and anxiety measures for adolescents aged 10–19 in Belize, Kenya, Nepal and South Africa.",
  equip:
    "Building and testing the WHO–UNICEF competency tools that show whether a helper can deliver psychological support safely, piloted in six countries.",
  "recoup-ny":
    "Training staff at New York City community organizations to deliver WHO's Problem Management Plus (PM+), in a trial of whether it eases clients' distress.",
  alive:
    "A pilot trial in Bogotá, Kathmandu and Cape Town pairing self-regulation skills with cash support for young teens in urban poverty, to prevent depression.",
  restore:
    "Offering WHO's Self-Help Plus through Senegal's national cash-transfer programme, delivered by community workers, in a pilot trial with the World Bank.",
  standstrong:
    "Using smartphone and wearable data to personalize care for postpartum depression in Nepal, in a pilot trial delivered with TPO Nepal in Pokhara.",
  "equip-su":
    "A measure of mental health care quality filled in by the people receiving it, co-designed with service users and managers in Liberia and Nepal.",
  hope:
    "An NIHR research group in Ethiopia, Ghana and Kenya working with people who are homeless and living with severe mental illness to build support on their terms.",
  idea:
    "Predicting which adolescents are most likely to develop depression from a few questions about their lives, with studies in Brazil, Nepal, Nigeria and the UK.",
  "scape-u":
    "A feasibility trial in central Uganda bringing people who have recovered from psychosis into health worker training and family home visits.",
};

const INNOVATION_DESCRIPTIONS: Record<string, string> = {
  equip:
    "EQUIP is the WHO–UNICEF competency-based training and supervision platform that helps non-specialist providers deliver psychological support safely and well.",
};

/** A sentence for a description: trailing punctuation guaranteed. */
const sentence = (text: string) => (/[.!?]$/.test(text) ? text : `${text}.`);

export function projectMetadata(detail: ProjectDetail): Metadata {
  const title = detail.expandedName
    ? `${detail.name}: ${detail.expandedName}`
    : detail.name;
  const description = PROJECT_DESCRIPTIONS[detail.slug] ?? sentence(detail.tagline);
  return pageMetadata(title, description, detail.heroImage);
}

export function innovationMetadata(detail: InnovationDetail): Metadata {
  const description = INNOVATION_DESCRIPTIONS[detail.slug] ?? sentence(detail.summary);
  return pageMetadata(detail.name, description, detail.heroImage);
}

/* ------------------------------------------------------------------ */
/* Structured data                                                      */
/* ------------------------------------------------------------------ */

/**
 * schema.org Organization, rendered once by (site)/layout.tsx so search
 * engines can tie the site, its logo, address and LinkedIn into one entity
 * (the knowledge panel).
 */
export function organizationJsonLd(origin: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ResearchOrganization",
    name: "GW Center for Global Mental Health",
    alternateName: "GW Global Mental Health",
    url: origin,
    logo: `${origin}/apple-icon.png`,
    description: HOME_DESCRIPTION,
    email: "globalmh@gwu.edu",
    address: {
      "@type": "PostalAddress",
      streetAddress: "2120 L St NW, 6th Floor",
      addressLocality: "Washington",
      addressRegion: "DC",
      postalCode: "20037",
      addressCountry: "US",
    },
    parentOrganization: {
      "@type": "CollegeOrUniversity",
      name: "The George Washington University",
      url: "https://www.gwu.edu",
    },
    sameAs: ["https://www.linkedin.com/company/gwglobalmentalhealth"],
  };
}
