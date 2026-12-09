/**
 * Innovation detail records for the GW Center for Global Mental Health.
 *
 * The shape they are written against (`InnovationDetail`) lives in
 * `@gmhlab/blocks`, which documents why the model looks the way it does.
 *
 * ## Provenance
 *
 * The EQUIP record is transcribed from the Center's EQUIP platform page (the
 * `gw-innovation-detail-wireframe.html` mock rebuilt in this repo). The stats
 * are the EQUIP team's usage tracker (see the comment on `stats`); the
 * process stages, components and deployment sites come from that source.
 *
 * The publication list is the one thing that is **not** transcribed. It holds
 * slugs into `PUBLICATIONS` (`./publications-data`), so the evidence section
 * renders real journals, DOIs and citation counts. The three citations that
 * were previously hardcoded had all silently drifted from the records they
 * duplicated — every title abbreviated, and `"Frontiers"` (a publisher) given
 * as a journal. Referencing them fixes that permanently.
 *
 * The process-step illustrations are from the live EQUIP page's "How do I use
 * it?" section; originals and the edits made to them are in
 * `apps/web/assets/gw-site/innovations/equip-how-do-i-use-it/README.md`.
 *
 * The `href`s below are placeholders (`#`) except where a real route exists.
 */

import type { InnovationDetail } from "@gmhlab/blocks";
import { EQUIP_HERO_IMAGE } from "./hero-images";

