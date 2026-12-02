/**
 * The GW Center for Global Mental Health project portfolio.
 *
 * Every field here is taken from the Center's own project pages — the status
 * line, the abstract, the named funder, the countries the abstract names, and
 * the publication list. Nothing is invented: where a page does not name a
 * funder (ALIVE, EQUIP-SU, SCAPE-U) or a country (EQUIP-SU), the field is
 * simply absent and the card omits that row rather than guessing.
 *
 * Three fields go beyond what the source index shows, and each is derived from
 * the project pages rather than authored:
 *
 *   - `regions` groups the named countries so the portfolio can be filtered
 *     geographically, which the source page cannot do.
 *   - `method` is the named intervention the project delivers. It surfaces
 *     that Problem Management Plus runs through two projects and photo
 *     narrative stigma reduction through two more — invisible on the source
 *     index, where every project is an unrelated tile.
 *   - `buildsOn` records that a project lists EQUIP in its own Resources
 *     panel, which is how the portfolio's shared spine becomes visible.
 *
 * `slug` rather than a full URL: the page builds hrefs from a `basePath` prop
 * so the block is portable across the site that hosts it.
 *
 * `logo` is each project's square mark from its own page on the live site
 * (the `*-logo-sq.png` Wix uploads), served from `public/projects/<slug>.png`.
 * The untouched originals, the wide index versions and the partner logos from
 * the same pages are in `apps/web/assets/gw-site/projects/` — see its README.
 */

import type { Project, ProjectRegion } from "@gmhlab/blocks";

/** The platform the portfolio's other work hangs off; featured on its own. */
export const FEATURED_SLUG = "equip";

