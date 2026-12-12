import type { CareNotice } from "../contact/contact-types";
import type { PageCta } from "./page-copy";

/**
 * The GW Center for Global Mental Health's own copy — the default voice of
 * every page block in this package.
 *
 * @gmhlab/blocks is GMH Lab's design system, and teams that adopt it should be
 * able to see whose work they are building on, so the blocks render the
 * Center's wording unless told otherwise. Each copy prop follows one rule:
 *
 *   - omit it      → the Center's default, from this file
 *   - pass a value → your own copy replaces it
 *   - pass `null`  → the section or line is not rendered
 *
 * Kept out of the defaults on purpose: anything that makes a factual claim
 * about a specific dataset (the publications page's provenance `note`), since
 * it would be false when rendered over another team's records — and any
 * promise only an inbox's owner can make (the contact page's `replyTime`).
 */

export const GMH_CONTACT_EMAIL = "globalmh@gwu.edu";

/**
 * The contact form rather than a `mailto:`, which does nothing visible on a
 * computer with no mail app set up. The form emails the same inbox.
 */
const writeToTheCenter = {
  label: "Write to the Center",
  href: "/contact#contact-form",
};

export const GMH_PROJECTS_COPY = {
  subtitle:
    "Research and implementation initiatives building mental health care that works where specialists are scarce — from cluster-randomized trials to a global training platform.",
  partnersSubheading:
    "The organizations funding and delivering this work alongside the Center",
  cta: {
    heading: "Looking to collaborate?",
    body: "We partner with universities, ministries, and community organizations to adapt, deliver, and evaluate mental health care in low-resource settings.",
    actions: [
      writeToTheCenter,
      { label: "Read our publications", href: "/publications", variant: "secondary" },
    ],
  } satisfies PageCta,
};

export const GMH_PUBLICATIONS_COPY = {
  subtitle:
    "Peer-reviewed research from the Center and its collaborators — trials, measurement studies, and implementation work across global mental health.",
  centerBadge: "Center publication",
  cta: {
    heading: "Work with our researchers",
    body: "We collaborate on trials, measurement studies, and implementation research across low- and middle-income settings.",
    actions: [
      writeToTheCenter,
      { label: "Browse our projects", href: "/projects", variant: "secondary" },
    ],
  } satisfies PageCta,
};

export const GMH_INNOVATIONS_COPY = {
  subtitle:
    "Scalable tools and technologies developed through community partnership and rigorous research to close the global mental health treatment gap.",
  listHeading: "Our Tools & Technologies",
  listSubheading:
    "Evidence-based solutions designed for low-resource settings worldwide",
  cta: {
    heading: "Implement Our Innovations",
    body: "Interested in using EQUIP, our assessment tools, or other innovations in your setting? We provide training, consultation, and implementation support.",
    // Deep links into the contact page with the EQUIP route already chosen.
    actions: [
      { label: "Request Training", href: "/contact?topic=equip#contact-form" },
      { label: "Contact Us", href: "/contact", variant: "secondary" },
    ],
  } satisfies PageCta,
};

export const GMH_CONTACT_COPY = {
  subtitle:
    "We partner with universities, ministries, NGOs and people with lived experience to make mental health care work where specialists are scarce. Tell us what you have in mind.",
  topicsEyebrow: "Work with us",
  topicsHeading: "What are you reaching out about?",
  topicsSubheading:
    "Pick the closest match. Each one says what we can offer, and helps your message reach the right person.",
  formHeading: "Send us a message",
  /**
   * First on the page, above the form, because people looking for help land
   * here. 988 is US-only; findahelpline.com covers the rest of the audience,
   * most of which is outside the US.
   */
  careNotice: {
    heading: "Looking for mental health support?",
    body: "The Center is a research group, not a care provider. We can't offer clinical services or crisis support, and this inbox isn't watched around the clock.",
    resources: [
      {
        label: "Call 988",
        detail: "988 Suicide & Crisis Lifeline · US, 24/7",
        href: "tel:988",
      },
      {
        label: "Text 988",
        detail: "Prefer to type? Text the same line",
        href: "sms:988",
      },
      {
        label: "Find a helpline",
        detail: "Free, confidential support outside the US · findahelpline.com",
        href: "https://findahelpline.com",
      },
    ],
    emergency:
      "If you or someone else is in immediate danger, call your local emergency number (911 in the US).",
  } satisfies CareNotice,
};

export const GMH_TEAM_COPY = {
  subtitle:
    "Researchers, clinicians and students working with partners worldwide to make mental health care equitable where specialists are scarce.",
  cta: {
    heading: "Looking to collaborate?",
    body: "We work with universities, ministries and community organizations, and welcome enquiries from prospective students and fellows.",
    actions: [
      writeToTheCenter,
      { label: "Browse our projects", href: "/projects", variant: "secondary" },
    ],
  } satisfies PageCta,
};

export const GMH_NEWS_COPY = {
  subtitle:
    "Events, awards, research and reflections from the Center's team and the partners we work with.",
  /** Who a story with no author is credited to. */
  organizationName: "GW Center for Global Mental Health",
  cta: {
    heading: "Have news to share?",
    body: "An event, a new paper, a milestone in the field: team members can send us a story and its photos for the site.",
    actions: [
      {
        label: "Send us a story",
        href: `mailto:${GMH_CONTACT_EMAIL}?subject=${encodeURIComponent("News story for the website")}`,
      },
      { label: "Meet the team", href: "/team", variant: "secondary" },
    ],
  } satisfies PageCta,
};

/**
 * The project detail page's default CTA, built from the record: a "Contact
 * the project" button when the record names a contact, then the Center.
 */
export function gmhProjectDetailCta(detail: {
  name: string;
  contact?: { email: string };
}): PageCta {
  return {
    heading: `Work with us on ${detail.name}`,
    body: "We share protocols, training materials and measurement tools with teams adapting this work to their own setting.",
    actions: [
      ...(detail.contact
        ? [
            {
              label: "Contact the project",
              href: `mailto:${detail.contact.email}`,
              variant: "secondary" as const,
            },
          ]
        : []),
      { ...writeToTheCenter, variant: "outline" as const },
    ],
  };
}

/**
 * The member workspace (dashboard). Every string here is a default the
 * dashboard blocks take as an overridable prop.
 */
export const GMH_DASHBOARD_COPY = {
  /** Sidebar wordmark: eyebrow over name. */
  workspaceEyebrow: "GMH Lab",
  workspaceName: "Workspace",
  /** Sign-in screen. */
  authHeadline: "Tools, training and resources for everyone working with the Center.",
  authBody:
    "Sign up free to use the brand studio, the slide and graphics kits, and the EQUIP Academy. Partners and staff get their project rooms once approved.",
  /** The organisation lines in the email signature and slide footers. */
  organisation: "Center for Global Mental Health",
  institution: "The George Washington University",
  school: "School of Medicine and Health Sciences",
  /** Storefront honesty line — the store takes no payment. */
  storeNote: "Demo storefront: no payment is taken and nothing is charged.",
};
