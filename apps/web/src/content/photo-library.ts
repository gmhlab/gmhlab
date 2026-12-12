/**
 * Every image the lab has, for the workspace photo library
 * (`/dashboard/photos`): read-only, with its credit, licence and where it is
 * used. Uploads (the demo backend) sit in front of them.
 *
 * The provenance is the records that ship each file, not this list: heroes in
 * `./hero-images`, workspace photos in `./workspace-images`, news images in
 * `./news-data` (and `assets/gw-site/news/README.md`), the home page's in
 * `assets/gw-site/about/README.md`, EQUIP's illustrations in
 * `assets/gw-site/innovations/equip-how-do-i-use-it/README.md`, the shelf in
 * `assets/photo-shelf/README.md`. A new image goes in its own record first,
 * then here.
 *
 * Logos and journal covers are here too (2026-12-05), drawn whole on a light
 * tile (`mark`): the project marks (`./projects-data`), their wide index
 * versions and the partner logos (`assets/gw-site/projects/README.md`), and
 * every journal cover (`./publication-covers`, derived from the bibliography
 * so each shows the venues and works it stands for). The GMH logo and crest
 * are components (`@gmhlab/ui`), not files, so they are not listed. The
 * picsum.photos hero placeholders are left out: they are not ours, and are to
 * be replaced.
 *
 * Unserved files (the shelf, the wide and partner logos) are imported rather
 * than copied into `public/`: `assets/` stays their one home, and Next serves
 * the import from its own media path. That puts them on the deployed site at
 * an unlinked hashed URL; the partner logos still must not be *used* anywhere
 * public without the organisation's permission.
 *
 * The same rule holds here as everywhere: stock is captioned by what it
 * shows, never as anyone at the Center or as a Center project or site.
 */

import type { LibraryPhoto } from "@gmhlab/blocks";
import clinicSoweto from "../../assets/photo-shelf/clinic-consultation-soweto.jpg";
import consultationWix from "../../assets/photo-shelf/consultation-wix-stock.jpg";
import consultingAngola from "../../assets/photo-shelf/consulting-room-angola.jpg";
import recoupDrive from "../../assets/photo-shelf/recoup-ny-drive-header.jpg";
import wideAlive from "../../assets/gw-site/projects/wide/Alive-Logo.png";
import wideEquip from "../../assets/gw-site/projects/wide/EQUIP-Logo.png";
import wideEquipSu from "../../assets/gw-site/projects/wide/EQUIP-SU-Logo.png";
import wideHope from "../../assets/gw-site/projects/wide/HOPE-logo.png";
import wideIdea from "../../assets/gw-site/projects/wide/IDEA-logo.png";
import wideRecoupNy from "../../assets/gw-site/projects/wide/RECOUP-NY-Logo.png";
import wideReshape from "../../assets/gw-site/projects/wide/RESHAPE-logo.png";
import wideRestore from "../../assets/gw-site/projects/wide/RESTORE-logo.png";
import wideScapeU from "../../assets/gw-site/projects/wide/SCAPE-U-logo.png";
import wideStandstrong from "../../assets/gw-site/projects/wide/StandStrong-logo.png";
import wideUnicefMmap from "../../assets/gw-site/projects/wide/UNICEF-MMAP-logo.png";
import partnerCarterCenter from "../../assets/gw-site/projects/partners/carter-center.png";
import partnerGeorgeWashingtonUniversity from "../../assets/gw-site/projects/partners/george-washington-university.png";
import partnerGeorgetownUniversity from "../../assets/gw-site/projects/partners/georgetown-university.png";
import partnerGlobalMentalHealthPeerNetwork from "../../assets/gw-site/projects/partners/global-mental-health-peer-network.png";
import partnerKingsCollegeLondon from "../../assets/gw-site/projects/partners/kings-college-london.png";
import partnerMakerereUniversity from "../../assets/gw-site/projects/partners/makerere-university.png";
import partnerTpoNepal from "../../assets/gw-site/projects/partners/tpo-nepal.png";
import partnerUnicef from "../../assets/gw-site/projects/partners/unicef.png";
import partnerWarChild from "../../assets/gw-site/projects/partners/war-child.png";
import partnerWho from "../../assets/gw-site/projects/partners/who.png";
import partnerWitsHealthConsortium from "../../assets/gw-site/projects/partners/wits-health-consortium.png";
import partnerWorldBank from "../../assets/gw-site/projects/partners/world-bank.png";
import partnerYouBelong from "../../assets/gw-site/projects/partners/you-belong.png";
import resultsSurabaya from "../../assets/photo-shelf/results-review-surabaya.jpg";
import roleplaySurabaya from "../../assets/photo-shelf/roleplay-workshop-surabaya.jpg";
import {
  CONTACT_HERO_IMAGE,
  HOME_HERO_IMAGE,
  PROJECTS_HERO_IMAGE,
  PUBLICATIONS_HERO_IMAGE,
  RECOUP_NY_HERO_IMAGE,
  TEAM_HERO_IMAGE,
} from "./hero-images";
import { NEWS } from "./news-data";
import { PROJECTS } from "./projects-data";
import { PUBLICATIONS } from "./publications-data";
import { TEAM } from "./team-data";
import { WORKSPACE_PHOTOS } from "./workspace-images";

