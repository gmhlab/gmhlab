/**
 * Innovation detail records for the GW Center for Global Mental Health.
 *
 * The shape they are written against (`InnovationDetail`) lives in
 * `@gmhlab/blocks`, which documents why the model looks the way it does.
 *
 * ## Provenance of the EQUIP record (rewritten 2026-12-12)
 *
 * The structure and the voice follow the Center's earlier EQUIP page
 * (gmhlab.github.io/monorepo/equip, the one embedded in the old Wix site).
 * That page was a design draft, and **its charts were placeholder data**: the
 * "78% increase in improvement", "2,450 trainees", "45 institutions" and
 * "15,500+ assessments" have no source and must not be brought back. Nor must
 * its partner strip, which named Gates, GAVI, the Global Fund and others with
 * no tie to EQUIP. What stands in their place:
 *
 * - **Usage figures**: the EQUIP team's usage tracker, March 2022 to October
 *   2026, the same as the EQUIP project page. The tracker has no country or
 *   language count, so 36 countries, 14 ENACT languages, 794 programs and
 *   10,001 assessments are the published March 2024 ones (Lancet Psychiatry).
 * - **Test results**: the pilots as cited on the project page; each carries
 *   its `source` slug.
 * - **1 in 7 / 1.2 billion**: WHO's "Mental disorders" fact sheet. The draft's
 *   "1 billion people lack access" misread it: that is how many live with a
 *   disorder.
 * - **Josephine Akellot's story**: the Uganda case study on the EQUIP
 *   platform (linked as the story's source), checked 2026-12-12. The quote is
 *   verbatim. The 240 people trained were trained by her and her colleagues.
 * - **Partners**: the project record's list (author affiliations).
 *
 * The step illustrations are from the live page's "How do I use it?" section,
 * now with all five of its steps; see
 * `apps/web/assets/gw-site/innovations/equip-how-do-i-use-it/README.md`. The
 * photographs are Unsplash stock (`./workspace-images`), decorative, and never
 * captioned as EQUIP's own.
 */

import type { InnovationDetail } from "@gmhlab/blocks";
import { EQUIP_HERO_IMAGE } from "./hero-images";
import { EQUIP_PROJECT_DETAIL } from "./project-detail-data";
import { WORKSPACE_PHOTOS } from "./workspace-images";

/**
 * Competency assessments submitted each month, March 2022 to October 2026,
 * one line per calendar year. Transcribed 2026-12-12 from the usage tracker's
 * "Monthly data" tab (the site owner approved publishing them); they sum to the 26,364
 * on this page and to the published 10,001 at March 2024. To extend, add the
 * new months and update the totals, the `stats`, the notes and the project
 * record together.
 */
const ASSESSMENTS_BY_MONTH = [
  244, 412, 281, 392, 453, 226, 1015, 457, 418, 453,
  470, 388, 350, 102, 311, 202, 193, 880, 376, 311, 555, 467,
  345, 305, 395, 761, 766, 565, 764, 464, 256, 261, 237, 656,
  727, 402, 193, 126, 285, 712, 355, 530, 498, 336, 308, 804,
  338, 268, 202, 558, 600, 627, 567, 1153, 911, 1133,
];

const MONTHS = [
  "January", "February", "March", "April", "May", "June", "July", "August",
  "September", "October", "November", "December",
];

/** The running total, month by month; each January opens its year's tick. */
function runningTotal(counts: number[], firstYear: number, firstMonth: number) {
  let total = 0;
  return counts.map((count, index) => {
    total += count;
    const month = (firstMonth + index) % 12;
    const year = firstYear + Math.floor((firstMonth + index) / 12);
    return {
      label: `${MONTHS[month]} ${year}`,
      values: [total],
      tick: month === 0 ? String(year) : undefined,
    };
  });
}

const REQUEST_TRAINING = "/contact?topic=equip#contact-form";
const EQUIP_PLATFORM = "https://equipcompetency.org/en-gb";

