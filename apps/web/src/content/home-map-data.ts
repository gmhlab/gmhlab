/**
 * Where each project works, for the home page's world map.
 *
 * Provenance:
 *
 *   - Name, tagline, logo and status are read from `PROJECTS`, so the map
 *     follows the portfolio. Only the sites are written here.
 *   - Every site is one that project's detail record
 *     (`project-detail-data.ts`) names. A `place` is given only where that
 *     record names a city or district as a study site. Where it names only the
 *     country (RESHAPE's "Rural and peri-urban Nepal", RESTORE's "four
 *     communes in Senegal"), the site is the country, marked near its middle.
 *   - Partner institutions and validation datasets are not sites: IDEA's
 *     Dunedin and Great Smoky Mountains cohorts are left off, as they are from
 *     its `locations`.
 *   - EQUIP is used worldwide. Its marked sites are the six pilot countries,
 *     and the map labels them so. Three of them (Lebanon, Peru, Zambia) are in
 *     no project's `locations`; the home page's stat band counts these sites
 *     too, so its figure matches the map's lights.
 *   - Coordinates are the places' own, rounded to a tenth of a degree or so;
 *     the map is far coarser than that.
 *
 * A project with no entry in `SITES` is left off the map rather than shown
 * nowhere. Add its sites when you add it to the portfolio.
 */

import type { HomeMapProject, HomeMapSite, Project } from "@gmhlab/blocks";
import { PROJECTS } from "./projects-data";

const country = (
  name: string,
  countryCode: string,
  lat: number,
  lng: number,
): HomeMapSite => ({ country: name, countryCode, lat, lng });

const KENYA = country("Kenya", "KE", 0.2, 37.9);
const NEPAL = country("Nepal", "NP", 28.2, 84.1);
const KATHMANDU: HomeMapSite = { ...NEPAL, place: "Kathmandu", lat: 27.7, lng: 85.3 };
const SOUTH_AFRICA = country("South Africa", "ZA", -29, 25);
const UGANDA = country("Uganda", "UG", 1.3, 32.4);
const ETHIOPIA = country("Ethiopia", "ET", 9, 39.6);

const SITES: Record<string, Pick<HomeMapProject, "sites" | "worldwide" | "sitesLabel">> = {
  alive: {
    sites: [
      { country: "Colombia", countryCode: "CO", place: "Bogotá", lat: 4.7, lng: -74.1 },
      KATHMANDU,
      { ...SOUTH_AFRICA, place: "Cape Town", lat: -33.9, lng: 18.5 },
    ],
  },
  equip: {
    worldwide: true,
    sitesLabel: "Piloted in",
    sites: [
      ETHIOPIA,
      KENYA,
      country("Lebanon", "LB", 33.9, 35.8),
      country("Peru", "PE", -9.8, -75.2),
      UGANDA,
      country("Zambia", "ZM", -13.8, 27.8),
    ],
  },
  "recoup-ny": {
    sites: [
      { country: "United States", countryCode: "US", place: "New York City", lat: 40.7, lng: -74 },
    ],
  },
  "unicef-mmapp": {
    sites: [country("Belize", "BZ", 17.2, -88.7), KENYA, KATHMANDU, SOUTH_AFRICA],
  },
  reshape: { sites: [NEPAL] },
  restore: { sites: [country("Senegal", "SN", 14.5, -14.6)] },
  standstrong: {
    sites: [
      { ...NEPAL, place: "Pokhara", lat: 28.2, lng: 84 },
      { ...NEPAL, place: "Chitwan", lat: 27.6, lng: 84.4 },
      { ...NEPAL, place: "Dhulikhel", lat: 27.6, lng: 85.5 },
    ],
  },
  idea: {
    sites: [
      { country: "Brazil", countryCode: "BR", place: "Porto Alegre", lat: -30, lng: -51.2 },
      KATHMANDU,
      { country: "Nigeria", countryCode: "NG", place: "Lagos", lat: 6.5, lng: 3.4 },
      country("United Kingdom", "GB", 52.8, -1.6),
    ],
  },
  "equip-su": { sites: [country("Liberia", "LR", 6.5, -9.4), NEPAL] },
  hope: {
    sites: [
      { ...ETHIOPIA, place: "Addis Ababa", lat: 9, lng: 38.8 },
      { country: "Ghana", countryCode: "GH", place: "Tamale", lat: 9.4, lng: -0.8 },
      { ...KENYA, place: "Nairobi", lat: -1.3, lng: 36.8 },
      { ...KENYA, place: "Makueni", lat: -1.8, lng: 37.6 },
    ],
  },
  "scape-u": {
    sites: [
      { ...UGANDA, place: "Kampala", lat: 0.3, lng: 32.6 },
      { ...UGANDA, place: "Wakiso", lat: 0.4, lng: 32.4 },
    ],
  },
};

/* The same words the projects index uses. */
const STATUS: Record<Project["status"], string> = {
  active: "Active enrollment",
  ongoing: "Ongoing",
  closed: "Enrollment closed",
};

export const HOME_MAP_PROJECTS: HomeMapProject[] = PROJECTS.flatMap((project) => {
  const where = SITES[project.slug];
  return where
    ? {
        slug: project.slug,
        name: project.name,
        tagline: project.tagline,
        href: `/projects/${project.slug}`,
        logo: project.logo,
        status: STATUS[project.status],
        ...where,
      }
    : [];
});