const UNSPLASH = "Unsplash License (free to use)";
const GW = "© The George Washington University";
const CENTER = "GW Center for Global Mental Health";

/* ── Heroes: GW campus, from the university photo archive ─────────────── */

const HEROES: LibraryPhoto[] = [
  {
    id: "hero-professors-gate",
    src: HOME_HERO_IMAGE,
    alt: "Professors Gate on GW's campus in autumn",
    caption: "Professors Gate in autumn",
    credit: "Jessica McConnell Burt, 2012",
    licence: GW,
    usedOn: [{ label: "Home hero", href: "/" }],
    tags: ["Heroes", "GW campus"],
  },
  {
    id: "hero-kogan-plaza",
    src: PROJECTS_HERO_IMAGE,
    alt: "Kogan Plaza's gazebo seen through cherry blossom",
    caption: "Kogan Plaza through cherry blossom",
    credit: "William Atkins, April 2021",
    licence: GW,
    usedOn: [{ label: "Projects hero", href: "/projects" }],
    tags: ["Heroes", "GW campus"],
  },
  {
    id: "hero-rotunda",
    src: PUBLICATIONS_HERO_IMAGE,
    alt: "A campus rotunda's George Washington University frieze, looking up",
    caption: "The rotunda frieze",
    credit: "William Atkins, January 2024",
    licence: "GW university photo archive (no copyright field in the file)",
    usedOn: [{ label: "Publications hero", href: "/publications" }],
    tags: ["Heroes", "GW campus"],
  },
  {
    id: "hero-washington-bust",
    src: CONTACT_HERO_IMAGE,
    alt: "The campus bust of George Washington in profile",
    caption: "The George Washington bust",
    credit: "William Atkins, November 2018",
    licence: GW,
    usedOn: [{ label: "Contact hero", href: "/contact" }],
    tags: ["Heroes", "GW campus"],
  },
  {
    id: "hero-recoup-ny",
    src: RECOUP_NY_HERO_IMAGE,
    alt: "The Statue of Liberty and lower Manhattan's skyline under a blue sky",
    caption: "Statue of Liberty & Manhattan",
    credit: "Pierre Blaché",
    licence: UNSPLASH,
    source: "https://unsplash.com/photos/VMNG8BYFQfs",
    usedOn: [{ label: "RECOUP-NY hero", href: "/projects/recoup-ny" }],
    tags: ["Heroes", "Stock"],
  },
  {
    id: "hero-team",
    src: TEAM_HERO_IMAGE,
    alt: "A diverse team collaborating around an office table",
    caption: "A team around a table",
    credit: "Vitaly Gariev",
    licence: UNSPLASH,
    source: "https://unsplash.com/photos/fm4B1xWEIsU",
    usedOn: [{ label: "Team hero", href: "/team" }],
    note: "Stock people: never caption it as, or place it beside, anyone at the Center.",
    tags: ["Heroes", "Stock"],
  },
];

