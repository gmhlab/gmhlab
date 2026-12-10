import { type Access, type Tier, TIERS } from "@gmhlab/core";
import type { ResearchGlyphName } from "@gmhlab/ui";
import type { LitArt } from "../shared/lit";
import type { SceneName } from "../shared/scenes";

/** A module tile's illustration — one of the shared scenes. */
export type ModuleSceneName = SceneName;
import type { ComponentType, ReactNode } from "react";

/**
 * The *contract* for the member workspace (the dashboard): the records its
 * blocks render. The account, progress, photos and review queue are core
 * types (`@gmhlab/core` `workspace.ts`) delivered by `@gmhlab/data`'s
 * workspace hooks; the records below are **content** — the module catalogue,
 * courses, project rooms — and live in the consuming app
 * (`apps/web/src/content/`).
 *
 * Unlike the public page blocks, dashboard blocks are interactive and take
 * callbacks (`onSave`, `onCheckout`, …). They are only ever rendered by
 * client route wrappers, which bind them to the data hooks.
 */

/* ── Links ────────────────────────────────────────────────────────────── */

/**
 * The element every dashboard link renders through — pass the router's link
 * (`next/link`) for client navigation. Defaults to a plain `<a>`.
 */
export type DashboardLinkComponent = ComponentType<{
  href: string;
  className?: string;
  children?: ReactNode;
  onClick?: () => void;
  "aria-current"?: "page";
  "aria-label"?: string;
}>;

/* ── Modules ──────────────────────────────────────────────────────────── */

/** A module's art — the lit language's graphics-kit drawing. */
export type ModuleArt = LitArt;

export type ModuleNavGroup = "Learn" | "Create" | "Workspace" | "Lab";

/** Icon keys the shell knows how to draw (lucide icons, mapped internally). */
export type ModuleIcon =
  | "training"
  | "palette"
  | "shapes"
  | "slides"
  | "mail"
  | "folder"
  | "images"
  | "book"
  | "shield"
  | "chart"
  | "layout"
  | "users";

export type DashboardModule = {
  id: string;
  title: string;
  /** One line, on the tile. */
  tagline: string;
  /** Two or three sentences, on the product card. */
  description: string;
  href: string;
  category: string;
  art: ModuleArt;
  /**
   * The tile's illustration (the shared `Scene`): a flat navy-and-Buff scene of
   * what the module is for, drawn in the fixed palette. With one, the tile
   * shows the scene with the title set over it; without, the `art` cover.
   * Give every module in a grid one, or none — one picture language per grid.
   */
  scene?: ModuleSceneName;
  icon: ModuleIcon;
  access: Access;
  /** Buyable on its own, in dollars. Only meaningful for `plan` access. */
  price?: number;
  /** What a buyer gets, as product-card bullets. */
  includes: string[];
  /** Listed but not built: never linked. */
  soon?: boolean;
  /** Sidebar group. Omit to keep a module out of the sidebar. */
  nav?: ModuleNavGroup;
};

export const TIER_LABEL: Record<Tier, string> = {
  member: "Member",
  partner: "Project partner",
  staff: "Staff",
  admin: "Admin",
};

/** Why a module is locked, phrased as what unlocks it. */
export function unlockHint(module: Pick<DashboardModule, "access" | "price">): string {
  const rule = module.access;
  switch (rule.kind) {
    case "open":
      return "";
    case "plan": {
      const plan = rule.plan === "practitioner" ? "Practitioner" : "Institution";
      return module.price !== undefined
        ? `In ${plan}, or $${module.price} on its own`
        : `Included in ${plan}`;
    }
    case "project":
      return "For approved project partners";
    case "tier":
      return rule.min === "admin" ? "Admins only" : "For staff";
  }
}

/**
 * The tier at which a module opens by rank alone: open modules are every
 * member's, project modules a partner's, plan modules come with staff (or a
 * purchase), and tier modules name their own.
 */
function tierOpening(access: Access): Tier {
  switch (access.kind) {
    case "open":
      return "member";
    case "project":
      return "partner";
    case "plan":
      return "staff";
    case "tier":
      return access.min;
  }
}