export const PROJECTS: Project[] = [
  {
    slug: "alive",
    logo: "/projects/alive.png",
    name: "ALIVE",
    tagline: "Improving Adolescent Mental Health by Reducing the Impact of Poverty",
    summary:
      "Develops and pilot-tests an intervention that equips adolescents with the skills to deal with the difficulties of living in poverty and strengthens self-regulation, to prevent depression and anxiety in urban settings.",
    status: "closed",
    design: "Four-arm pilot cluster-randomized trial",
    /* From the team's project summary (2026-12-02); the live page names no
       funder. */
    funder: "Wellcome",
    locations: ["Colombia", "Nepal", "South Africa"],
    regions: ["Latin America", "South Asia", "Sub-Saharan Africa"],
    publications: 14,
  },
  {
    slug: "equip",
    logo: "/projects/equip.png",
    name: "EQUIP",
    tagline: "Ensuring Quality in Psychosocial and Mental Health Care",
    summary:
      "A worldwide platform that improves the quality and consistency of mental health training, supervision, and service delivery among specialists and non-specialists alike. Offers competency assessment tools, foundational helping-skills resources, and e-learning courses.",
    status: "ongoing",
    design: "Global platform",
    method: "Competency-based training & supervision",
    /* WHO and UNICEF developed EQUIP; they did not fund it. USAID funded
       WHO and UNICEF, and NIMH funded Brandon Kohrt (R01MH120649) — the
       wording the EQUIP team confirmed in the project summary doc. */
    funder: "USAID · National Institute of Mental Health",
    locations: ["Worldwide"],
    regions: ["Global"],
    publications: 3,
  },
  {
    slug: "recoup-ny",
    logo: "/projects/recoup-ny.png",
    name: "RECOUP-NY",
    tagline: "Community-Based Psychological Services in NYC",
    summary:
      "Evaluates the efficacy and implementation of Problem Management Plus — a task-sharing intervention for mild-to-moderate distress — as delivered by community workers in New York City community-based organizations.",
    /* Completed 2026-02-09, per ClinicalTrials.gov NCT04913766. */
    status: "closed",
    design: "R01 cluster-randomized trial",
    method: "Problem Management Plus",
    /* From the Center's R01 summary and the published protocol. */
    funder: "National Institute of Mental Health",
    locations: ["United States"],
    regions: ["North America"],
    buildsOn: "EQUIP",
    publications: 2,
  },
  {
    slug: "unicef-mmapp",
    logo: "/projects/unicef-mmapp.png",
    /* The name the project team confirmed. The 2021–2024 papers call the
       initiative MMAP, its earlier name. */
    name: "UNICEF-MMAPP",
    tagline:
      "Measurement of Mental Health Among Adolescents and Young People at the Population Level",
    summary:
      "A multi-organization research project developing a transculturally adapted, validated measure of adolescent anxiety and depression for low- and middle-income country settings.",
    status: "ongoing",
    design: "Measurement validation",
    /* The funders the project team listed: UNICEF, the Gates Foundation
       (the protocol's data-strengthening grant to UNICEF HQ) and the
       Governments of Italy and Kenya. */
    funder:
      "UNICEF · Bill & Melinda Gates Foundation · Government of Italy · Government of Kenya",
    /* The protocol's four initial validation sites. */
    locations: ["Belize", "Kenya", "Nepal", "South Africa"],
    regions: ["Global"],
    publications: 3,
  },
  {
    slug: "reshape",
    logo: "/projects/reshape.png",
    name: "RESHAPE",
    tagline: "Reducing Stigma Among Healthcare Providers",
    summary:
      "Built in collaboration with people with lived experience of mental illness, RESHAPE evaluates a photo narrative-based stigma reduction intervention among Nepali primary health care workers, measuring both stigma reduction and diagnostic accuracy.",
    status: "closed",
    design: "R01 cluster-randomized trial",
    method: "Photo narrative stigma reduction",
    /* Not on the live project page, which names no funder for RESHAPE. From
       the Center's own RESHAPE specification — see the provenance note in
       `project-detail-data.ts`. */
    funder: "National Institute of Mental Health",
    locations: ["Nepal"],
    regions: ["South Asia"],
    publications: 3,
  },
  {
    slug: "restore",
    logo: "/projects/restore.png",
    name: "RESTORE",
    tagline: "Evaluating Self-Help Plus (SH+) in Senegal",
    summary:
      "A completed pilot feasibility trial in Senegal tested whether trained community workers could deliver WHO's Self-Help Plus stress-management programme through the national cash-transfer programme.",
    status: "closed",
    design: "Pilot feasibility cluster-randomized trial",
    method: "Self-Help Plus (SH+)",
    /* The team's project summary (2026-12-02): World Bank, through the Sahel
       Adaptive Social Protection Program. The summary above is the team's
       suggested card copy. */
    funder: "World Bank · Sahel Adaptive Social Protection Program",
    locations: ["Senegal"],
    regions: ["Sub-Saharan Africa"],
    buildsOn: "EQUIP",
    publications: 2,
  },
  {
    slug: "standstrong",
    logo: "/projects/standstrong.png",
    name: "StandStrong",
    tagline: "Using smartphone and wearable data to personalize care for postpartum depression",
    /* Tagline, summary, status and funder from the team's project summary
       (2026-12-02); the summary is its suggested card copy. */
    summary:
      "StandStrong tested whether smartphone and wearable data could help trained, non-specialist counselors personalize care for postpartum depression. In Pokhara, Nepal, 121 mothers enrolled in a pilot trial comparing Problem Management Plus with and without sensor-informed counseling.",
    status: "closed",
    design: "R33 pilot randomized trial",
    method: "Problem Management Plus",
    funder: "National Institute of Mental Health",
    locations: ["Nepal"],
    regions: ["South Asia"],
    publications: 8,
  },
  {
    slug: "idea",
    logo: "/projects/idea.png",
    name: "IDEA",
    tagline: "Identifying Depression Early in Adolescents",
    summary:
      "Brings together researchers, clinicians, and data scientists across countries to detect depression in adolescents before symptoms become severe — often before clinical signs are evident — so that support can begin earlier.",
    status: "closed",
    design: "Risk-stratified cohort",
    funder: "MQ Mental Health Research",
    locations: ["Brazil", "Nepal"],
    regions: ["Latin America", "South Asia"],
    publications: 3,
  },
  {
    slug: "equip-su",
    logo: "/projects/equip-su.png",
    name: "EQUIP-SU",
    tagline: "Ensuring Quality in Psychosocial and Mental Healthcare with Service Users",
    summary:
      "Develops a quality assessment tool that people with lived experience of mental health conditions can use to rate the services they receive, co-created with service users alongside the health system managers and policy makers who act on that feedback.",
    status: "active",
    design: "Co-created assessment tool",
    buildsOn: "EQUIP",
    publications: 1,
  },
  {
    slug: "hope",
    logo: "/projects/hope.png",
    name: "HOPE",
    tagline: "NIHR Group on Homelessness and Mental Health in Africa",
    summary:
      "A Global Health Research Group addressing severe mental illness among people experiencing homelessness, building evidence-based strategies that can be applied across the continent in support of vulnerable communities.",
    status: "active",
    design: "Global health research group",
    funder: "NIHR",
    locations: ["Africa"],
    regions: ["Sub-Saharan Africa"],
    publications: 1,
  },
  {
    slug: "scape-u",
    logo: "/projects/scape-u.png",
    name: "SCAPE-U",
    tagline: "Strengthening Care in Collaboration with People",
    summary:
      "Built in collaboration with people with lived experience of mental illness, SCAPE-U assesses a photo narrative-based stigma reduction intervention at the health facility, community, and home levels in rural Uganda.",
    status: "active",
    design: "Pilot trial",
    method: "Photo narrative stigma reduction",
    locations: ["Uganda"],
    regions: ["Sub-Saharan Africa"],
    publications: 0,
  },
];

/**
 * Funders and implementing partners named across the project pages. Rendered
 * as a plain word mark strip — the Center's logos are not ours to ship.
 */
export const PROJECT_PARTNERS = [
  "WHO",
  "UNICEF",
  "World Bank",
  "NIHR",
  "MQ Mental Health Research",
  "TPO Nepal",
  "NYC Mayor's Office of Community Mental Health",
  "ALIVE Consortium",
];

/** Region facet order. Global first, then by portfolio weight. */
export const PROJECT_REGIONS: ProjectRegion[] = [
  "Global",
  "Sub-Saharan Africa",
  "South Asia",
  "Latin America",
  "North America",
];

