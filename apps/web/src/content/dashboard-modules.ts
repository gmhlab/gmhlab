import type { DashboardAnnouncement, DashboardEvent, DashboardModule } from "@gmhlab/blocks";
import type { PricingPlans, Product } from "@gmhlab/core";

/**
 * The workspace's module catalogue, its storefront plans and the home
 * noticeboard. The record types are the blocks' contract
 * (`packages/blocks/src/dashboard/dashboard-types.ts`); access is core's
 * `Access`, checked by core's `canAccess`.
 *
 * Provenance: everything here is the workspace's own product copy, written
 * for the 2026-10-31 dashboard build. **Prices are a storefront demo** — no
 * payment is taken, nothing is sold, and the Center has not decided to charge
 * for anything. Swap `price`/`DASHBOARD_PLANS` for real values (or drop the
 * storefront) before launch. The noticeboard is invented too.
 */

/**
 * The storefront and cart switch. Off (2026-11-20): the Plans & store section,
 * the top-bar bag, the cart drawer and "Buy it alone" are hidden, not deleted.
 * Set to true to bring them all back.
 */
export const STORE_ENABLED = false;

/**
 * The learning switch. Off (2026-12-03): EQUIP Academy and everything under
 * `/dashboard/equip` (the courses, the practice studio, the rating pack and
 * Cohort insights) is hidden, not deleted — the sidebar loses its Learn
 * group, the home its course progress, and the routes redirect to
 * `/dashboard` (`equip/layout.tsx`). The courses, progress service and
 * photos stay in place. Set to true to bring them all back.
 */
export const EQUIP_ENABLED = false;

const isLearning = (href: string) => href.startsWith("/dashboard/equip");

