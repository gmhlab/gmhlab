import type { HandbookSection, ModuleArt, ProjectRoom, RoomResource } from "@gmhlab/blocks";
import { PROJECT_DETAIL_SLUGS } from "./project-detail-data";
import PROJECT_SUMMARIES from "./project-summaries.json";
import { PROJECTS } from "./projects-data";

/**
 * Workspace records beyond the module catalogue: the project rooms and the
 * staff handbook.
 *
 * Provenance:
 * - **Rooms are derived from `PROJECTS`** (name, tagline, logo) — one room per
 *   project, so a new project gets a room for free. Every room lists the same
 *   resources; one with nothing behind it says "File not uploaded yet". No
 *   contacts are listed until each project names one.
 * - **Members never reach the shared drive** (the user's rule, 2026-12-10):
 *   only a room's admins (`canPostToRoom`) see Drive links, so no one else
 *   can change a source doc by accident. `href` is what every member gets;
 *   `driveHref` and the room's `folder` are admin-only.
 * - **The project summary is a versioned PDF.** `project-summaries.json` names
 *   each project's "Project Summary" doc in the Center's shared drive
 *   ("Project folders", https://drive.google.com/drive/folders/1KE1lb6GqOJnfZn-suUeBWwNpGx71dRZ9),
 *   and `scripts/project-summaries.mjs` turns the doc's summary table (never
 *   the notes under it) into `public/resources/project-summaries/<slug>-summary-v<N>.pdf`
 *   and records the version there. The version goes up only when the table
 *   changes. Re-run the script after a summary is edited; the room has no live
 *   link to Drive. Admins get the doc itself, in the editor, as "Source in Drive".
 * - **Other Drive files**: `folder` is the project's folder in that shared
 *   drive. `protocol` is a "Study Protocol" document in the folder. RESHAPE's
 *   (2026-12-02) is a **demo**: a marked placeholder built from the Project
 *   Summary, not the approved protocol; replace its ID when the real one is
 *   uploaded. `measures` and `training` are subfolders ("Measures and
 *   Instruments", "Training Materials"; RESHAPE only, 2026-12-02), so those
 *   entries open the folder rather than a single file. These are admin-only
 *   until a published copy of each exists; members see "Not shared in the
 *   room yet".
 * - **Links**: `siteHref` is the project's public detail page, set only for
 *   projects that have one (`PROJECT_DETAIL_SLUGS`), so no room links a 404.
 * - **The handbook is a placeholder outline** written for the 2026-10-31
 *   dashboard build. It states no actual lab policy; the lab manager must
 *   replace it before staff rely on it. The page says so.
 */

const ART: ModuleArt[] = [
  { kind: "glyph", name: "community" },
  { kind: "glyph", name: "competency" },
  { kind: "glyph", name: "care-delivery" },
  { kind: "glyph", name: "maternal" },
  { kind: "glyph", name: "task-sharing" },
  { kind: "glyph", name: "young-people" },
  { kind: "glyph", name: "stigma" },
  { kind: "glyph", name: "measurement" },
];

const folder = (id: string) => `https://drive.google.com/drive/folders/${id}`;
/** Read-only preview: no editing toolbar, even for people who can edit the file. */
const doc = (id: string) => `https://docs.google.com/document/d/${id}/preview`;
/** The editor: a room's admins keep the source current. */
const editDoc = (id: string) => `https://docs.google.com/document/d/${id}/edit`;

type SummaryRecord = { doc: string; version?: number; updated?: string; file?: string };
const SUMMARIES: Record<string, SummaryRecord> = PROJECT_SUMMARIES;

/** Project slug → its shared-drive folder and the working files inside it. */
const ROOM_DRIVE: Record<string, {
  folder: string;
  protocol?: string;
  measures?: string;
  training?: string;
}> = {
  alive: { folder: folder("1-UHdrKfkWuMxZoOHB0sNToVLfCW7XjbZ") },
  equip: { folder: folder("1_d8DyCnvNoEkEs7-3zCsvFoxvRdZn0qX") },
  "recoup-ny": { folder: folder("147ZXVrpNOl0R3QnsSEffQr1_ui1mtaSL") },
  "unicef-mmapp": { folder: folder("1Ld0i9OGfFVkO6rnYHo0lp1WmpIq9Rlwn") },
  reshape: {
    folder: folder("1J1CgtiU-jHISY8V60VwvisvQk-D7QAtO"),
    protocol: doc("1S2JFqs-J-f89BXSEqYaZOwiCGmd1VavccqYbqEuc5Hc"),
    measures: folder("1wXvGfb-JRof01wRiRIVaNr90I4oFYeEJ"),
    training: folder("1bLMa9EYSXPzEA3_0rJnv7kEO0qofchjz"),
  },
  restore: { folder: folder("1atmFbjNRBfPjjvfDXnwjIp8A7WuOHDlA") },
  standstrong: { folder: folder("1oEKuqsuYuYD6gO4lQr-AyEyyjhF36YQZ") },
  idea: { folder: folder("1T-jks5uNvaIkTLm77lHgHHk4Q3TyKgNg") },
  "equip-su": { folder: folder("1IL4YXbVP67LnFuj_kqgrJzYUzxtBkuLe") },
  hope: { folder: folder("1eLCaagWqcLayoIgUhJB4qG5FzqMhkCIs") },
  "scape-u": { folder: folder("1DXIy7FPGFVA4rgh7ojARbY2LO7mMc4yn") },
};