export const EQUIP_DETAIL: InnovationDetail = {
  slug: "equip",
  name: "EQUIP Platform",
  expandedName: "Ensuring Quality in Psychosocial and Mental Health Care",
  logo: "/projects/equip.png",
  badges: [
    { label: "WHO/UNICEF Partnership", tone: "info" },
    { label: "Active", tone: "success" },
  ],
  heroImage: EQUIP_HERO_IMAGE,
  summary:
    "EQUIP is a competency-based training and supervision system designed to ensure non-specialist providers can deliver high-quality psychological interventions. Developed in partnership with WHO and UNICEF, EQUIP standardizes how we assess, train, and support mental health workers in low-resource settings worldwide.",
  actions: [
    { label: "Request Training →", href: "#" },
    { label: "Download Toolkit", href: "#", variant: "outline" },
  ],
  glyph: "competency",
  /* Cumulative platform use, March 2022 – October 2026, from the EQUIP
     team's usage tracker — the same figures as the EQUIP project page. The
     tracker has no country count, so the published 36 (March 2024) stays in
     the deployments note rather than beside newer numbers. The wireframe's
     "25+ countries / 5K+ providers / 12 publications" were placeholders. */
  stats: [
    { value: "2,518", label: "Trainings" },
    { value: "12,706", label: "Trainees assessed" },
    { value: "26,364", label: "Competency assessments" },
  ],

  processNote:
    "EQUIP uses a four-stage cycle to build and maintain provider competency",
  process: [
    {
      heading: "Baseline Assessment",
      body: "Evaluate provider skills using standardized role-play scenarios and competency rubrics",
      image: {
        src: "/innovations/equip/rate.webp",
        alt: "A hand ticking items off a checklist on a clipboard",
      },
    },
    {
      heading: "Targeted Training",
      body: "Deliver focused skill-building based on identified competency gaps",
      image: {
        src: "/innovations/equip/feedback.webp",
        alt: "A trainer points to a document while talking a health worker through it",
      },
    },
    {
      heading: "Supervised Practice",
      body: "Support providers during real-world delivery with structured supervision",
      image: {
        src: "/innovations/equip/observe.webp",
        alt: "A supervisor with a clipboard watches a provider's session with a client",
      },
    },
    {
      heading: "Ongoing Evaluation",
      body: "Continuously monitor competency and provide feedback for improvement",
      image: {
        src: "/innovations/equip/visualize.webp",
        alt: "A tablet showing a bar chart and a trend line rising",
      },
    },
  ],


  componentsNote: "The EQUIP system includes three integrated components",
  components: [
    {
      glyph: "measurement",
      heading: "Competency Assessment Tools",
      body: "Standardized rubrics and rating scales for evaluating counselor performance across key therapeutic competencies like empathy, collaboration, and behavioral activation techniques.",
    },
    {
      glyph: "competency",
      heading: "Training Curriculum",
      body: "Modular training materials adaptable to different interventions (PM+, IPT, behavioral activation) and cultural contexts. Includes facilitator guides and participant workbooks.",
    },
    {
      glyph: "task-sharing",
      heading: "Supervision Framework",
      body: "Structured supervision protocols for ongoing support, including group supervision models and individual feedback mechanisms for continuous quality improvement.",
    },
  ],

  sitesNote:
    "EQUIP's digital platform was used in 36 countries in its first two years, in partnership with local organizations",
  mapCaption: "[ Interactive Map Showing Implementation Sites ]",
  sitesListHeading: "Active Implementation Sites",
  sites: [
    { flag: "🇳🇵", name: "Nepal", partner: "TPO Nepal" },
    { flag: "🇺🇬", name: "Uganda", partner: "Makerere University" },
    { flag: "🇵🇰", name: "Pakistan", partner: "Shifa Tameer-e-Millat" },
    { flag: "🇱🇷", name: "Liberia", partner: "Carter Center" },
    { flag: "🇪🇹", name: "Ethiopia", partner: "Addis Ababa University" },
    { flag: "🇿🇦", name: "South Africa", partner: "Wits Health" },
  ],

  publicationsNote:
    "Peer-reviewed publications documenting EQUIP's development and effectiveness",
  publications: [
    {
      slug: "competency-based-training-and-supervision-development-of-the-who-unice",
      note: "Platform description",
    },
    {
      slug: "perspectives-on-competency-based-feedback-for-training-non-specialists",
      note: "Multi-site qualitative study",
    },
    {
      slug: "integrating-equip-competency-based-training-into-a-university-curricul",
      note: "Curriculum integration",
    },
    {
      slug: "multi-level-mental-health-related-stigma-interventions-in-healthcare-s",
    },
    {
      slug: "an-evaluation-of-non-specialist-training-and-delivery-of-a-brief-cogni",
    },
    {
      slug: "combining-self-regulation-and-poverty-reduction-to-prevent-depression",
    },
    {
      slug: "adapted-early-adolescent-skills-for-emotions-ease-to-decrease-psycholo",
    },
    {
      slug: "predictors-of-caregiver-support-intervention-outcomes-for-refugees-in",
    },
    {
      slug: "a-guide-to-selecting-psychological-interventions-that-can-be-delivered",
    },
    {
      slug: "an-app-based-who-mental-health-guide-for-depression-detection",
    },
    {
      slug: "expanding-the-non-clinical-mental-health-workforce-protocol-for-a-rand",
    },
    {
      slug: "assessment-of-key-interviewing-factors-for-research-assistants-akira-d",
    },
    {
      slug: "why-can-t-we-talk-about-suicide",
    },
    {
      slug: "piloting-competency-assessments-for-an-evidence-based-brief-psychologi",
    },
    {
      slug: "addressing-what-matters-most-to-reduce-mental-health-stigma-in-primary",
    },
    {
      slug: "the-impact-of-task-sharing-scalable-mental-health-interventions-on-non",
    },
    {
      slug: "practitioners-perspectives-on-preparing-for-and-delivering-remote-psyc",
    },
    {
      slug: "sustainable-partnerships-to-ensure-quality-in-psychological-support-eq",
    },
    {
      slug: "pretraining-skills-as-predictors-of-competence-of-nonspecialists-in-de",
    },
    {
      slug: "perinatal-depression-and-implementation-of-the-thinking-healthy-progra",
    },
    {
      slug: "a-mixed-methods-evaluation-of-a-world-health-organization-competency-b",
    },
    {
      slug: "transforming-mental-healthcare-in-higher-education-through-scalable-me",
    },
    {
      slug: "identifying-core-competencies-for-remote-delivery-of-psychological-int",
    },
    {
      slug: "experiences-and-perceptions-of-telephone-delivery-of-the-common-elemen",
    },
    {
      slug: "competency-based-pre-service-education-for-clinical-psychology-trainin",
    },
    {
      slug: "improving-inter-rater-reliability-of-the-enhancing-assessment-of-commo",
    },
    {
      slug: "20-4-evaluating-competencies-of-nonspecialist-providers-in-child-and-a",
    },
    {
      slug: "the-who-equip-foundational-helping-skills-trainer-s-curriculum",
    },
    {
      slug: "like-a-doctor-like-a-brother-achieving-competence-amongst-lay-health-w",
    },
    {
      slug: "covid-19-mental-health-impact-and-responses-in-low-income-and-middle-i",
    },
    {
      slug: "assessment-of-service-provider-competency-for-child-and-adolescent-psy",
    },
    {
      slug: "common-factors-in-psychological-treatments-delivered-by-non-specialist",
    },
    {
      slug: "ensuring-quality-in-psychological-support-who-equip-developing-a-compe",
    },
    {
      slug: "scaling-up-mental-health-care-and-psychosocial-support-in-low-resource",
    },
    {
      slug: "use-of-role-plays-to-assess-therapist-competency-and-its-association-w",
    },
    {
      slug: "how-competent-are-non-specialists-trained-to-integrate-mental-health-s",
    },
  ],

  relatedNote: "Research initiatives that use or build upon the EQUIP platform",
  related: [
    {
      heading: "The EQUIP research programme",
      body: "How the tools were developed, adapted with partners in seven countries, piloted in six and compared with standard training.",
      href: "/projects/equip",
    },
    {
      heading: "EQUIP-SU",
      body: "Extends EQUIP to include service users (people with lived experience) in competency assessment and training.",
    },
    {
      heading: "RESHAPE",
      body: "Uses EQUIP methodology to train healthcare providers in stigma reduction interventions.",
      href: "/projects/reshape",
    },
    {
      heading: "RESTORE",
      body: "World Bank-funded project using EQUIP to evaluate Self-Help Plus (SH+) delivery quality.",
    },
  ],

  cta: {
    heading: "Implement EQUIP in Your Setting",
    body: "We provide training, consultation, and implementation support for organizations looking to use EQUIP to improve mental health service quality.",
    actions: [
      { label: "Request Training", href: "#", variant: "secondary" },
      { label: "Contact Us", href: "#", variant: "outline" },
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