/* ── Workspace: Unsplash, also the innovations / EQUIP / IDEA heroes ─────── */

const WORKSPACE_USE: Record<keyof typeof WORKSPACE_PHOTOS, LibraryPhoto["usedOn"]> = {
  circle: [{ label: "Workspace home hero", href: "/dashboard" }, { label: "EQUIP innovation", href: "/innovations/equip" }],
  groupSession: [{ label: "EQUIP project hero", href: "/projects/equip" }, { label: "EQUIP innovation", href: "/innovations/equip" }],
  helpingSkills: [{ label: "IDEA project hero", href: "/projects/idea" }, { label: "EQUIP innovation", href: "/innovations/equip" }],
  homeVisit: [{ label: "EQUIP innovation hero", href: "/innovations/equip" }],
  fieldDiscussion: [{ label: "Innovations hero", href: "/innovations" }],
};

const WORKSPACE: LibraryPhoto[] = (Object.keys(WORKSPACE_PHOTOS) as (keyof typeof WORKSPACE_PHOTOS)[]).map((key) => {
  const p = WORKSPACE_PHOTOS[key];
  return {
    id: `workspace-${key}`,
    src: p.src,
    alt: p.scene,
    caption: p.scene,
    credit: p.photographer,
    licence: UNSPLASH,
    source: p.source,
    usedOn: WORKSPACE_USE[key],
    note: `Place: ${p.place}. Stock — never caption it as a Center project or site.`,
    tags: ["Workspace", "Stock"],
  };
});

/* ── Home: "How we work" ─────────────────────────────────────────────── */

const HOME: LibraryPhoto[] = [
  {
    id: "home-research",
    src: "/home/research.jpg",
    alt: "Seen from above, children and adults sit on a woven mat around a carrom board",
    caption: "Carrom on a woven mat",
    credit: "Unsplash, via Wix's photo library",
    licence: UNSPLASH,
    usedOn: [{ label: "Home · How we work (Research)", href: "/" }],
    note: "The old site's alt text said Nepal; nothing in the photo confirms it, so it carries no place.",
    tags: ["Home", "Stock"],
  },
  {
    id: "home-capacity-building",
    src: "/home/capacity-building.jpg",
    alt: "A health worker holds hands with children dancing in a circle outdoors",
    caption: "Dancing in a circle",
    credit: "Unsplash, via Wix's photo library",
    licence: UNSPLASH,
    usedOn: [{ label: "Home · How we work (Capacity building)", href: "/" }],
    note: "The old site's alt text said Nepal; nothing in the photo confirms it, so it carries no place.",
    tags: ["Home", "Stock"],
  },
  {
    id: "home-consultation",
    src: "/home/consultation-cugh-2025.jpg",
    alt: "Brandon Kohrt speaks from the podium at CUGH 2025",
    caption: "Brandon Kohrt at CUGH 2025",
    credit: CENTER,
    licence: "The Center's own",
    usedOn: [
      { label: "Home · How we work (Consultation)", href: "/" },
      { label: "News: CUGH Distinguished Leadership Award", href: "/blog/dr-brandon-kohrt-honored-with-cugh-distinguished-leadership-award" },
    ],
    tags: ["Home", "Center's own"],
  },
];

/* ── News: the old Wix posts' images ─────────────────────────────────── */

/** Files the news README records as illustrations or artwork, not photos. */
const NEWS_ARTWORK = new Set([
  "/news/5-key-takeaways-to-reduce-mental-health-stigma/cover.jpg",
  "/news/beginning-a-postdoctoral-journey-at-the-centre-for-global-mental-health/cover.jpg",
  "/news/competency-based-feedback-a-new-approach/cover.jpg",
  "/news/dr-chynere-best-honored-with-2026-gw-medicine-pillar-award/cover.jpg",
  "/news/healing-after-disaster-dr-jun-shigemura-on-stigma-in-mental-health/interview.jpg",
  "/news/how-passive-sensing-technology-is-revolutionizing-mental-health-care-insights-from-the-standstrong/cover.jpg",
  "/news/staff-postspublications-closing-the-healing-gap-published-in-gw-research-magazine/cover.jpg",
]);