/**
 * The summary everyone in the room downloads: the versioned PDF built from
 * the Drive doc by `scripts/project-summaries.mjs`. Admins also get the doc.
 */
function summaryResource(name: string, record: SummaryRecord | undefined): RoomResource {
  const published = record?.file && record.version && record.updated;
  return {
    title: "Project summary",
    kind: "Summary",
    detail: "The project at a glance: aims, design, measures and timeline.",
    href: published ? record.file : undefined,
    download: published ? { version: record.version!, updated: record.updated!, filename: `${name} project summary v${record.version}.pdf` } : undefined,
    driveHref: record && editDoc(record.doc),
  };
}

export const PROJECT_ROOMS: ProjectRoom[] = PROJECTS.map((project, i) => ({
  slug: project.slug,
  name: project.name,
  summary: project.tagline,
  logo: project.logo,
  art: ART[i % ART.length]!,
  folder: ROOM_DRIVE[project.slug] && { href: ROOM_DRIVE[project.slug]!.folder },
  siteHref: PROJECT_DETAIL_SLUGS.includes(project.slug) ? `/projects/${project.slug}` : undefined,
  resources: [
    summaryResource(project.name, SUMMARIES[project.slug]),
    {
      title: "Study protocol",
      kind: "Protocol",
      detail: "The current approved protocol and its amendments.",
      driveHref: ROOM_DRIVE[project.slug]?.protocol,
    },
    {
      title: "Measures and instruments",
      kind: "Measure",
      detail: "Outcome measures, translations and scoring guides.",
      driveHref: ROOM_DRIVE[project.slug]?.measures,
    },
    {
      title: "Training materials",
      kind: "Training",
      detail: "Facilitator manuals and session slides for partners.",
      driveHref: ROOM_DRIVE[project.slug]?.training,
    },
    { title: "Partner onboarding", kind: "Template", detail: "Agreements, data-sharing forms and contact sheet." },
  ],
}));

/** Every project, for access requests: slug → name. */
export const PROJECT_OPTIONS = PROJECTS.map(({ slug, name }) => ({ slug, name }));

export const HANDBOOK_SECTIONS: HandbookSection[] = [
  {
    id: "data",
    title: "Handling data",
    summary: "Where study data lives and who may see it.",
    points: [
      "Keep identifiable data only in the storage your protocol approves.",
      "Never email identifiable data; share through approved storage.",
      "Report a suspected breach to the lab manager the same day.",
    ],
  },
  {
    id: "authorship",
    title: "Authorship",
    summary: "Agree authorship early and write it down.",
    points: [
      "Discuss authorship when a paper is planned, not when it is submitted.",
      "Follow the ICMJE criteria; acknowledge contributors who don't meet them.",
      "Include partner-country colleagues as authors wherever they qualify.",
    ],
  },
  {
    id: "brand",
    title: "Presenting the lab",
    summary: "Slides, posters and email on-brand.",
    points: [
      "Build decks in the slide studio and keep the mark on every slide.",
      "Use gold as a fill, never as text on white.",
      "Use only photos from the library, with their credit.",
    ],
  },
  {
    id: "travel",
    title: "Travel",
    summary: "Before any field visit.",
    points: [
      "Get travel approved before booking.",
      "Register the trip with the university's travel office.",
      "Share your itinerary and emergency contacts with the lab manager.",
    ],
  },
];

export const HANDBOOK_CHECKLIST = [
  "Complete human subjects research training",
  "Get access to the lab's shared drive",
  "Add your email signature from the workspace",
  "Submit your bio and title for the team page",
  "Meet your project lead",
  "Read the data handling section",
];

export const HANDBOOK_NOTE =
  "Placeholder outline for the workspace prototype — not the lab's actual policy. The lab manager will replace it.";
export const ROOMS_NOTE =
  "Rooms are generated from the project portfolio. Project summaries are PDFs built from the team's summary docs; the source files stay in the Center's shared drive, where only each room's admins can open them. The message board is stored in this browser only.";
