import type { InnovationDetail, ProjectDetail } from "@gmhlab/blocks";
import type { Metadata } from "next";

/**
 * Search-result titles and descriptions for the public pages. Server-only:
 * route `layout.tsx` files export these, since most page files are client
 * components and cannot export metadata themselves.
 *
 * Index descriptions are written here, not read from @gmhlab/blocks' copy
 * constants: a server module that imports a value from the "use client"
 * blocks bundle gets a client reference, not the string.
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
      ...(image ? { images: [{ url: image }] } : {}),
    },
  };
}

/** A sentence for a description: trailing punctuation guaranteed. */
const sentence = (text: string) => (/[.!?]$/.test(text) ? text : `${text}.`);

export function projectMetadata(detail: ProjectDetail): Metadata {
  const title = detail.expandedName
    ? `${detail.name}: ${detail.expandedName}`
    : detail.name;
  return pageMetadata(title, sentence(detail.tagline), detail.heroImage);
}

export function innovationMetadata(detail: InnovationDetail): Metadata {
  return pageMetadata(detail.name, sentence(detail.summary), detail.heroImage);
}

export const INDEX_METADATA = {
  team: pageMetadata(
    "Our Team",
    "Researchers, clinicians and students at the GW Center for Global Mental Health, working with partners worldwide to make mental health care equitable.",
  ),
  projects: pageMetadata(
    "Projects",
    "Trials, measurement studies and training platforms from the GW Center for Global Mental Health, building care that works where specialists are scarce.",
  ),
  innovations: pageMetadata(
    "Innovations",
    "Tools developed with communities and tested in research, including the WHO–UNICEF EQUIP platform for competency-based training.",
  ),
  publications: pageMetadata(
    "Publications",
    "Peer-reviewed research from the GW Center for Global Mental Health and its collaborators, searchable by theme, year and method.",
  ),
} satisfies Record<string, Metadata>;