const newsImages = new Map<string, LibraryPhoto>();
for (const post of NEWS) {
  const images = [
    ...(post.cover ? [{ src: post.cover.src, alt: post.cover.alt, caption: undefined as string | undefined }] : []),
    ...post.body.flatMap((b) => (b.type === "image" ? [{ src: b.src, alt: b.alt, caption: b.caption }] : [])),
  ];
  for (const image of images) {
    const use = { label: `News: ${post.title}`, href: `/blog/${post.slug}` };
    const known = newsImages.get(image.src);
    if (known) {
      if (!known.usedOn?.some((u) => u.href === use.href)) known.usedOn?.push(use);
      if (image.caption && known.caption === known.alt) known.caption = image.caption;
      continue;
    }
    const artwork = NEWS_ARTWORK.has(image.src);
    newsImages.set(image.src, {
      id: `news-${image.src.replace(/^\/news\//, "").replace(/\W+/g, "-")}`,
      src: image.src,
      alt: image.alt,
      caption: image.caption ?? image.alt,
      credit: artwork ? "From the old site's news post (artwork)" : `${CENTER} (from the old site's news post)`,
      licence: artwork ? undefined : "The Center's own",
      usedOn: [use],
      tags: ["News", artwork ? "Illustration" : "Center's own"],
    });
  }
}
const NEWS_IMAGES = [...newsImages.values()];

/* ── EQUIP: the "How do I use it?" illustrations ─────────────────────── */

const EQUIP_STEPS = [
  ["prepare", "Prepare — set up your team on the platform", "step 1"],
  ["observe", "Observe — watch provider sessions", "step 2"],
  ["rate", "Rate — check off the observed behaviours", "step 3"],
  ["visualize", "Visualize — generate charts and graphs", "step 4"],
  ["feedback", "Feedback — give competency-based feedback", "step 5"],
] as const;

const EQUIP: LibraryPhoto[] = EQUIP_STEPS.map(([file, caption, stage]) => ({
  id: `equip-${file}`,
  src: `/innovations/equip/${file}.webp`,
  alt: `EQUIP illustration: ${caption}`,
  caption,
  credit: "EQUIP's “How do I use it?” illustrations",
  usedOn: [{ label: `EQUIP · ${stage}`, href: "/innovations/equip" }],
  tags: ["EQUIP", "Illustration"],
}));

/* ── Team headshots ──────────────────────────────────────────────────── */

const HEADSHOTS: LibraryPhoto[] = TEAM.flatMap((person) =>
  person.photo
    ? [
        {
          id: `team-${person.slug}`,
          src: person.photo,
          alt: person.name,
          caption: person.name,
          credit: `${CENTER} team page`,
          licence: "The person's own headshot",
          usedOn: [{ label: "Team", href: `/team#${person.slug}` }],
          tags: ["Team", "Center's own"],
        },
      ]
    : [],
);

/* ── The shelf: used once, kept for later (assets/photo-shelf) ────────── */

const SHELF_NOTE = "On the shelf (assets/photo-shelf): not served on the site. Copy it into public/ to use it.";