/** Every module, learning included, whatever `EQUIP_ENABLED` says. */
export const ALL_DASHBOARD_MODULES: DashboardModule[] = [
  {
    id: "equip",
    icon: "training",
    title: "EQUIP Academy",
    tagline: "Competency-based training for helpers",
    description:
      "Courses on foundational helping skills, structured role plays and competency assessment, with a practice studio for rating sessions against expert scores.",
    href: "/dashboard/equip",
    category: "Training",
    art: { kind: "glyph", name: "competency" },
    scene: "conversation",
    access: { kind: "open" },
    includes: ["Foundational helping skills, free", "Practice rating studio", "Certificates of completion"],
    nav: "Learn",
  },
  {
    id: "signature",
    icon: "mail",
    title: "Email signature",
    tagline: "A consistent sign-off for everyone",
    description:
      "Pick a layout with the GMH mark or crest, fill in your details, and copy a signature that pastes cleanly into Outlook and Gmail.",
    href: "/dashboard/signature",
    category: "Brand",
    art: { kind: "shape", name: "pill" },
    scene: "letter",
    access: { kind: "open" },
    includes: ["Four layouts, three with the logo", "Outlook and Gmail ready", "Copies as rich text"],
    nav: "Create",
  },
  {
    id: "graphics",
    icon: "shapes",
    title: "Graphics kit",
    tagline: "Glyphs, shapes and backdrops",
    description:
      "Every graphic in the GMH kit, previewed on light, dark and navy grounds and downloadable as SVG with the brand colours baked in.",
    href: "/dashboard/graphics",
    category: "Brand",
    art: { kind: "shape", name: "rising-rings" },
    scene: "cut-paper",
    access: { kind: "open" },
    includes: ["11 research glyphs", "8 brand shapes", "SVG download"],
    nav: "Create",
  },
  {
    id: "brand",
    icon: "palette",
    title: "Brand studio",
    tagline: "Navy, gold and how to use them",
    description:
      "GW's palette and the navy island, read live from the design tokens: the rules that keep gold and blue legible, a contrast checker for the page or a navy band, and the type, corner and elevation scales — copy any value in one click.",
    href: "/dashboard/brand",
    category: "Brand",
    art: { kind: "shape", name: "quarter-sun" },
    scene: "swatches",
    access: { kind: "open" },
    includes: ["Live colour tokens", "Contrast checker", "Do and don't examples"],
    nav: "Create",
  },
  {
    id: "slides",
    icon: "slides",
    title: "Slide studio",
    tagline: "On-brand decks in minutes",
    description:
      "Build title, statement and stat slides from a form, export a real PowerPoint file, and follow the step-by-step tutorial for building your own.",
    href: "/dashboard/slides",
    category: "Brand",
    art: { kind: "shape", name: "arch" },
    scene: "presentation",
    access: { kind: "open" },
    includes: ["PowerPoint export", "Five slide layouts", "PowerPoint tutorial"],
    nav: "Create",
  },
  {
    id: "competency-pack",
    icon: "training",
    title: "Role-play rating pack",
    tagline: "Printable forms and scripted role plays",
    description:
      "Rating sheets for every competency, six scripted role plays with actor notes, and a facilitator's guide for running assessments in a workshop.",
    href: "/dashboard/equip/practice",
    category: "Training",
    art: { kind: "glyph", name: "measurement" },
    scene: "rating",
    access: { kind: "plan", plan: "practitioner" },
    price: 29,
    includes: ["8 competency rating sheets", "6 scripted role plays", "Facilitator's guide"],
    // No `nav`: it lives inside another module's page.
  },
  {
    id: "templates",
    icon: "slides",
    title: "Posters & one-pagers",
    tagline: "Conference-ready layouts",
    description:
      "Poster, one-pager and report-cover templates in the lab's grid, with guidance on figures, logos and partner lockups.",
    href: "/dashboard/slides#templates",
    category: "Brand",
    art: { kind: "shape", name: "brackets" },
    scene: "posters",
    access: { kind: "plan", plan: "practitioner" },
    price: 19,
    includes: ["A0 and 48×36 posters", "Project one-pager", "Report cover"],
    // No `nav`: it lives inside another module's page.
  },
  {
    id: "photos",
    icon: "images",
    title: "Photo library",
    tagline: "Consented images for lab use",
    description:
      "The lab's photographs with credits, tags and recorded consent. Upload your own from the field; nothing goes in without consent.",
    href: "/dashboard/photos",
    category: "Media",
    art: { kind: "glyph", name: "lived-experience" },
    scene: "photographs",
    access: { kind: "project" },
    includes: ["Search by tag", "Credit and consent on every photo", "Field uploads"],
    nav: "Workspace",
  },
  {
    id: "projects",
    icon: "folder",
    title: "Project rooms",
    tagline: "Resources for each project's partners",
    description:
      "One room per project you partner on: protocols, training materials, measures and contacts, kept apart so each team sees its own.",
    href: "/dashboard/projects",
    category: "Projects",
    art: { kind: "glyph", name: "community" },
    scene: "village",
    access: { kind: "project" },
    includes: ["Protocols and measures", "Partner contacts", "Shared files"],
    nav: "Workspace",
  },
  {
    id: "cohorts",
    icon: "chart",
    title: "Cohort insights",
    tagline: "Competency growth across a team",
    description:
      "Track a training cohort's competency ratings over time and see which skills need another session.",
    href: "/dashboard/equip",
    category: "Training",
    art: { kind: "glyph", name: "sensing" },
    scene: "cohort",
    access: { kind: "plan", plan: "institution" },
    includes: ["Team seats", "Before/after comparisons", "Export to CSV"],
    soon: true,
    // No `nav`: it lives inside another module's page.
  },
  {
    id: "onboarding",
    icon: "book",
    title: "Lab handbook",
    tagline: "Policies, authorship and your first week",
    description:
      "Data handling, authorship norms, travel and the new-starter checklist, in one place for staff.",
    href: "/dashboard/handbook",
    category: "Lab",
    art: { kind: "glyph", name: "publication" },
    scene: "handbook",
    access: { kind: "tier", min: "staff" },
    includes: ["New-starter checklist", "Data handling policy", "Authorship norms"],
    nav: "Lab",
  },
  {
    id: "reviews",
    icon: "shield",
    title: "Reviews",
    tagline: "Approve bios and access requests",
    description:
      "The admin queue: profile changes waiting to go public, and members asking to join a project or the staff.",
    href: "/dashboard/admin",
    category: "Lab",
    art: { kind: "shape", name: "held" },
    scene: "review",
    access: { kind: "tier", min: "admin" },
    includes: ["Bio review with a diff", "Access requests"],
    nav: "Lab",
  },
  {
    id: "project-admins",
    icon: "users",
    title: "Project admins",
    tagline: "Choose who runs each project room",
    description:
      "Assign each project's admins: they post to its room's message board and choose the publications its page features.",
    href: "/dashboard/project-admins",
    category: "Lab",
    art: { kind: "glyph", name: "community" },
    scene: "keys",
    access: { kind: "tier", min: "admin" },
    includes: ["Admins per project", "Message board and featured publications rights"],
    nav: "Lab",
  },
];

