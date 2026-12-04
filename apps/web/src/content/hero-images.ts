/**
 * Hero background photographs. The home, projects, publications and contact
 * heroes are GW's own (below); RECOUP-NY's, the innovations pages', EQUIP's
 * and IDEA's are credited Unsplash stock; every other one is a **demo
 * placeholder**, not a Center asset. Swap each for a Center photograph (or a
 * local file in this app) before the site goes live.
 *
 * Lorem Picsum serves one fixed photo per numeric id or seed, so these URLs
 * are stable rather than random, but they are stock imagery and they make the
 * pages depend on a third-party host at runtime. The team photo is "Diverse
 * team collaborates around a table in office" by Vitaly Gariev, free under
 * the Unsplash License (unsplash.com/photos/fm4B1xWEIsU) — stock people, so it
 * must never be captioned as, or placed beside the name of, anyone at the
 * Center.
 *
 * The blocks render them decoratively (empty alt) through the brand duotone
 * and a surface wash, under each hero's graphics-kit motif — which is why a
 * placeholder's subject barely matters. A real photograph will matter more:
 * pick one with its subject on the right, where the wash is lightest.
 */

import { WORKSPACE_PHOTOS } from "./workspace-images";

/*
 * GW's own photographs, from the university photo archive. Each is shipped
 * from `public/heroes/` resized to 1920px wide at JPEG quality 50 with `sips`,
 * with no other edit unless noted: it is only ever seen through the duotone
 * and the wash, which hide the compression. Originals are not kept in the repo.
 */

/** Professors Gate in autumn — `Campus-Fall-UP-JMC-2012-9731.jpg` (Jessica
 *  McConnell Burt, 2012, © The George Washington University). The top 50px
 *  (at 1920 wide) are cropped off so the GW book sits at the hero's top. */
export const HOME_HERO_IMAGE = "/heroes/professors-gate.jpg";
/** Kogan Plaza's gazebo through cherry blossom — `Campus_2021_WLA-7028.jpg`
 *  (William Atkins, 14 April 2021, © The George Washington University). */
export const PROJECTS_HERO_IMAGE = "/heroes/kogan-plaza-blossom.jpg";
/** A campus rotunda's "George Washington University" frieze, looking up —
 *  `Campus_2024_WLA_DSCF0072.RAF36558.jpg` (William Atkins, 12 January 2024;
 *  the file carries no copyright field). */
export const PUBLICATIONS_HERO_IMAGE = "/heroes/gw-rotunda.jpg";
/** The campus bust of George Washington in profile —
 *  `George_Bust_2018_WLA-2-3.jpg` (William Atkins, 20 November 2018,
 *  © The George Washington University). */
export const CONTACT_HERO_IMAGE = "/heroes/washington-bust.jpg";
/*
 * The member workspace's Unsplash photos, freed when EQUIP Academy was
 * switched off (2026-12-04). Credits and places are in `./workspace-images`;
 * each is 1600px wide. Chosen so a stated place never contradicts the page:
 * IDEA works in Brazil, and the others name no place or sit on a page that
 * is not about one.
 */
/** A small group in discussion, seated in a field (Nagpur, India). */
export const INNOVATIONS_HERO_IMAGE = WORKSPACE_PHOTOS.fieldDiscussion.src;
export const TEAM_HERO_IMAGE =
  "https://images.unsplash.com/photo-1758873269276-9518d0cb4a0b?fm=jpg&q=70&w=1920&fit=crop";
export const RESHAPE_HERO_IMAGE =
  "https://picsum.photos/seed/gw-reshape/1920/1080";
/** A health worker taking notes at a home visit — the EQUIP Academy's own
 *  hero. A shirt carries another organisation's name, at the left under the
 *  copy fade. */
export const EQUIP_HERO_IMAGE = WORKSPACE_PHOTOS.homeVisit.src;
/** A woman leading a group session in a village room. */
export const EQUIP_PROJECT_HERO_IMAGE = WORKSPACE_PHOTOS.groupSession.src;
/** The Statue of Liberty and lower Manhattan's skyline under a blue sky —
 *  "Statue of Liberty & Manhattan" by Pierre Blaché, free under the Unsplash
 *  License (unsplash.com/photos/VMNG8BYFQfs), shipped 1920 × 1080 at JPEG
 *  quality 50 (2026-12-03). Stock, like the team photo. It replaces the
 *  project Drive's "RECOUP-NY_Header Photo.jpg", which is only 512 × 339. */
export const RECOUP_NY_HERO_IMAGE = "/heroes/recoup-ny-skyline.jpg";
export const UNICEF_MMAP_HERO_IMAGE =
  "https://picsum.photos/seed/gw-unicef-mmap/1920/1080";
export const ALIVE_HERO_IMAGE = "https://picsum.photos/seed/gw-alive/1920/1080";
export const RESTORE_HERO_IMAGE =
  "https://picsum.photos/seed/gw-restore/1920/1080";
export const STANDSTRONG_HERO_IMAGE =
  "https://picsum.photos/seed/gw-standstrong/1920/1080";
export const EQUIP_SU_HERO_IMAGE =
  "https://picsum.photos/seed/gw-equip-su/1920/1080";
/** A health worker with a mother and her daughter (São Luís, Brazil — one of
 *  IDEA's countries). */
export const IDEA_HERO_IMAGE = WORKSPACE_PHOTOS.helpingSkills.src;
export const SCAPE_U_HERO_IMAGE =
  "https://picsum.photos/seed/gw-scape-u/1920/1080";
/* HOPE has no hero image on purpose: its summary asks for no identifiable
   street photographs without consent, which a stock placeholder could be. */

/** News: the Center's own photo of a Nepal Mental Health Research Network
 *  session, from that post (assets/gw-site/news/README.md). */
export const NEWS_HERO_IMAGE =
  "/news/a-heartfelt-thank-you-from-the-nmhrn-webinar-series/cover.jpg";