const SHELF: LibraryPhoto[] = [
  {
    id: "shelf-recoup-ny-drive",
    src: recoupDrive.src,
    alt: "Lower Manhattan across the harbour, the Statue of Liberty on the right",
    caption: "Lower Manhattan across the harbour",
    credit: "RECOUP-NY shared Drive (no photographer named)",
    licence: "None recorded",
    note: `${SHELF_NOTE} Only 512 × 339: ask the team for the full-size original before using it large.`,
    tags: ["Shelf"],
  },
  {
    id: "shelf-consultation-wix",
    src: consultationWix.src,
    alt: "A facilitator at a flip chart presenting to colleagues around a table",
    caption: "A facilitator at a flip chart",
    credit: "Wix free media",
    licence: "Wix free media",
    note: `${SHELF_NOTE} Was the home page's Consultation photo.`,
    tags: ["Shelf", "Stock"],
  },
  {
    id: "shelf-consulting-room-angola",
    src: consultingAngola.src,
    alt: "A doctor at her consulting-room desk with a young patient",
    caption: "A consulting room, Angola",
    credit: "Francisco Venâncio",
    licence: UNSPLASH,
    source: "https://unsplash.com/photos/M4Xloxsg0Gw",
    note: `${SHELF_NOTE} A small photographer watermark bottom-left: keep it under a fade.`,
    tags: ["Shelf", "Stock"],
  },
  {
    id: "shelf-clinic-soweto",
    src: clinicSoweto.src,
    alt: "A health worker with a clipboard talking with a client in a clinic",
    caption: "A clinic consultation, Soweto",
    credit: "Soweto Graphics",
    licence: UNSPLASH,
    source: "https://unsplash.com/photos/dgqFs3LSOSc",
    note: `${SHELF_NOTE} A shirt carries another organisation's logo, which could read as a partnership.`,
    tags: ["Shelf", "Stock"],
  },
  {
    id: "shelf-roleplay-surabaya",
    src: roleplaySurabaya.src,
    alt: "A facilitator with a microphone questions a participant beside a flipchart",
    caption: "A role-play workshop, Surabaya",
    credit: "Akeyodia – Business Coaching Firm",
    licence: UNSPLASH,
    source: "https://unsplash.com/photos/zNlmOdJqPWU",
    note: `${SHELF_NOTE} A business-coaching workshop, not health work.`,
    tags: ["Shelf", "Stock"],
  },
  {
    id: "shelf-results-surabaya",
    src: resultsSurabaya.src,
    alt: "A facilitator reviewing a group's flipchart results with them",
    caption: "Reviewing results, Surabaya",
    credit: "Akeyodia – Business Coaching Firm",
    licence: UNSPLASH,
    source: "https://unsplash.com/photos/QWw_bNLBtM8",
    note: `${SHELF_NOTE} A business-coaching workshop, not health work.`,
    tags: ["Shelf", "Stock"],
  },
];


/* ── Logos: project marks, their wide versions, partners ─────────────── */

const PROJECT_LOGOS: LibraryPhoto[] = PROJECTS.filter((p) => p.logo).map((p) => ({
  id: `logo-${p.slug}`,
  src: p.logo as string,
  alt: `${p.name} logo`,
  caption: `${p.name} logo`,
  credit: `The ${p.name} project`,
  licence: "The project's own mark",
  usedOn: [
    { label: `${p.name} project page`, href: `/projects/${p.slug}` },
    { label: "Projects index", href: "/projects" },
    ...(p.slug === "equip" ? [{ label: "EQUIP innovation", href: "/innovations/equip" }] : []),
  ],
  tags: ["Logos", "Projects"],
  mark: true,
}));

const WIDE_FILES: Record<string, { src: string }> = {
  alive: wideAlive,
  equip: wideEquip,
  "equip-su": wideEquipSu,
  hope: wideHope,
  idea: wideIdea,
  "recoup-ny": wideRecoupNy,
  reshape: wideReshape,
  restore: wideRestore,
  "scape-u": wideScapeU,
  standstrong: wideStandstrong,
  "unicef-mmapp": wideUnicefMmap,
};

const WIDE_LOGOS: LibraryPhoto[] = PROJECTS.flatMap((p) =>
  WIDE_FILES[p.slug]
    ? [
        {
          id: `logo-wide-${p.slug}`,
          src: WIDE_FILES[p.slug].src,
          alt: `${p.name} logo, wide`,
          caption: `${p.name} logo (wide)`,
          credit: `The ${p.name} project, from the old site's projects index`,
          licence: "The project's own mark",
          note: "The 16:9 index-card version, kept for reference (assets/gw-site/projects/wide); the site uses the square mark.",
          tags: ["Logos", "Projects"],
          mark: true,
        },
      ]
    : [],
);