/**
 * Whether a locked module is the account's *next step* — opened by the tier
 * just above theirs (or, with the store on, buyable). The home shows these
 * with their lock and hides everything further off, so a new member sees
 * what they have and what comes next, not a wall of padlocks.
 */
export function isNextStep(
  account: { tier: Tier },
  module: Pick<DashboardModule, "access" | "price" | "soon">,
  { buyable = false }: { buyable?: boolean } = {},
): boolean {
  if (module.soon) return false;
  if (buyable && module.access.kind === "plan" && module.price !== undefined) return true;
  return TIERS.indexOf(tierOpening(module.access)) === TIERS.indexOf(account.tier) + 1;
}

/* ── Home ─────────────────────────────────────────────────────────────── */

export type DashboardAnnouncement = {
  id: string;
  label: string;
  title: string;
  body: string;
  href?: string;
};

export type DashboardEvent = {
  id: string;
  /** ISO date. */
  date: string;
  title: string;
  detail: string;
};

/* ── Courses ──────────────────────────────────────────────────────────── */

export type LessonSection = { heading: string; body: string };

export type Lesson = {
  id: string;
  title: string;
  minutes: number;
  summary: string;
  sections: LessonSection[];
  keyPoints: string[];
  /** A short exercise before moving on. */
  tryIt?: string;
};

export type QuizQuestion = {
  id: string;
  prompt: string;
  options: string[];
  answer: number;
  why: string;
};

export type Course = {
  id: string;
  title: string;
  tagline: string;
  level: string;
  /** Gate, checked with core's `canAccess` (the course id is the resource id). */
  access: Access;
  glyph: ResearchGlyphName;
  /** A photograph the course card is built around; the glyph becomes its badge. */
  image?: string;
  lessons: Lesson[];
  quiz: QuizQuestion[];
};

/** Share of quiz answers needed to certify. */
export const COURSE_PASS_MARK = 0.7;

/* ── Practice studio ──────────────────────────────────────────────────── */

export type Competency = { id: string; name: string; short: string; look: string };

export type CompetencyLevel = { value: number; name: string; hint: string };

export type ScenarioLine = { speaker: string; line: string; note?: string };

export type PracticeScenario = {
  id: string;
  title: string;
  setting: string;
  lines: ScenarioLine[];
  /** Expert consensus rating per competency id. */
  expert: Record<string, number>;
  /** Why the experts rated as they did, per competency id. */
  rationale: Record<string, string>;
};

/* ── Project rooms ────────────────────────────────────────────────────── */

export type RoomResource = {
  title: string;
  kind: "Summary" | "Protocol" | "Measure" | "Training" | "Template" | "Report" | "Video";
  detail: string;
  /** What everyone in the room opens. Omit until the file is shared with the room. */
  href?: string;
  /** `href` is a file to download (a versioned PDF), not a page to open. */
  download?: {
    /** Shown as "Version 2", and in the saved file's name. */
    version: number;
    /** ISO date the version was cut. */
    updated: string;
    /** The saved file's name; defaults to the resource's title and version. */
    filename?: string;
  };
  /**
   * The working source (a Google Drive doc or folder). Shown to the room's
   * admins only (`canPostToRoom`), so members never reach the drive and
   * cannot change the source by accident.
   */
  driveHref?: string;
};

export type ProjectRoom = {
  /** The project slug — the `project` an approved partner holds. */
  slug: string;
  name: string;
  summary: string;
  logo?: string;
  art: ModuleArt;
  resources: RoomResource[];
  contact?: { name: string; role: string; email?: string };
  /** The project's shared folder (Google Drive, Docs, …), shown to the room's admins only. Omit until one is linked. */
  folder?: { href: string; label?: string };
  /** The project's page on the public site (the featured-work picker links it). */
  siteHref?: string;
};

/** A work a room's admins can feature on the project's public page. */
export type RoomPublication = {
  slug: string;
  title: string;
  journal: string;
  year: number;
};

/* ── Handbook ─────────────────────────────────────────────────────────── */

export type HandbookSection = {
  id: string;
  title: string;
  summary: string;
  points: string[];
};