/** The storefront's plans (core's `PricingPlan` shape). Demo prices. */
export const DASHBOARD_PLANS: PricingPlans = {
  monthly: [
    {
      id: "member-monthly",
      name: "Member",
      description: "Everything you need to work on-brand and start training.",
      price: 0,
      currency: "$",
      interval: "month",
      features: [
        "Brand studio, graphics kit and slide studio",
        "Foundational helping skills course",
        "Email signature generator",
      ],
      sku: "member",
    },
    {
      id: "practitioner-monthly",
      name: "Practitioner",
      description: "For trainers and supervisors running EQUIP with their teams.",
      price: 9,
      currency: "$",
      interval: "month",
      features: [
        "Every EQUIP Academy course",
        "Certificates of completion",
        "Role-play rating pack",
        "Posters and one-pager templates",
      ],
      popular: true,
      sku: "practitioner",
    },
    {
      id: "institution-monthly",
      name: "Institution",
      description: "For programmes training whole cohorts of helpers.",
      price: 39,
      currency: "$",
      interval: "month",
      features: [
        "Everything in Practitioner",
        "Ten team seats",
        "Cohort insights (coming soon)",
        "Onboarding call with the lab",
      ],
      sku: "institution",
    },
  ],
  annual: [
    {
      id: "member-annual",
      name: "Member",
      description: "Everything you need to work on-brand and start training.",
      price: 0,
      currency: "$",
      interval: "year",
      features: [
        "Brand studio, graphics kit and slide studio",
        "Foundational helping skills course",
        "Email signature generator",
      ],
      sku: "member",
    },
    {
      id: "practitioner-annual",
      name: "Practitioner",
      description: "For trainers and supervisors running EQUIP with their teams.",
      price: 90,
      currency: "$",
      interval: "year",
      features: [
        "Every EQUIP Academy course",
        "Certificates of completion",
        "Role-play rating pack",
        "Posters and one-pager templates",
      ],
      popular: true,
      sku: "practitioner",
    },
    {
      id: "institution-annual",
      name: "Institution",
      description: "For programmes training whole cohorts of helpers.",
      price: 390,
      currency: "$",
      interval: "year",
      features: [
        "Everything in Practitioner",
        "Ten team seats",
        "Cohort insights (coming soon)",
        "Onboarding call with the lab",
      ],
      sku: "institution",
    },
  ],
};

/** The modules the workspace shows: learning drops out when it is off. */
export const DASHBOARD_MODULES: DashboardModule[] =
  EQUIP_ENABLED ? ALL_DASHBOARD_MODULES : ALL_DASHBOARD_MODULES.filter((m) => !isLearning(m.href));

/**
 * The buyable modules as core `Product`s, so the storefront runs on
 * `@gmhlab/data`'s `ProductsProvider` cart like any other catalogue.
 */
export const DASHBOARD_PRODUCTS: Product[] = DASHBOARD_MODULES.filter(
  (m) => m.price !== undefined && !m.soon,
).map((m) => ({
  id: m.id,
  name: m.title,
  description: m.description,
  price: m.price!,
  currency: "$",
  rating: 5,
  imageUrl: "",
  category: m.category,
  inStock: true,
  tags: [m.category.toLowerCase()],
}));

/** The home noticeboard. Invented demo items; replace with real news. */
const ALL_DASHBOARD_FEED: {
  announcements: DashboardAnnouncement[];
  events: DashboardEvent[];
} = {
  announcements: [
    {
      id: "a1",
      label: "New",
      title: "The practice rating studio is open",
      body: "Rate a scripted role play against expert scores and see where your ratings drift.",
      href: "/dashboard/equip/practice",
    },
    {
      id: "a2",
      label: "Brand",
      title: "Slide studio exports PowerPoint",
      body: "Build a deck from a form and download a real .pptx in the lab's colours.",
      href: "/dashboard/slides",
    },
    {
      id: "a3",
      label: "Reminder",
      title: "Bios now go through review",
      body: "Edit your profile any time; changes to your public title and bio go live once approved.",
      href: "/dashboard/account",
    },
  ],
  events: [
    { id: "e1", date: "2026-11-06", title: "Lab meeting", detail: "Fridays · 10:00 ET" },
    { id: "e2", date: "2026-11-12", title: "EQUIP onboarding webinar", detail: "For new trainers · 60 min" },
    { id: "e3", date: "2026-11-20", title: "Writing retreat", detail: "Staff and students · all day" },
  ],
};

/** The noticeboard as shown: learning items drop out when it is off. */
export const DASHBOARD_FEED: typeof ALL_DASHBOARD_FEED = EQUIP_ENABLED
  ? ALL_DASHBOARD_FEED
  : {
      announcements: ALL_DASHBOARD_FEED.announcements.filter((a) => !a.href || !isLearning(a.href)),
      events: ALL_DASHBOARD_FEED.events.filter((e) => e.id !== "e2"),
    };