const PARTNER_NOTE =
  "Another organisation's mark, not on the site (assets/gw-site/projects/partners): the pages name partners as word marks instead. Don't use it publicly without the organisation's permission — WHO's and UNICEF's emblems have strict usage rules.";

const PARTNER_LOGOS: LibraryPhoto[] = (
  [
    ["who", "World Health Organization", partnerWho],
    ["unicef", "UNICEF", partnerUnicef],
    ["world-bank", "World Bank", partnerWorldBank],
    ["kings-college-london", "King's College London", partnerKingsCollegeLondon],
    ["tpo-nepal", "TPO Nepal", partnerTpoNepal],
    ["george-washington-university", "The George Washington University", partnerGeorgeWashingtonUniversity],
    ["wits-health-consortium", "Wits Health Consortium", partnerWitsHealthConsortium],
    ["carter-center", "The Carter Center", partnerCarterCenter],
    ["global-mental-health-peer-network", "Global Mental Health Peer Network", partnerGlobalMentalHealthPeerNetwork],
    ["georgetown-university", "Georgetown University", partnerGeorgetownUniversity],
    ["makerere-university", "Makerere University", partnerMakerereUniversity],
    ["war-child", "War Child", partnerWarChild],
    ["you-belong", "You Belong campaign", partnerYouBelong],
  ] as const
).map(([slug, name, file]) => ({
  id: `logo-partner-${slug}`,
  src: file.src,
  alt: `${name} logo`,
  caption: name,
  credit: name,
  licence: "The organisation's own mark — permission needed",
  note: PARTNER_NOTE,
  tags: ["Logos", "Partners"],
  mark: true,
}));

/* ── Journal covers: one per venue, derived from the bibliography ───── */

/** Covers that stand for a publisher's family of titles. */
const COVER_FAMILIES: Record<string, string> = {
  "/publications/bmc.jpg": "BioMed Central (BMC)",
  "/publications/lancet.jpg": "The Lancet family",
  "/publications/frontiers.jpg": "Frontiers",
  "/publications/cambridge-prisms.jpg": "Cambridge Prisms",
  "/publications/jama-network.jpg": "JAMA Network",
  "/publications/jaacap.jpg": "JAACAP",
};

const coverVenues = new Map<string, { journals: Set<string>; works: number }>();
for (const work of PUBLICATIONS) {
  if (!work.cover) continue;
  const entry = coverVenues.get(work.cover) ?? { journals: new Set<string>(), works: 0 };
  entry.journals.add(work.journal);
  entry.works += 1;
  coverVenues.set(work.cover, entry);
}

const JOURNAL_COVERS: LibraryPhoto[] = [...coverVenues]
  .map(([src, { journals, works }]) => {
    const names = [...journals].sort();
    const caption = COVER_FAMILIES[src] ?? names[0];
    return {
      id: `cover-${src.replace(/^\/publications\/|\.jpg$/g, "")}`,
      src,
      alt: `${caption} cover`,
      caption,
      credit: "The publisher's cover or masthead",
      licence: "The publisher's — shown to identify the venue",
      usedOn: [{ label: `Publications · ${works} ${works === 1 ? "work" : "works"}`, href: "/publications" }],
      note: names.length > 1 ? `Stands for: ${names.join("; ")}.` : undefined,
      tags: ["Journal covers"],
      mark: true,
    };
  })
  .sort((a, b) => a.caption.localeCompare(b.caption));

/** Every image, grouped as the wall shows them: the Center's own first. */
export const PHOTO_LIBRARY: LibraryPhoto[] = [
  ...NEWS_IMAGES,
  ...HOME,
  ...HEROES,
  ...WORKSPACE,
  ...EQUIP,
  ...HEADSHOTS,
  ...SHELF,
  ...PROJECT_LOGOS,
  ...WIDE_LOGOS,
  ...PARTNER_LOGOS,
  ...JOURNAL_COVERS,
];
