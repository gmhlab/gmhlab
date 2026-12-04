/**
 * Photographs for the member workspace (dashboard).
 *
 * Provenance: **all five are Unsplash stock, not the Center's work.** Each is
 * free under the Unsplash License (unsplash.com/license), downloaded
 * 2026-10-31 from the Unsplash CDN at 2000px and shipped from
 * `public/workspace/` resized to 1600px wide with `sips` (low JPEG quality —
 * heroes sit under a navy fade, cards under a navy fade or the duotone).
 * Picked for dignity: local people leading or taking part, never hardship or
 * "traditional dress" imagery.
 *
 * In use: `circle` behind the workspace home hero. The other four were the
 * EQUIP Academy's (helpingSkills, groupSession, fieldDiscussion; homeVisit
 * behind its hero); with learning switched off (`EQUIP_ENABLED`, 2026-12-03)
 * they also serve as public-site heroes (`hero-images.ts`). The clinical /
 * training set that was tried on the courses and reverted (consulting room,
 * clinic, role play, results review) moved to `assets/photo-shelf/`
 * (2026-12-04), unserved, with its credits.
 *
 * Rules, the same as the team page's stock photo:
 * - Never caption one as, or place one beside the name of, anyone at the
 *   Center, and never describe one as a Center project or site.
 * - They are decorative (empty alt): the scene is illustrative, not a record.
 * - Swap each for the lab's own consented photographs when they exist.
 */

export type WorkspacePhoto = {
  src: string;
  /** What the photo shows — for the record, not for display. */
  scene: string;
  place: string;
  photographer: string;
  /** The Unsplash photo page. */
  source: string;
};

export const WORKSPACE_PHOTOS = {
  circle: {
    src: "/workspace/circle-hingoli.jpg",
    scene: "Women meeting in a circle in a field",
    place: "Hingoli, Maharashtra, India",
    photographer: "amol sonar",
    source: "https://unsplash.com/photos/1KntWz6Hpgc",
  },
  groupSession: {
    src: "/workspace/group-session.jpg",
    scene: "A woman leading a group session in a village room",
    place: "Not given by the photographer",
    photographer: "Frederick Shaw (Dropfast Collective)",
    source: "https://unsplash.com/photos/fvDYzuV3J94",
  },
  helpingSkills: {
    src: "/workspace/helping-skills-sao-luis.jpg",
    scene: "A health worker with a mother and her daughter",
    place: "São Luís, Maranhão, Brazil",
    photographer: "Carlos Magno",
    source: "https://unsplash.com/photos/wNcxVKDfwUQ",
  },
  /** The EQUIP Academy hero. Carries another organisation's logo on a
   *  shirt (under the hero's copy fade). */
  homeVisit: {
    src: "/workspace/home-visit.jpg",
    scene: "A health worker taking notes with an older woman at a home visit",
    place: "Not given by the photographer",
    photographer: "Frederick Shaw (Dropfast Collective)",
    source: "https://unsplash.com/photos/B2BoS4-3NDE",
  },
  fieldDiscussion: {
    src: "/workspace/field-discussion-nagpur.jpg",
    scene: "A small group in discussion, seated in a field",
    place: "Nagpur, Maharashtra, India",
    photographer: "EqualStock",
    source: "https://unsplash.com/photos/ZgCKShmRoZM",
  },
} satisfies Record<string, WorkspacePhoto>;