export const EQUIP_DETAIL: InnovationDetail = {
  slug: "equip",
  name: "EQUIP Platform",
  expandedName: "Ensuring Quality in Psychosocial and Mental Health Care",
  tagline: "Evidence-based quality improvement for mental health services",
  logo: "/projects/equip.png",
  badges: [
    { label: "WHO/UNICEF Partnership", tone: "info" },
    { label: "Active", tone: "success" },
  ],
  heroImage: EQUIP_HERO_IMAGE,

  headline: "A structured approach to transforming mental health care quality",
  summary:
    "EQUIP is a competency-based training and supervision system designed to ensure non-specialist providers can deliver high-quality psychological interventions. Developed in partnership with WHO and UNICEF, EQUIP standardizes how we assess, train, and support mental health workers in low-resource settings worldwide.",
  highlights: [
    {
      heading: "Free, evidence-based, backed by WHO and UNICEF",
      body: "There is no subscription and no paywall. Register, and the assessment tools, e-learning courses and results charts are yours to use. In its first two years EQUIP supported 794 training programs in 36 countries.",
    },
    {
      heading: "Turn good trainers into great ones",
      body: "EQUIP shows trainers as much about their teaching as about their trainees. Results are charted for each person and for the whole group, so you can see which skills everyone finds hard, where the curriculum falls short, and where limited supervision time will do the most good.",
    },
    {
      heading: "Your language, your context, your culture",
      body: "Eye contact, touch and open body language do not mean the same thing everywhere. Partners in Ethiopia, Jordan, Kenya, Lebanon, Peru, Uganda and Zambia adapted and tested the tools and role plays in their own settings, and ENACT, the core tool, is available in 14 languages.",
    },
  ],
  actions: [
    { label: "Request training", href: REQUEST_TRAINING },
    { label: "Use the platform", href: EQUIP_PLATFORM, variant: "outline" },
  ],
  glyph: "competency",
  photos: [
    WORKSPACE_PHOTOS.helpingSkills.src,
    WORKSPACE_PHOTOS.groupSession.src,
    WORKSPACE_PHOTOS.circle.src,
  ],
  stats: [
    { value: "36", label: "Countries in the first two years" },
    { value: "14", label: "Languages for the core tool" },
    { value: "2,518", label: "Trainings since 2022" },
  ],

  partnersNote: "Built and tested with partners around the world",
  partners: EQUIP_PROJECT_DETAIL.partners,

  processNote: "Five steps, repeated as your team learns",
  process: [
    {
      heading: "Prepare",
      body: "Set up your team on the platform and choose the assessment tool that fits the people they support.",
      image: {
        src: "/innovations/equip/prepare.webp",
        alt: "A laptop showing three team members, one marked with a check",
      },
    },
    {
      heading: "Observe",
      body: "Watch each provider in a short, standardized role play or a live session.",
      image: {
        src: "/innovations/equip/observe.webp",
        alt: "A supervisor with a clipboard watches a provider's session with a client",
      },
    },
    {
      heading: "Rate",
      body: "Check off the behaviors you saw, both the helpful ones and any that could do harm.",
      image: {
        src: "/innovations/equip/rate.webp",
        alt: "A hand ticking items off a checklist on a clipboard",
      },
    },
    {
      heading: "Visualize",
      body: "See the results charted at once, for one person or the whole group.",
      image: {
        src: "/innovations/equip/visualize.webp",
        alt: "A tablet showing a bar chart and a trend line rising",
      },
    },
    {
      heading: "Feedback",
      body: "Tell each provider what they do well and what to practice next, then plan training around the gaps.",
      image: {
        src: "/innovations/equip/feedback.webp",
        alt: "A trainer points to a document while talking a health worker through it",
      },
    },
  ],

  testing: {
    challenge: {
      eyebrow: "The global challenge",
      value: "1 in 7",
      body: "people live with a mental disorder, and most cannot get effective care",
      note: "About 1.2 billion people in 2023.",
      source: {
        label: "World Health Organization",
        href: "https://www.who.int/news-room/fact-sheets/detail/mental-disorders",
      },
    },
    results: [
      {
        heading: "Competency assessments",
        value: "26,364",
        note: "Completed on the platform from March 2022 to October 2026",
        facts: [
          { value: "2,518", label: "Trainings" },
          { value: "7,122", label: "Registrations" },
        ],
        chart: {
          kind: "area",
          title: "Competency assessments completed on EQUIP, running total by month",
          series: ["Assessments in total"],
          changeLabel: "that month",
          points: runningTotal(ASSESSMENTS_BY_MONTH, 2022, 2),
        },
      },
      {
        heading: "Fewer harmful skills",
        value: "4.06 → 0.04",
        note: "Harmful skills per trainee, before and after. A pilot with 24 refugee facilitators in Ethiopia",
        chart: {
          kind: "columns",
          title: "Average number of skills per trainee rated helpful and harmful, Ethiopia pilot",
          series: ["Helpful", "Harmful"],
          points: [
            { label: "Before training", values: [1.48, 4.06] },
            { label: "After supervision", values: [10.54, 0.04] },
          ],
        },
        source:
          "competency-based-training-and-supervision-development-of-the-who-unice",
      },
      {
        heading: "Trainees assessed",
        value: "12,706",
        note: "By year. 2022 starts in March, and 2026 runs to October",
        chart: {
          kind: "columns",
          title: "Trainees assessed on EQUIP each year",
          series: ["Trainees assessed"],
          points: [
            { label: "2022", values: [1450] },
            { label: "2023", values: [1807] },
            { label: "2024", values: [2463] },
            { label: "2025", values: [2991] },
            { label: "2026", values: [3995] },
          ],
        },
      },
    ],
    takeaway:
      "In Lebanon, 24 facilitators were randomly assigned to EQUIP-based training or the usual course, both the same length. The EQUIP group finished 17% stronger in skills for working with children and 18% stronger in running groups.",
  },

  /* The page shows five at most. The other works that mention EQUIP are on
     the project record. */
  publicationsNote: "Five papers to start with",
  publications: [
    {
      slug: "competency-based-training-and-supervision-development-of-the-who-unice",
      note: "How EQUIP was developed and piloted",
    },
    {
      slug: "evaluation-of-competency-driven-training-for-facilitators-delivering-a",
      note: "The Lebanon comparison",
    },
    {
      slug: "a-mixed-methods-evaluation-of-a-world-health-organization-competency-b",
      note: "Foundational helping skills, tested in three countries",
    },
    {
      slug: "perspectives-on-competency-based-feedback-for-training-non-specialists",
      note: "What trainers and trainees say about the feedback",
    },
    {
      slug: "ensuring-quality-in-psychological-support-who-equip-developing-a-compe",
      note: "Why EQUIP exists",
    },
  ],

  story: {
    heading: "How EQUIP changed training in Uganda",
    paragraphs: [
      "With 12 years in mental health behind her, Josephine Akellot kept meeting the same problem: a written test at the end of a course could not tell her who was ready to support someone safely.",
      "At HealthRight Uganda, her team built EQUIP into its courses for community health workers learning Group Interpersonal Therapy. They wrote role plays from the conversations health workers really have, scored them with ENACT and GroupACT, and pointed supervision at whatever the scores flagged.",
      "She and her colleagues have since used EQUIP to train more than 240 people, across 971 assessments.",
    ],
    quote: "EQUIP has made me a better trainer.",
    name: "Josephine Akellot, MSc",
    role: "Clinical psychologist and EQUIP trainer",
    organization: "HealthRight Uganda",
    stats: [
      { value: "68%", label: "Fewer harmful behaviors" },
      { value: "92%", label: "More helpful behaviors" },
      { value: "190", label: "Women given group therapy" },
    ],
    source: {
      label: "Read the Uganda case study (PDF)",
      href: "https://equipcompetency.org/sites/default/files/downloads/2025-09/Uganda%20case%20study.pdf",
    },
  },

  relatedNote: "Center projects that use EQUIP or extend it",
  related: [
    {
      heading: "EQUIP research",
      logo: "/projects/equip.png",
      body: "How the tools were developed, adapted with partners in seven countries, piloted in six and compared with standard training.",
      href: "/projects/equip",
    },
    {
      heading: "EQUIP-SU",
      logo: "/projects/equip-su.png",
      body: "Adds the other side of the room: a tool that people who use mental health services can use to rate the care they receive.",
      href: "/projects/equip-su",
    },
    {
      heading: "RESHAPE",
      logo: "/projects/reshape.png",
      body: "Reduces stigma among primary care workers in Nepal, and uses ENACT to measure the skills they bring to patients.",
      href: "/projects/reshape",
    },
    {
      heading: "RESTORE",
      logo: "/projects/restore.png",
      body: "Tested Self-Help Plus in Senegal, with community facilitators assessed on the EQUIP platform during their training.",
      href: "/projects/restore",
    },
  ],

  resourcesHeading: "Training and implementation resources",
  resourcesNote:
    "EQUIP is free. Register on the platform to assess your team, or start with the manuals and guides below.",
  resources: [
    {
      glyph: "competency",
      label: "EQUIP platform",
      detail: "Register, assess and see your results",
      href: EQUIP_PLATFORM,
    },
    {
      glyph: "care-delivery",
      label: "Quick start guide",
      detail: "Your first assessment, step by step",
      href: "https://equipcompetency.org/en-gb/resources/5060",
    },
    {
      glyph: "measurement",
      label: "Competency assessment tools",
      detail: "The full compendium, WHO and UNICEF, 2026",
      href: "https://www.who.int/publications/i/item/9789240121041",
    },
    {
      glyph: "publication",
      label: "Foundational helping skills training manual",
      detail: "WHO and UNICEF, 2025",
      href: "https://www.who.int/publications/i/item/9789240105935",
    },
    {
      glyph: "community",
      label: "Case studies",
      detail: "EQUIP in Kenya, Nepal, Nigeria, Peru and Uganda",
      href: "https://equipcompetency.org/en-gb/resources/7810",
    },
    {
      glyph: "task-sharing",
      label: "The research behind EQUIP",
      detail: "Pilots, findings and every publication",
      href: "/projects/equip",
    },
  ],

  cta: {
    heading: "Implement EQUIP in your setting",
    body: "We provide training, consultation, and implementation support for organizations looking to use EQUIP to improve mental health service quality.",
    actions: [
      { label: "Request training", href: REQUEST_TRAINING },
      { label: "Use the platform", href: EQUIP_PLATFORM, variant: "outline" },
    ],
  },
};

/** Every innovation with a detail record, keyed by slug. */
export const INNOVATION_DETAILS: Record<string, InnovationDetail> = {
  [EQUIP_DETAIL.slug]: EQUIP_DETAIL,
};

/** Slugs with a detail page, so index cards link only where a route exists. */
export const INNOVATION_DETAIL_SLUGS = Object.keys(INNOVATION_DETAILS);

export function getInnovationDetail(
  slug: string,
): InnovationDetail | undefined {
  return INNOVATION_DETAILS[slug];
}
