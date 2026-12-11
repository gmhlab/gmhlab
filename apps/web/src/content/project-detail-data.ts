/**
 * Project detail records for the GW Center for Global Mental Health.
 *
 * The shape they are written against — `ProjectDetail` and the resolvers that
 * read it — lives in `@gmhlab/blocks`, which documents why the model looks the
 * way it does. This module is the content.
 *
 * ## Provenance
 *
 * The RESHAPE record is transcribed from the Center's own RESHAPE project
 * specification (Google Doc `1WXn0VBFaiDH0r1621TGrIpIg1865LkosrAPn6eKYxJA`,
 * read 2026-08-13), which supersedes the shorter abstract on the live
 * `/projects/reshape` page. The funder (NIMH / R01), the enrollment targets,
 * the eligibility criteria, the assessment schedule and all four objectives
 * with their instruments come from that document. Partner and resource links
 * come from the live page, which is the only source for them.
 *
 * The UNICEF-MMAP and EQUIP records (added 2026-10-28) are transcribed from
 * the Center's project summaries in the same Drive folder ("UNICEF-MMAP
 * (Project Summary)", `1mszKp4gDl6KuNq95UPVSp0SJ1nPVx99PosGay25KObI`;
 * "EQUIP (Project Summary)", `19qLeAP6AiL_Y0_Swsfk4fTolT79mRD5hQKPifLDmuKw`),
 * which were compiled from the published papers. Every number in them is a
 * published one — the summaries cite each source — and the `findings` cards
 * name the paper each figure is from. Nothing unpublished (usage dashboards,
 * grant documents) is used. Neither source ranks its objectives, so neither
 * record does.
 *
 * **Facts come from the sources; the prose does not.** Every sentence here is
 * the Center's own wording, never a near-copy of a paper or of the summary
 * docs compiled from them — see "Project and innovation detail prose" in
 * `apps/web/CLAUDE.md` for the rule and the check.
 *
 * The ALIVE, RESTORE and StandStrong records (added 2026-12-02) are written
 * from the teams' own updated project summaries, and follow each summary's
 * notes for the web team; each record's comment lists those notes. The
 * EQUIP-SU, HOPE, IDEA and SCAPE-U records (added the same day) follow the
 * same practice, from the summaries in each project's Drive folder; with them
 * every project in the portfolio has a detail page.
 *
 * Two things are deliberately *not* stored here:
 *
 *   - **Publications.** `publications` holds slugs into `PUBLICATIONS`
 *     (`./publications-data`), so the evidence section renders real journals,
 *     DOIs, citation counts and open-access status from the Center's actual
 *     bibliography instead of a restated list that drifts. The optional `note`
 *     records what a work *is* to this project (its trial protocol, its pilot,
 *     its primary outcomes) — a relationship the bibliography does not carry.
 *   - **Related projects.** `relatedSlugs` indexes `PROJECTS`
 *     (`./projects-data`), so a related card's name and tagline stay in step
 *     with the portfolio.
 *
 * Both resolve at render time and both fail soft: an unknown slug is skipped,
 * never rendered as a broken row.
 */

import type { ProjectDetail } from "@gmhlab/blocks";
import {
  ALIVE_HERO_IMAGE,
  EQUIP_PROJECT_HERO_IMAGE,
  EQUIP_SU_HERO_IMAGE,
  IDEA_HERO_IMAGE,
  RECOUP_NY_HERO_IMAGE,
  RESHAPE_HERO_IMAGE,
  RESTORE_HERO_IMAGE,
  SCAPE_U_HERO_IMAGE,
  STANDSTRONG_HERO_IMAGE,
  UNICEF_MMAP_HERO_IMAGE,
} from "./hero-images";

/* -------------------------------------------------------------------------- */
/* RESHAPE                                                                     */
/* -------------------------------------------------------------------------- */

export const RESHAPE_DETAIL: ProjectDetail = {
  slug: "reshape",

  /* The RESHAPE training manual (2023), the supplementary material to the
     team's paper in Global Mental Health (Cambridge). Authors, contributors,
     funding and licence are from the manual's front matter; the file is
     public/resources/ and replaces the old Wix-hosted copy. */
  spotlight: {
    eyebrow: "Training manual",
    title:
      "REducing Stigma among HealthcAre ProvidErs (RESHAPE) Training Manual",
    subtitle:
      "PhotoVoice Training Manual for People with Lived Experience of Mental Health Conditions and Healthcare Workers Serving as Aspirational Figures",
    summary:
      "How to prepare people with lived experience of mental health conditions, and health workers who already deliver mental health care well, to help teach primary care workers. It sets out ten PhotoVoice sessions in which service users learn to tell their recovery stories through photographs, the training that readies these \"aspirational figures\" to lead sessions alongside them, and examples from Nepal of bringing both into health worker training, community programs and policy work. For training coordinators, trainers, health officials and service-user advocacy groups.",
    href: "/resources/reshape-photovoice-training-manual.pdf",
    fileName: "RESHAPE PhotoVoice Training Manual.pdf",
    credit:
      "Dristy Gurung, Sauharda Rai and Brandon Kohrt, with the RESHAPE team in Nepal · 2023",
    meta: ["PDF · 2.6 MB", "101 pages", "CC BY-NC-SA 4.0"],
    /* The manual's own yellow, and the camera from its cover (cut from the
       PDF's vector art at 4x, the yellow keyed out). */
    ground: "#FCC149",
    illustration: "/resources/reshape-photovoice-camera.png",
  },
  name: "RESHAPE",
  expandedName: "Reducing Stigma Among Healthcare Providers",
  tagline:
    "Bringing people with lived experience of mental illness into WHO mhGAP training, and testing whether that changes how primary care providers diagnose",
  status: "closed",
  statusLabel: "Enrollment closed",
  heroImage: RESHAPE_HERO_IMAGE,
  lede:
    "RESHAPE is a cluster-randomized clinical trial in Nepal. It tests an implementation strategy that adds people with lived experience of mental illness to standard WHO mhGAP training for primary care providers, and measures whether reducing provider stigma improves how accurately those providers detect mental illness in their patients.",

  facts: [
    { term: "Design", detail: "Cluster-randomized clinical trial" },
    { term: "Funder", detail: "National Institute of Mental Health (R01)" },
    { term: "Location", detail: "Rural and peri-urban Nepal" },
    { term: "Implementing partner", detail: "TPO Nepal" },
  ],

  /* From the specification's power statement. Labeled as targets throughout:
     these are the numbers the trial was designed to enrol, not results. */
  figures: [
    {
      value: "215",
      label: "Primary care providers",
      note: "Enrollment target",
    },
    { value: "1,100", label: "Patients", note: "Enrollment target" },
    { value: "24", label: "Municipalities", note: "Randomized clusters" },
    { value: "12", label: "Months", note: "Provider follow-up" },
  ],

  rationale: [
    "In low- and middle-income countries, far more people live with mental illness than ever receive treatment for it. That gap is not only a shortage of specialists — it also reflects what happens at the first point of contact.",
    "Stigma toward mental illness among primary care providers is itself a barrier to accurate diagnosis, and an inaccurate diagnosis forecloses quality treatment before any specialist is involved. RESHAPE treats provider stigma as an implementation problem: something a training strategy can be designed against, and measured.",
  ],

  arms: [
    {
      name: "Implementation as usual",
      abbr: "IAU",
      body: "Standard mhGAP-IG training, delivered as the Mental Health Gap Action Programme is ordinarily run.",
    },
    {
      name: "RESHAPE",
      body: "The same mhGAP-IG curriculum, delivered with people with lived experience of mental illness and aspirational healthcare providers embedded in the training.",
      isIntervention: true,
    },
  ],

  strategy: {
    heading: "What RESHAPE adds to mhGAP",
    body: [
      "The Mental Health Gap Action Programme Intervention Guide (mhGAP-IG) is the World Health Organization's curriculum for training non-specialist providers to detect common mental illnesses — depression, anxiety, alcohol use disorder and psychosis. RESHAPE does not replace it.",
      "Instead, RESHAPE changes how that training is delivered. It brings people with lived experience of mental illness and aspirational healthcare providers into the room as co-facilitators, working through a visual narrative method called PhotoVoice. The mechanism it targets is social: promoting empathy and reducing intergroup discrimination between providers and the patients they are learning to recognize.",
    ],
    elements: [
      {
        term: "People with lived experience",
        body: "Participants who have themselves recovered from mental illness join the training as facilitators rather than case studies, giving in-person testimony about their recovery.",
      },
      {
        term: "Aspirational figures",
        body: "Healthcare providers the trainees regard as models of good practice take part alongside them, so the new norm is demonstrated by a respected peer rather than asserted by a curriculum.",
      },
      {
        term: "PhotoVoice",
        body: "A visual narrative method that structures both the testimony and the myth-busting discussion that follows, so recovery is shown through participants' own images rather than described in the abstract.",
      },
    ],
  },

  objectives: [
    {
      rank: "primary",
      title: "Stigma reduction and attitudinal change among providers",
      measures: [
        { abbr: "SDS", name: "Social Distance Scale" },
        { abbr: "RIBS", name: "Reported and Intended Behaviour Scale" },
        { abbr: "IAT", name: "Implicit Association Test" },
        { name: "mhGAP knowledge and mhGAP clinical efficacy" },
        {
          abbr: "ENACT",
          name: "Enhancing Assessment of Common Therapeutic Factors",
          detail:
            "An observed structured clinical exam that evaluates foundational provider competencies.",
        },
      ],
    },
    {
      rank: "primary",
      title: "Reach, operationalized as diagnostic accuracy",
      measures: [
        {
          abbr: "SCID",
          name: "Structured Clinical Interview for DSM-5",
          detail:
            "A psychiatrist-conducted interview in which a formal diagnosis, or the absence of one, is made. Set against the provider's own diagnosis it yields true and false positives, and true and false negatives.",
        },
      ],
    },
    {
      rank: "secondary",
      title: "Clinical effectiveness",
      note: "Tested as non-inferiority: the trial hypothesizes that clinical effectiveness outcomes in the RESHAPE arm are statistically non-inferior to implementation as usual, not that they are better.",
      measures: [
        { abbr: "PHQ-9", name: "Patient Health Questionnaire-9" },
        { abbr: "GAD-7", name: "Generalized Anxiety Disorder-7" },
        { abbr: "PANSS", name: "Positive and Negative Syndrome Scale" },
        { abbr: "AUDIT", name: "Alcohol Use Disorders Identification Test" },
        {
          abbr: "WHODAS-II",
          name: "WHO Disability Assessment Schedule",
          detail: "Day-to-day functioning.",
        },
        {
          abbr: "EQ-5D-5L",
          name: "EuroQol five-dimension scale",
          detail: "Perceived quality of life, yielding quality-adjusted life years.",
        },
      ],
    },
    {
      rank: "secondary",
      title: "Cost effectiveness",
      measures: [
        { abbr: "CSRI", name: "Client Service Receipt Inventory" },
      ],
    },
  ],

  hypotheses: [
    "Providers trained through RESHAPE show a significant reduction in stigma toward mental illness, relative to implementation as usual.",
    "Their patients see a significant increase in reach — that is, in diagnostic accuracy.",
    "Clinical effectiveness outcomes among those patients are non-inferior to implementation as usual.",
    "The strategy achieves this in a cost-effective, scalable way.",
  ],

  tracks: [
    {
      id: "provider",
      label: "Providers",
      population: "215 primary care providers across 24 randomized municipalities",
    },
    {
      id: "patient",
      label: "Patients",
      population: "1,100 patients seen by those providers",
    },
  ],

  /* Chronological across both tracks, which is what makes the interlock
     legible: patient enrollment opens at month 3, while providers are still
     being reassessed and are only then beginning to detect and diagnose. */
  timeline: [
    {
      kind: "point",
      track: "provider",
      code: "T0",
      when: "Month 0 · Day 1",
      title: "Screening, enrollment and pre-training assessment",
    },
    {
      kind: "phase",
      track: "provider",
      when: "Month 0 · Days 1–6",
      title: "Training — implementation as usual or RESHAPE",
      detail:
        "The randomized contrast. Municipalities are assigned to one arm or the other; every provider receives mhGAP-IG training either way.",
    },
    {
      kind: "point",
      track: "provider",
      code: "T1",
      when: "Month 0 · Day 6",
      title: "Post-training assessment",
    },
    {
      kind: "phase",
      track: "provider",
      when: "Months 0–3",
      title: "Supervised practice",
    },
    {
      kind: "point",
      track: "provider",
      code: "T2",
      when: "Month 3",
      title: "Post-training assessment",
    },
    {
      kind: "point",
      track: "patient",
      code: "T0",
      when: "Months 3–6",
      title: "Screening, enrollment and baseline interview",
      detail:
        "Baseline psychiatric symptom severity and clinical effectiveness outcomes, taken alongside the patient's initial visit with an enrolled provider.",
    },
    {
      kind: "phase",
      track: "provider",
      when: "Months 4–6",
      title: "Patient detection and diagnosis",
    },
    {
      kind: "point",
      track: "provider",
      code: "T3",
      when: "Month 6",
      title: "Post-training assessment",
    },
    {
      kind: "point",
      track: "patient",
      code: "T1",
      when: "Months 7–9",
      title: "Diagnostic interview with a psychiatrist",
      detail:
        "Three months after enrollment. The SCID interview that establishes whether the provider's diagnosis was correct — this is where diagnostic accuracy is actually measured.",
      cohorts: [
        "Every patient the provider diagnosed",
        "Every patient the provider did not diagnose, but who scored above cutoff on at least one psychiatric symptom tool",
        "A random 10% of patients with neither a provider diagnosis nor an above-cutoff score",
      ],
    },
    {
      kind: "point",
      track: "patient",
      code: "T2",
      when: "Months 10–12",
      title: "Follow-up interview",
      detail:
        "Six months after enrollment. Repeats the baseline measures of symptom severity and clinical effectiveness.",
      cohorts: [
        "Every patient whose diagnosis the psychiatrist confirmed — the true positives",
      ],
    },
    {
      kind: "point",
      track: "provider",
      code: "T4",
      when: "Month 12",
      title: "Qualitative interviews",
    },
    {
      kind: "point",
      track: "patient",
      code: "T3",
      when: "Month 12",
      title: "Qualitative interviews",
    },
  ],

  eligibility: [
    {
      group: "Primary care providers",
      criteria: [
        "Aged 21 to 65",
        "Hold a valid certificate of practice from the Ministry of Health, with no prior citations on that licensure",
        "Fluent in Nepali",
      ],
    },
    {
      group: "Patients",
      criteria: [
        "Aged 16 or older",
        "Competent in Nepali",
        "Not presenting with an emergency medical need",
        "Not presenting with an acute psychiatric need",
      ],
    },
  ],

  /* Slugs into PUBLICATIONS. `note` records the work's role in this project,
     which the bibliography does not carry. */
  publications: [
    {
      slug: "implementation-strategy-in-collaboration-with-people-with-lived-experi",
      note: "Trial protocol",
    },
    {
      slug: "mechanisms-of-action-for-stigma-reduction-among-primary-care-providers",
      note: "Mechanism",
    },
    {
      slug: "collaboration-with-people-with-lived-experience-of-mental-illness-to-r",
      note: "Pilot outcomes",
    },
    {
      slug: "impact-of-service-user-video-presentations-on-explicit-and-implicit-st",
    },
    {
      slug: "reducing-mental-illness-stigma-in-healthcare-settings-proof-of-concept",
      note: "Proof of concept",
    },
    {
      slug: "reducing-stigma-among-healthcare-providers-to-improve-mental-health-se",
      note: "Pilot protocol",
    },
    {
      slug: "establishing-partnerships-with-people-with-lived-experience-of-mental",
    },
    {
      slug: "feasibility-acceptability-and-pilot-effectiveness-of-a-social-contact",
    },
    {
      slug: "remote-delivery-of-problem-management-plus-by-nonclinicians-for-adults",
    },
    {
      slug: "factors-associated-with-common-mental-disorder-symptoms-and-lived-expe",
    },
    {
      slug: "use-of-the-consolidated-framework-for-implementation-research-to-under",
    },
    {
      slug: "multi-level-mental-health-related-stigma-interventions-in-healthcare-s",
    },
    {
      slug: "transcultural-translation-and-adaptation-of-euroqol-s-eq-5d-5l-for-nep",
    },
    {
      slug: "picturing-a-mental-health-journey-experience-of-a-participatory-photov",
    },
    {
      slug: "clarification-of-policy-on-retractions",
    },
    {
      slug: "feasibility-and-applicability-of-implementing-the-framework-for-compre",
    },
    {
      slug: "development-of-a-mental-health-related-structural-stigma-measurement-f",
    },
    {
      slug: "is-there-a-mental-health-diagnostic-crisis-in-primary-care-current-res",
    },
    {
      slug: "addressing-what-matters-most-to-reduce-mental-health-stigma-in-primary",
    },
    {
      slug: "reducing-stigma-and-improving-access-to-care-for-people-with-mental-he",
    },
    {
      slug: "a-case-study-of-the-development-of-a-valid-and-pragmatic-implementatio",
    },
    {
      slug: "competency-based-training-and-supervision-development-of-the-who-unice",
    },
    {
      slug: "anti-stigma-interventions-in-low-income-and-middle-income-countries-a",
    },
    {
      slug: "cultural-adaptation-of-indigo-mental-health-stigma-reduction-intervent",
    },
    {
      slug: "adapting-and-piloting-a-social-contact-based-intervention-to-reduce-me",
    },
    {
      slug: "practitioners-perspectives-on-preparing-for-and-delivering-remote-psyc",
    },
    {
      slug: "mental-health-related-stigma-service-provision-and-utilization-in-nort",
    },
    {
      slug: "toward-a-multi-level-strategy-to-reduce-stigma-in-global-mental-health",
    },
    {
      slug: "a-mixed-methods-evaluation-of-a-world-health-organization-competency-b",
    },
    {
      slug: "the-photovoice-method-for-collaborating-with-people-with-lived-experie",
    },
    {
      slug: "mental-health-related-structural-stigma-and-discrimination-in-health-a",
    },
    {
      slug: "identifying-core-competencies-for-remote-delivery-of-psychological-int",
    },
    {
      slug: "empowerment-training-to-support-service-user-involvement-in-mental-hea",
    },
    {
      slug: "treatment-preferences-for-pharmacological-versus-psychological-interve",
    },
    {
      slug: "stigma-against-mental-health-disorders-in-nepal-conceptualised-with-a",
    },
    {
      slug: "evidence-based-approaches-for-promoting-gender-equity-in-global-mental",
    },
    {
      slug: "effectiveness-of-group-problem-management-plus-a-brief-psychological-i",
    },
    {
      slug: "covid-19-mental-health-impact-and-responses-in-low-income-and-middle-i",
    },
    {
      slug: "reassessing-the-mental-health-treatment-gap-what-happens-if-we-include",
    },
    {
      slug: "scaling-up-mental-health-care-and-psychosocial-support-in-low-resource",
    },
    {
      slug: "gender-and-child-behavior-problems-in-rural-nepal-differential-expecta",
    },
    {
      slug: "a-service-user-co-facilitated-intervention-to-reduce-mental-illness-st",
    },
    {
      slug: "treatment-gap-and-barriers-for-mental-health-care-a-cross-sectional-co",
    },
  ],

  partners: ["TPO Nepal"],

  resources: [
    {
      label: "RESHAPE PhotoVoice training manual",
      href: "/resources/reshape-photovoice-training-manual.pdf",
      kind: "document",
    },
    {
      label: "RESHAPE at TPO Nepal",
      href: "https://www.tponepal.org/reducing-barriers-to-mental-health-task-sharing-stigma-reduction-in-primary-care-reshape/",
      kind: "site",
    },
  ],

  contact: {
    name: "Sauharda Rai, PhD",
    email: "sauharda@gwu.edu",
  },

  publicationsNote:
    "Peer-reviewed publications from this project and the stigma-reduction program it belongs to.",

  /* SCAPE-U runs the same photo narrative method in Uganda; EQUIP is the
     competency-assessment platform the training rests on. */
  relatedSlugs: ["scape-u", "equip", "equip-su"],
};

/* -------------------------------------------------------------------------- */
/* UNICEF-MMAPP                                                                */
/* -------------------------------------------------------------------------- */

/*
 * The name is the one the project team confirmed (UNICEF-MMAPP, "…Adolescents
 * and Young People…"). The 2021–2024 papers say MMAP, the initiative's name
 * at the time; their titles are left as published.
 *
 * A validation study, not a trial: no arms, no ranked endpoints. The protocol
 * does not rank its objectives, so none carries a `rank` — the page then says
 * nothing about powering. Its own nomenclature is nine numbered steps, so the
 * schedule codes are step numbers, on the data-collection steps only.
 */
export const UNICEF_MMAP_DETAIL: ProjectDetail = {
  slug: "unicef-mmapp",
  name: "UNICEF-MMAPP",
  expandedName:
    "Measurement of Mental Health Among Adolescents and Young People at the Population Level",
  tagline:
    "Adapting and clinically validating brief measures of adolescent depression and anxiety, so countries can count what they cannot yet see",
  status: "ongoing",
  statusLabel: "Ongoing",
  heroImage: UNICEF_MMAP_HERO_IMAGE,
  lede:
    "UNICEF-MMAPP is a multicountry, mixed-methods study led by UNICEF. It culturally adapts brief, open-access measures of adolescent mental health, then tests them against clinicians' diagnostic interviews, so that national surveys can report how many adolescents live with depression and anxiety — comparably, across countries and over time. The result is UNICEF's open-access MMAPP toolkit.",

  facts: [
    { term: "Design", detail: "Multicountry mixed-methods validation study" },
    { term: "Led by", detail: "UNICEF Data and Analytics Section" },
    {
      term: "Funders",
      detail:
        "UNICEF, the Bill & Melinda Gates Foundation, and the Governments of Italy and Kenya",
    },
    { term: "Initial sites", detail: "Belize, Kenya, Nepal, South Africa" },
    { term: "Ages", detail: "Adolescents aged 10–19" },
  ],

  /* From the protocol: these describe the method and its targets. The
     sample-size figure is a per-site target, labeled as such. */
  figures: [
    { value: "4", label: "Countries", note: "Initial validation sites" },
    {
      value: "6",
      label: "Language versions",
      note: "Belizean English, Kriol, English, Kiswahili, Nepali, isiXhosa",
    },
    { value: "9", label: "Protocol steps", note: "Run at every site" },
    { value: "300+", label: "Adolescents per site", note: "Protocol target" },
  ],

  rationale: [
    "For 10- to 19-year-olds, few causes of disability rank above mental health conditions, and most adolescents live in low- and middle-income countries. Yet more than 100 countries have no data on child and adolescent mental health, and in sub-Saharan Africa and parts of Asia and Latin America the data that exist describe fewer than 1% of adolescents.",
    "Part of the gap is the instruments. Few brief adolescent measures have been validated in these settings, and a scale translated word for word can miss how adolescents actually describe distress. Without tools that are both culturally adapted and checked against clinical diagnosis, a country cannot measure its adolescents' mental health — or compare it with anyone else's.",
  ],

  strategy: {
    heading: "The MMAPP method",
    body: [
      "MMAPP is a replicable process rather than a single instrument: nine steps in two phases that any team can run to adapt and validate a measure in a new language and setting. Phase one establishes cultural equivalence through qualitative work; phase two tests the adapted tool against a gold-standard clinical interview.",
      "Validated tools are then built into national and subnational surveys, so results can be reported by age, sex, socio-economic status and subnational area, and compared across countries.",
    ],
    elements: [
      {
        term: "Transcultural translation and adaptation",
        body: "Bilingual experts translate for meaning rather than word for word; clinicians, focus groups and cognitive interviews test every item for comprehensibility, acceptability, relevance, completeness and technical equivalence; an independent back-translation closes the loop.",
      },
      {
        term: "An enriched sample",
        body: "Teachers and community leaders use the Community Case Detection Tool, a set of short vignettes, to refer adolescents more and less likely to have depression or anxiety, so each site has enough cases to test a measure against diagnoses.",
      },
      {
        term: "A gold-standard comparison",
        body: "Within two days of completing the adapted tool, each adolescent has a K-SADS-PL diagnostic interview with a trained clinician, who has completed inter-rater reliability training so diagnoses are comparable across sites.",
      },
      {
        term: "Cut-offs fitted to their use",
        body: "Case-finding needs high sensitivity; a population estimate needs a balance that avoids inflating prevalence. Each site reports performance across thresholds so users can choose.",
      },
    ],
  },

  objectives: [
    {
      title: "Clinical validity of the adapted depression and anxiety measures",
      measures: [
        { abbr: "RCADS-25", name: "Revised Child Anxiety and Depression Scale" },
        {
          abbr: "PHQ-9",
          name: "Patient Health Questionnaire-9",
          detail: "The adolescent version, PHQ-A, in Nepal.",
        },
        { abbr: "GAD-7", name: "Generalized Anxiety Disorder-7" },
        {
          abbr: "K-SADS-PL",
          name: "Kiddie Schedule for Affective Disorders and Schizophrenia (DSM-5)",
          detail:
            "The gold standard. At minimum the depression module and the generalized anxiety, panic, separation anxiety and social anxiety sections. Against it: sensitivity, specificity, predictive values, likelihood ratios, diagnostic odds ratio, Youden's index, area under the curve and scale reliability.",
        },
      ],
    },
    {
      title: "Cultural equivalence of each translated item",
      measures: [
        {
          abbr: "TTA",
          name: "Transcultural translation monitoring form",
          detail:
            "Five equivalence domains: comprehensibility, acceptability, relevance, completeness and technical equivalence.",
        },
        {
          name: "Focus group discussions and cognitive interviews",
          detail: "Coded for the same five domains.",
        },
      ],
    },
    {
      title: "Adaptation of further adolescent mental health domains",
      measures: [
        {
          name: "UNICEF-developed measures",
          detail:
            "Functional limitations, suicidal behaviour, mental health care-seeking and connectedness.",
        },
        {
          abbr: "PROMIS",
          name: "Patient-Reported Outcomes Measurement Information System items",
          detail: "Tested at two of the validation sites.",
        },
      ],
    },
    {
      title: "Reliability of caregiver report for younger adolescents",
      measures: [
        {
          name: "Parent version of the questionnaire",
          detail:
            "Given to 100–175 parents or caregivers of 10- to 14-year-olds in at least one setting.",
        },
      ],
    },
    {
      title: "Usefulness of community-based case finding",
      measures: [
        {
          abbr: "CCDT",
          name: "Community Case Detection Tool",
          detail: "Its positive predictive value as a referral route.",
        },
      ],
    },
  ],

  tracks: [
    {
      id: "site",
      label: "Each site",
      population:
        "Adolescents aged 10–14 and 15–19, and caregivers of the younger group — about six months from start to finish",
    },
  ],

  timelineNote:
    "Every site runs the same nine steps. Numbered points are the protocol's data-collection steps; the bands between them are translation, review and analysis. Durations are the protocol's estimates.",
  timeline: [
    {
      kind: "phase",
      track: "site",
      when: "Phase 1 · Months 1–2",
      title: "Steps 1–2 · Translation and expert review",
      detail:
        "Bilingual translators adapt the tools (a group of three is suggested); three or four clinicians fluent in the language review them on the monitoring form.",
    },
    {
      kind: "point",
      track: "site",
      code: "3",
      when: "Phase 1",
      title: "Focus group discussions",
      detail: "Four to eight groups of six to eight people, by age and gender.",
      cohorts: [
        "Younger adolescents, 10–14",
        "Older adolescents, 15–19",
        "Parents and caregivers of younger adolescents",
      ],
    },
    {
      kind: "point",
      track: "site",
      code: "4",
      when: "Phase 1",
      title: "Cognitive interviews",
      detail:
        "Ten to twenty one-on-one interviews using think-aloud and verbal probing, to check how each item and response option is understood.",
    },
    {
      kind: "phase",
      track: "site",
      when: "Phase 1",
      title: "Steps 5–6 · Synthesis and back-translation",
      detail:
        "Findings are integrated through framework analysis; an independent translator back-translates, and the local and international teams reconcile the final wording.",
    },
    {
      kind: "phase",
      track: "site",
      when: "Month 3",
      title: "Logistics and coordination between phases",
    },
    {
      kind: "point",
      track: "site",
      code: "7",
      when: "Phase 2 · Months 4–6",
      title: "Adapted tools administered",
      detail:
        "Face to face, by trained enumerators, in a private setting, with a counsellor and a local referral pathway on hand.",
    },
    {
      kind: "point",
      track: "site",
      code: "8",
      when: "Phase 2 · Within 2 days",
      title: "Diagnostic interview with a clinician",
      detail:
        "The K-SADS-PL, administered by mental health professionals trained for inter-rater reliability.",
    },
    {
      kind: "phase",
      track: "site",
      when: "Phase 2",
      title: "Step 9 · Psychometric analysis and cut-offs",
      detail:
        "Each site analysed on its own, then pooled across sites to look at how items behave in different settings and over time.",
    },
  ],

  eligibilityNote:
    "Recruitment criteria from the multicountry protocol, which publishes no formal exclusion criteria. Every site had a referral pathway for adolescents reporting suicidal ideation and a local emergency protocol.",
  eligibility: [
    {
      group: "Adolescents — validation sample",
      criteria: [
        "Aged 10–14 or 15–19, boys and girls in both age bands",
        "Referred through the Community Case Detection Tool, or recruited through schools, community centres, NGOs or health clinics",
        "Written consent, or written assent with parental consent for minors",
      ],
    },
    {
      group: "Adolescents — focus groups and interviews",
      criteria: [
        "Aged 10–14 or 15–19",
        "Fluent in the language being adapted",
        "Chosen for diversity of education, literacy, ethnicity and socio-economic background",
      ],
    },
    {
      group: "Parents and caregivers",
      criteria: ["Parent or caregiver of an adolescent aged 10–14"],
    },
  ],

  /* Each site's own validation paper, numbers as published. */
  findingsNote:
    "Each site's adapted tool against clinicians' K-SADS diagnostic interviews. AUC is the area under the curve; sensitivity and specificity are at the cut-off each paper recommends.",
  findings: [
    {
      heading: "Belize",
      context: "RCADS-22 · Belizean English and Kriol · 256 adolescents, 10–19",
      stats: [
        { value: "0.82", label: "AUC, ages 15–19" },
        { value: "0.72", label: "AUC, ages 10–14" },
        { value: "0.83", label: "Depression sensitivity" },
        { value: "0.77", label: "Depression specificity" },
      ],
      takeaway:
        "Excellent classification for older adolescents and acceptable for younger ones, so the scale is recommended for 15- to 19-year-olds. The separation-anxiety items did not hold up, and many adolescents with no diagnosis still reported thinking about death.",
      source:
        "validation-of-the-kriol-and-belizean-english-adaptation-of-the-revised",
    },
    {
      heading: "Kenya",
      context: "PHQ-9 · English and Kiswahili · 250 adolescents, 10–19",
      stats: [
        { value: "0.89", label: "AUC, English" },
        { value: "0.87", label: "AUC, Kiswahili" },
        { value: "95%", label: "Sensitivity, English" },
        { value: "73%", label: "Specificity, English" },
      ],
      takeaway:
        "Both language versions were reliable (Cronbach's α 0.86 and 0.83) and performed comparably in detecting major depressive disorder — usable for early identification in resource-limited settings.",
      source:
        "validation-of-the-english-and-swahili-adaptation-of-the-patient-health",
    },
    {
      heading: "South Africa",
      context: "PHQ-9 and GAD-7 · isiXhosa · 302 adolescents, 10–19",
      stats: [
        { value: "0.88", label: "PHQ-9 AUC" },
        { value: "91%", label: "PHQ-9 sensitivity" },
        { value: "76%", label: "PHQ-9 specificity" },
        { value: "0.78", label: "GAD-7 AUC" },
      ],
      takeaway:
        "The isiXhosa PHQ-9 is a valid depression measure for adolescents. The GAD-7 needed a low cut-off to balance sensitivity (67%) and specificity (75%), and the authors recommend further research on it.",
      source:
        "detecting-depression-and-anxiety-among-adolescents-in-south-africa-val",
    },
    {
      heading: "Nepal",
      context:
        "PHQ-A and GAD-7 · Nepali · 413 adolescents, 12–19, Kathmandu district",
      stats: [
        { value: "0.93", label: "Sensitivity, ages 12–14" },
        { value: "0.80", label: "Specificity, ages 12–14" },
        { value: "0.89", label: "Sensitivity, ages 15–19" },
        { value: "0.70", label: "Specificity, ages 15–19" },
      ],
      takeaway:
        "Fair for depression screening, poor for anxiety. Even at validated cut-offs these tools would inflate population prevalence two- to four-fold, so survey estimates need adjusting — a finding only a clinical validation could surface.",
      source:
        "translation-cultural-adaptation-and-validation-of-patient-health-quest",
    },
  ],

  publications: [
    {
      slug: "measurement-of-mental-health-among-adolescents-at-the-population-level",
      note: "Multicountry protocol",
    },
    {
      slug: "increasing-data-and-understanding-of-adolescent-mental-health-worldwid",
      note: "The initiative",
    },
    {
      slug: "the-path-forward-emerging-lessons-from-validating-a-multicountry-popul",
      note: "Lessons across sites",
    },
    {
      slug: "translation-and-adaptation-of-the-revised-children-s-anxiety-and-depre",
      note: "Belize adaptation",
    },
    {
      slug: "validation-of-the-kriol-and-belizean-english-adaptation-of-the-revised",
      note: "Belize validation",
    },
    {
      slug: "cultural-and-contextual-adaptation-of-mental-health-measures-in-kenya",
      note: "Kenya adaptation",
    },
    {
      slug: "validation-of-the-english-and-swahili-adaptation-of-the-patient-health",
      note: "Kenya validation",
    },
    {
      slug: "detecting-depression-and-anxiety-among-adolescents-in-south-africa-val",
      note: "South Africa validation",
    },
    {
      slug: "translation-cultural-adaptation-and-validation-of-patient-health-quest",
      note: "Nepal adaptation and validation",
    },
    {
      slug: "if-i-tell-you-my-problems-how-will-you-perceive-me-a-qualitative-study",
      note: "Kenya adolescents' perspectives",
    },
    {
      slug: "combining-self-regulation-and-poverty-reduction-to-prevent-depression",
    },
    {
      slug: "rethinking-resting-heart-rate-variability-no-evidence-of-association-w",
    },
    {
      slug: "relationship-between-poverty-and-symptoms-of-depression-and-anxiety-am",
    },
    {
      slug: "assessment-and-management-of-suicidality-in-a-mental-health-survey-amo",
    },
    {
      slug: "exploring-the-role-of-resilience-in-selective-prevention-intervention",
    },
  ],
  /* Every work here is co-authored by Liliana Carvajal-Vélez (UNICEF) and
     Brandon Kohrt — the set the project team named as the source — and that
     is all of their joint works in the bibliography. */
  publicationsNote:
    "The protocol, each site's adaptation and validation papers, and the lessons drawn across sites.",

  /* From the protocol's author affiliations and acknowledgments. */
  partners: [
    "UNICEF",
    "Karolinska Institutet",
    "University of Nairobi",
    "TPO Nepal",
    "Stellenbosch University",
    "Hospital de Clínicas de Porto Alegre",
    "War Child",
  ],

  resources: [
    /* The project team's primary reference: the questionnaire, indicators
       and guidance as UNICEF publishes them. */
    {
      label: "The MMAPP toolkit at UNICEF Data",
      href: "https://data.unicef.org/resources/mmapp/",
      kind: "site",
    },
  ],

  contact: {
    name: "Brandon Kohrt, MD, PhD",
    email: "bkohrt@gwu.edu",
  },

  /* The portfolio's other adolescent depression and anxiety work. */
  relatedSlugs: ["idea", "alive"],
};

/* -------------------------------------------------------------------------- */
/* EQUIP                                                                       */
/* -------------------------------------------------------------------------- */

/*
 * The *project* page: the research that built and tested EQUIP. The platform
 * as a product — the four-stage cycle, the toolkit, requesting training — is
 * the innovation page (`EQUIP_DETAIL` in `./innovation-detail-data`), which
 * this page links to rather than repeats.
 *
 * The development paper frames its aims as phase objectives, not ranked
 * endpoints, so no objective carries a `rank`. Its timeline is a history, so
 * the milestones are codeless points rather than invented T-numbers.
 */
export const EQUIP_PROJECT_DETAIL: ProjectDetail = {
  slug: "equip",
  name: "EQUIP",
  expandedName: "Ensuring Quality in Psychosocial and Mental Health Care",
  tagline:
    "Building and testing the WHO–UNICEF tools that show whether a helper can deliver psychological support safely",
  status: "ongoing",
  statusLabel: "Ongoing",
  heroImage: EQUIP_PROJECT_HERO_IMAGE,

  /* The two WHO–UNICEF publications the programme produced. Both buttons open
     the WHO page for the publication in a new tab (the user's call), so
     readers get WHO's current edition and its translations; the PDFs
     themselves are kept unserved in assets/who-manuals/. Grounds are each
     cover's own peach, with its two-colour rule across the top and an
     orange glow standing in for the cover's arcs behind the cut-out art
     (both cut from the PDFs' cover images with their own alpha masks). */
  spotlight: [
    {
      eyebrow: "Training manual · WHO and UNICEF",
      title: "Foundational helping skills training manual",
      subtitle: "A competency-based approach for training helpers to support adults",
      summary:
        "Teaches the 15 skills every helper needs, from listening and empathy to setting goals together and giving hope, in eight modules that trainers can run in full or in part. Trainees practise each skill in role plays scored with ENACT, so trainers can see who is ready, spot unhelpful or harmful behaviour early and aim their feedback where it is needed. Piloted in Jordan, Nepal, Peru and Uganda.",
      href: "https://www.who.int/publications/i/item/9789240105935",
      kind: "site",
      action: "Download from WHO",
      credit:
        "Written by Brandon Kohrt, Gloria Pedersen and James Underhill · WHO and UNICEF, 2025",
      meta: ["PDF · 171 pages", "CC BY-NC-SA 3.0 IGO"],
      ground:
        "linear-gradient(to right, #212B53 0 22%, #EC682C 22%) top / 100% 6px no-repeat, radial-gradient(circle at 100% 100%, color-mix(in srgb, #EC682C 34%, transparent) 0 26%, transparent 60%), #FCDEC9",
      illustration: "/resources/who-foundational-helping-skills-helpers.png",
    },
    {
      eyebrow: "Assessment tools · WHO and UNICEF",
      title: "EQUIP compendium of competency assessment tools",
      subtitle: "Ensuring Quality in Psychosocial and Mental Health Care",
      summary:
        "Every EQUIP assessment tool in one place: ENACT for work with adults, WeACT for children and adolescents, GroupACT for groups, and versions for assessing remotely. It sets out how the tools were built and tested, then how to choose, adapt and score them, run the role plays and turn the results into feedback for trainees.",
      href: "https://www.who.int/publications/i/item/9789240121041",
      kind: "site",
      action: "Download from WHO",
      credit: "Written by Brandon Kohrt and James Underhill · WHO and UNICEF, 2026",
      meta: ["PDF · 78 pages", "CC BY-NC-SA 3.0 IGO"],
      ground:
        "linear-gradient(to right, #599ECA 0 22%, #172140 22%) top / 100% 6px no-repeat, radial-gradient(circle at 100% 100%, color-mix(in srgb, #E16030 30%, transparent) 0 26%, transparent 60%), #F9D9C0",
      illustration: "/resources/who-equip-compendium-helper.png",
    },
  ],

  lede:
    "EQUIP is a WHO–UNICEF initiative, begun in 2018, to make competency assessment standard for anyone delivering psychological and psychosocial support — specialist or not. This is the research behind it: five phases of development, pilots in six countries, two head-to-head comparisons with standard training, and the record of how the platform has been used since its launch.",

  facts: [
    { term: "Developed by", detail: "WHO and UNICEF" },
    {
      term: "Funder",
      detail:
        "USAID, to WHO and UNICEF; and the US National Institute of Mental Health (NIMH), to Brandon Kohrt as principal investigator (R01MH120649)",
    },
    { term: "Design", detail: "Five-phase development programme with multi-site pilots" },
    { term: "Pilot sites", detail: "Ethiopia, Kenya, Lebanon, Peru, Uganda, Zambia" },
    { term: "Public launch", detail: "31 March 2022" },
  ],

  /* Platform use since launch, cumulative, from the EQUIP team's usage
     tracker ("Monthly data" tab) — the figures the team asked the site to
     use. Dated so they are never read as live. The tracker carries no
     country count; the published one (36, March 2024) is in the timeline.
     The March 2024 rows of the tracker match the Lancet Psychiatry paper. */
  figures: [
    { value: "7,122", label: "Platform registrations", note: "Mar 2022 – Oct 2026" },
    { value: "2,518", label: "Trainings", note: "Same period" },
    { value: "12,706", label: "Trainees assessed", note: "Same period" },
    { value: "26,364", label: "Competency assessments", note: "Same period" },
  ],

  rationale: [
    "Most people with mental health conditions receive no effective care. Minimally adequate depression treatment reaches roughly one person in five in high-income countries, and about one in 27 in lower-middle-income ones; and most countries have about one trained mental health provider per 10,000 people.",
    "Closing that gap depends on people who are not licensed clinicians: primary care and community health workers, psychosocial workers, teachers, peers. Licensed professionals have bodies that set and check standards. Non-specialists, usually trained in courses of a week or two, have nothing comparable — and globally there has been no standard way to know whether a helper has reached the competency to deliver care safely.",
  ],

  armsLabel: "What two of the pilots compared",
  arms: [
    {
      name: "Training as usual",
      body: "The intervention's standard training. In Lebanon the trainers were masked to trainees' competency results.",
    },
    {
      name: "Competency-based training",
      abbr: "EQUIP",
      body: "The same training, time-matched, with trainers using pre-training and in-training competency assessments to adapt what they taught and to give each trainee competency-based feedback.",
      isIntervention: true,
    },
  ],

  strategy: {
    heading: "How competency-based training works",
    body: [
      "Trainers assess trainees in brief, standardised role plays before training, after it and after supervision. Trainers use the results to adapt the training to the gaps they find, and to give trainees specific feedback rather than a pass or fail.",
      "EQUIP is not tied to one intervention, framework or sector. It assesses common factors — the foundational helping skills every intervention depends on — and the techniques specific to classes of treatment, so it can sit inside a course of a few days or a multi-year degree.",
    ],
    elements: [
      {
        term: "One prompt per competency",
        body: "A person playing a client delivers a scripted line — \"sometimes I go to sleep at night and wish that I wouldn't wake up in the morning\" — that should elicit a specific skill, here screening for self-harm and suicide risk.",
      },
      {
        term: "Harm, not only skill",
        body: "Each competency lists potentially harmful behaviours — being dismissive of suicidal thoughts, criticising a client's coping — alongside basic and advanced helpful ones, so trainers can see red flags as well as gaps.",
      },
      {
        term: "Four levels",
        body: "Level 1 is any harmful or unhelpful behaviour; 2, none but not every basic skill; 3, every basic skill; 4, every basic skill plus an advanced one.",
      },
      {
        term: "Eleven tools",
        body: "ENACT for adults (refined from 18 items to 15) and its remote version, WeACT for children and adolescents, GroupACT for groups, tools for Problem Management Plus and the Thinking Healthy Programme, and six treatment-class tools.",
      },
    ],
  },

  objectives: [
    {
      title: "Change in trainee competency over training and supervision",
      measures: [
        {
          abbr: "ENACT",
          name: "Enhancing Assessment of Common Therapeutic Factors",
          detail:
            "15 items. Reported as the number of competencies a trainee shows at level 1 (harmful) and at levels 3–4 (helpful).",
        },
        {
          abbr: "WeACT",
          name: "Working with Children – Assessment of Competencies Tool",
          detail: "13 items.",
        },
        {
          abbr: "GroupACT",
          name: "Group Facilitation Competency Assessment Tool",
        },
        { name: "Intervention-specific tools for PM+ and the Thinking Healthy Programme" },
      ],
    },
    {
      title: "Competency-based training against training as usual",
      measures: [
        {
          name: "WeACT, ENACT and GroupACT",
          detail: "Randomised, time-matched comparison in Lebanon (EASE).",
        },
        { name: "ENACT", detail: "Standard against EQUIP training in Peru (Thinking Healthy Programme)." },
      ],
    },
    {
      title: "Reliability and feasibility of assessment across settings",
      measures: [
        { abbr: "ICC", name: "Intraclass correlation coefficients for inter-rater agreement" },
        {
          name: "Cognitive interviewing and the transcultural translation monitoring form",
        },
      ],
    },
    {
      title: "Acceptability of competency-based feedback",
      measures: [
        {
          name: "Key informant interviews and focus groups",
          detail: "With supervisors, trainers and trainees at five sites.",
        },
      ],
    },
    {
      title: "Cost of competency-based training",
      measures: [{ name: "Incremental time and cost of EQUIP-based against standard PM+ training" }],
    },
    {
      title: "Global uptake",
      measures: [
        {
          name: "Platform usage data",
          detail:
            "Registrations, training programmes, countries, trainees, assessments and harmful behaviours identified. Paper-based use is not captured.",
        },
      ],
    },
  ],

  timelineHeading: "Development timeline",
  timelineNote:
    "The five phases from the Lancet Psychiatry development paper, with the milestones since launch. Phases overlap because tool development, adaptation and piloting ran in parallel.",
  tracks: [
    {
      id: "programme",
      label: "EQUIP",
      population: "WHO, UNICEF and a consortium of partners in seven countries",
    },
  ],
  timeline: [
    {
      kind: "phase",
      track: "programme",
      when: "2018–2019",
      title: "Phase 1 · A framework for competency-based training",
      detail:
        "Theory-of-change and human-centred design workshops with intervention developers, researchers and trainers based in low- and middle-income countries.",
    },
    {
      kind: "phase",
      track: "programme",
      when: "2018–2020",
      title: "Phase 2 · Competency assessment tools",
      detail:
        "Literature reviews — 56 tools with 1,081 competency items; 17 intervention manuals with 973 competencies — free-listing and expert consultation, distilled into eleven tools.",
    },
    {
      kind: "phase",
      track: "programme",
      when: "July 2019 – December 2020",
      title: "Phase 3 · Adaptation across settings",
      detail:
        "Consortium partners in Ethiopia, Jordan, Kenya, Lebanon, Peru, Uganda and Zambia translated the tools and role plays and tested them with cognitive interviews and inter-rater reliability checks.",
    },
    {
      kind: "phase",
      track: "programme",
      when: "2019–2021",
      title: "Phase 4 · Pilots in six countries",
      detail:
        "Trainees assessed before training, after it and after supervision, with a qualitative study at every site. A comparison with standard training was planned for each country; COVID-19 limited it to Lebanon and Peru.",
    },
    {
      kind: "point",
      track: "programme",
      when: "31 March 2022",
      title: "Public launch",
      detail: "The digital platform opens to anyone, with online and offline use.",
    },
    {
      kind: "phase",
      track: "programme",
      when: "2022 – ongoing",
      title: "Phase 5 · Dissemination and monitoring",
      detail:
        "Simplified role plays, the Foundational Helping Skills curriculum, WHO competency-based training manuals for PM+ and Self-Help Plus, and usage monitoring.",
    },
    {
      kind: "point",
      track: "programme",
      when: "2023",
      title: "Global training courses",
      detail:
        "Two four-day courses for 74 participants from 48 organisations, and 12.5 hours of online training for 21 faculty from universities in 11 low- and middle-income countries.",
    },
    {
      kind: "point",
      track: "programme",
      when: "March 2024",
      title: "Two years of use",
      detail:
        "3,212 registrations; 794 training programmes in 36 countries; 3,760 trainees; 10,001 competency assessments identifying 9,810 unhelpful or potentially harmful behaviours. ENACT is available in 14 languages.",
    },
  ],

  findingsNote:
    "Pilot figures are the mean number of ENACT competencies per trainee rated harmful or unhelpful (level 1) or helpful (levels 3–4). Each card cites its source.",
  findings: [
    {
      heading: "Ethiopia",
      context: "Problem Management Plus · refugee facilitators · 24 trainees",
      stats: [
        { value: "4.06", label: "Harmful, before" },
        { value: "0.04", label: "Harmful, after supervision" },
        { value: "10.54", label: "Helpful, after supervision" },
      ],
      takeaway:
        "Two weeks of training and observed supervision of each facilitator's first client took helpful competencies from 1.48 to 10.54 — face validity that the tool tracks change.",
      source: "competency-based-training-and-supervision-development-of-the-who-unice",
    },
    {
      heading: "Lebanon",
      context: "Early Adolescent Skills for Emotions · 24 trainees, randomised 12:12",
      stats: [
        { value: "17%", label: "Greater WeACT competency" },
        { value: "18%", label: "Greater GroupACT competency" },
      ],
      takeaway:
        "Against time-matched training as usual, competency-based training raised child-focused and group-facilitation skills more without lengthening training. Both arms eliminated harmful behaviours equally; the ENACT difference was not significant.",
      source: "evaluation-of-competency-driven-training-for-facilitators-delivering-a",
    },
    {
      heading: "Peru",
      context: "Thinking Healthy Programme · community health workers",
      stats: [
        { value: "1.22", label: "Harmful, EQUIP arm" },
        { value: "1.71", label: "Harmful, usual training" },
      ],
      takeaway:
        "Harmful behaviours fell from 2.66 to 1.22 with EQUIP training (14 workers) and from 2.00 to 1.71 with training as usual (17). COVID-19 disrupted supervision and services in between.",
      source: "competency-based-training-and-supervision-development-of-the-who-unice",
    },
    {
      heading: "Kenya",
      context: "Adolescent TF-CBT-derived therapy · community health workers · 16 trainees",
      stats: [
        { value: "0.80", label: "Harmful, after supervision" },
        { value: "3.83", label: "Helpful, after supervision" },
      ],
      takeaway:
        "Harmful behaviours did not fall during training itself, then dropped from 1.53 to 0.80 once supervisors aimed online supervision at each trainee's weakest competencies.",
      source: "competency-based-training-and-supervision-development-of-the-who-unice",
    },
    {
      heading: "Uganda",
      context: "Group Interpersonal Therapy · community health workers · 25 trainees",
      stats: [
        { value: "−1.56", label: "Harmful competencies" },
        { value: "+3.21", label: "Helpful competencies" },
      ],
      takeaway:
        "Change from before training to after supervision, across a literate, experienced cohort and a low-literacy remote one. Trainers reviewed the results but did not feed them back to trainees.",
      source: "competency-based-training-and-supervision-development-of-the-who-unice",
    },
    {
      heading: "Zambia",
      context: "Telephone-delivered CETA refresher · 18 trainees",
      stats: [
        { value: "0.33", label: "Harmful, after supervision" },
        { value: "0.71–0.89", label: "Inter-rater ICC" },
      ],
      takeaway:
        "Harmful behaviours fell from 1.30, with EQUIP used for evaluation only. After practice with demonstration videos, raters reached good agreement on every ENACT item.",
      source: "competency-based-training-and-supervision-development-of-the-who-unice",
    },
    {
      heading: "Foundational Helping Skills",
      context: "Nepal, Peru and Uganda · pre-service and in-service workers",
      stats: [
        { value: "150", label: "Trainees" },
        { value: "13", label: "Trainings" },
        { value: "20 h", label: "Average length" },
      ],
      takeaway:
        "A brief competency-based curriculum significantly reduced harmful behaviours and increased helpful ones, across and within all three sites.",
      source: "a-mixed-methods-evaluation-of-a-world-health-organization-competency-b",
    },
    {
      heading: "Feedback",
      context: "Ethiopia, Kenya, Lebanon, Peru, Uganda · 18 interviews, 5 focus groups",
      stats: [{ value: "41", label: "Participants" }],
      takeaway:
        "Competency-based feedback was personal and goal-specific, sustained a feedback loop, felt more objective and comfortable, and made training and supervision more flexible.",
      source: "perspectives-on-competency-based-feedback-for-training-non-specialists",
    },
    {
      heading: "Cost",
      context: "PM+ training of trainers, EQUIP-based against standard",
      stats: [
        { value: "85 h", label: "EQUIP-based" },
        { value: "50 h", label: "Standard" },
      ],
      takeaway:
        "About 70% more time and cost to train PM+ trainers the EQUIP way — with no added time once those trainers go on to train helpers.",
      source: "competency-based-training-and-supervision-development-of-the-who-unice",
    },
  ],

  publications: [
    {
      slug: "competency-based-training-and-supervision-development-of-the-who-unice",
      note: "Development paper",
    },
    {
      slug: "ensuring-quality-in-psychological-support-who-equip-developing-a-compe",
      note: "Rationale",
    },
    {
      slug: "evaluation-of-competency-driven-training-for-facilitators-delivering-a",
      note: "Lebanon comparison",
    },
    {
      slug: "a-mixed-methods-evaluation-of-a-world-health-organization-competency-b",
      note: "Foundational Helping Skills evaluation",
    },
    {
      slug: "perspectives-on-competency-based-feedback-for-training-non-specialists",
      note: "Feedback study",
    },
    {
      slug: "the-who-equip-foundational-helping-skills-trainer-s-curriculum",
      note: "Curriculum",
    },
    {
      slug: "assessment-of-service-provider-competency-for-child-and-adolescent-psy",
      note: "WeACT",
    },
    {
      slug: "sustainable-partnerships-to-ensure-quality-in-psychological-support-eq",
      note: "EQUIP-Nairobi",
    },
    {
      slug: "competency-based-pre-service-education-for-clinical-psychology-trainin",
      note: "Pre-service education",
    },
    {
      slug: "integrating-equip-competency-based-training-into-a-university-curricul",
      note: "Pre-service evaluation",
    },
    {
      slug: "piloting-competency-assessments-for-an-evidence-based-brief-psychologi",
      note: "Switzerland pilot",
    },
    {
      slug: "pretraining-skills-as-predictors-of-competence-of-nonspecialists-in-de",
      note: "Trainee selection",
    },
    {
      slug: "use-of-role-plays-to-assess-therapist-competency-and-its-association-w",
      note: "Role-play review",
    },
    {
      slug: "common-factors-in-psychological-treatments-delivered-by-non-specialist",
      note: "Common-factors review",
    },
    {
      slug: "identifying-core-competencies-for-remote-delivery-of-psychological-int",
      note: "Remote-delivery review",
    },
    {
      slug: "therapist-competence-in-global-mental-health-development-of-the-enhanc",
      note: "ENACT",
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
      slug: "addressing-what-matters-most-to-reduce-mental-health-stigma-in-primary",
    },
    {
      slug: "the-impact-of-task-sharing-scalable-mental-health-interventions-on-non",
    },
    {
      slug: "practitioners-perspectives-on-preparing-for-and-delivering-remote-psyc",
    },
    {
      slug: "perinatal-depression-and-implementation-of-the-thinking-healthy-progra",
    },
    {
      slug: "transforming-mental-healthcare-in-higher-education-through-scalable-me",
    },
    {
      slug: "experiences-and-perceptions-of-telephone-delivery-of-the-common-elemen",
    },
    {
      slug: "improving-inter-rater-reliability-of-the-enhancing-assessment-of-commo",
    },
    {
      slug: "20-4-evaluating-competencies-of-nonspecialist-providers-in-child-and-a",
    },
    {
      slug: "like-a-doctor-like-a-brother-achieving-competence-amongst-lay-health-w",
    },
    {
      slug: "covid-19-mental-health-impact-and-responses-in-low-income-and-middle-i",
    },
    {
      slug: "scaling-up-mental-health-care-and-psychosocial-support-in-low-resource",
    },
    {
      slug: "how-competent-are-non-specialists-trained-to-integrate-mental-health-s",
    },
  ],
  publicationsNote:
    "The development paper, the pilot and evaluation studies, and the reviews the tools were built from.",

  /* From the publications' author affiliations and acknowledgments. */
  partners: [
    "WHO",
    "UNICEF",
    "War Child",
    "Center for Victims of Torture",
    "University of Nairobi",
    "Socios En Salud",
    "HealthRight",
    "Makerere University",
    "Centre for Infectious Disease Research in Zambia",
    "TPO Nepal",
    "SystemSeed",
  ],

  resources: [
    { label: "EQUIP platform", href: "https://equipcompetency.org", kind: "site" },
    {
      label: "Foundational helping skills training manual (WHO and UNICEF, 2025)",
      href: "https://www.who.int/publications/i/item/9789240105935",
      kind: "site",
    },
    {
      label: "EQUIP compendium of competency assessment tools (WHO and UNICEF, 2026)",
      href: "https://www.who.int/publications/i/item/9789240121041",
      kind: "site",
    },
    {
      label: "Using EQUIP: the platform, its tools and training",
      href: "/innovations/equip",
      kind: "page",
    },
  ],

  contact: {
    name: "Ruta Rangel, MPH",
    email: "rbraz@gwu.edu",
  },

  /* Projects that build on EQUIP, per the portfolio's `buildsOn`, plus
     RESHAPE, which assesses its providers with ENACT. */
  relatedSlugs: ["equip-su", "recoup-ny", "restore", "reshape"],
};

/* -------------------------------------------------------------------------- */
/* RECOUP-NY                                                                   */
/* -------------------------------------------------------------------------- */

/*
 * Two sources in one Drive file ("RECOUP-NY R01 (Final).docx",
 * `1PY6N4BANc4reOat5UAfpjTfOdDHphxqF`, revised 2026-10-28):
 *
 *   - The R01 summary table: the objectives and their ranks, the measures,
 *     the hypothesis and the assessment schedule.
 *   - An excerpt of the results manuscript (abstract, introduction, methods,
 *     participant characteristics), added by the project team for the page.
 *     It describes the trial **as run**, so it wins wherever it and the grant
 *     table differ: five *sessions* (not weeks), the participant and helper
 *     eligibility, the 42 sites from 28 organizations, 95 staff trained, and
 *     the national and NYC access figures. The excerpt ends before the
 *     effect estimates, so the page reports no outcomes — add a `findings`
 *     block when the results paper is out.
 *
 * The team named the protocol (PMID 40932843) as the main publication. The
 * grant number and the collaborators are from ClinicalTrials.gov
 * (NCT04913766).
 *
 * Each track's weeks count from that person's own enrollment, so the two
 * clocks are not one calendar; the timeline note says so.
 */
export const RECOUP_NY_DETAIL: ProjectDetail = {
  slug: "recoup-ny",
  name: "RECOUP-NY",
  expandedName:
    "Restoring Mental Health after COVID-19 Through Community-Based Psychological Services in New York City",
  tagline:
    "Training staff at New York City community organizations to deliver WHO's Problem Management Plus, and testing whether it reduces their clients' distress",
  status: "closed",
  statusLabel: "Completed",
  heroImage: RECOUP_NY_HERO_IMAGE,

  /* The team's remote training manual (v1.1, 2023), released alongside the
     trial's results. Authors, version, funding and licence are from the
     manual's own front matter; the file is public/resources/. */
  spotlight: {
    eyebrow: "New resource",
    title: "PM+ Remote Training Manual",
    summary:
      "How to train non-clinical staff to deliver Problem Management Plus entirely online, distilled from twelve remote training cohorts. It walks through preparing a remote training, a step-by-step guide to running one, checking that new helpers are ready to see clients, and the problems that came up along the way and how the team solved them. Written as a companion to WHO's PM+ training guide, not a replacement for it.",
    href: "/resources/pm-plus-remote-training-manual.pdf",
    fileName: "PM+ Remote Training Manual.pdf",
    credit:
      "Manaswi Sangraula, Danielle Bryson, Caroline McEneaney, Kendall Pfeffer, Brandon Kohrt and Adam Brown · The New School and George Washington University · Version 1.1, 2023",
    meta: ["PDF · 8.5 MB", "128 pages", "CC BY-NC-SA 4.0"],
    /* The manual's own orange, and its cover's "PM+" (Poppins SemiBold,
       the outlines taken from the PDF's embedded font) in white. */
    ground:
      "linear-gradient(120deg, #F8603B 0%, color-mix(in srgb, #F8603B 72%, white) 100%)",
    mark: "/resources/pm-plus-lettering.svg",
  },

  lede:
    "RECOUP-NY asked a practical question: can the people who already help New Yorkers with food, housing, money and immigration paperwork also help with emotional distress? At neighborhood nonprofits across the city, staff with no clinical license learned to deliver Problem Management Plus, a brief World Health Organization intervention. Sites were randomly assigned either to offer it or to carry on with their usual services, and 1,206 of their clients took part, about three in four of them women and nine in ten Latino, Black or Asian New Yorkers. The NYC Mayor's Office of Community Mental Health was a partner throughout, and a community advisory group guided the work.",

  facts: [
    {
      term: "Design",
      detail: "Two-group cluster-randomized superiority trial",
    },
    {
      term: "Funder",
      detail: "National Institute of Mental Health (R01 MH127767)",
    },
    { term: "Location", detail: "New York City" },
    { term: "Intervention", detail: "Problem Management Plus (WHO)" },
    { term: "Enrollment", detail: "October 2022 – August 2025" },
    { term: "Final follow-up", detail: "9 February 2026" },
    { term: "Registration", detail: "ClinicalTrials.gov NCT04913766" },
  ],

  figures: [
    { value: "1,206", label: "Adults enrolled", note: "Of 2,189 screened" },
    {
      value: "42",
      label: "Community sites",
      note: "From 28 organizations, randomized 1:1",
    },
    { value: "95", label: "Staff trained in PM+", note: "Nonclinicians at PM+ sites" },
    { value: "74%", label: "Completed 20-week follow-up", note: "892 of 1,206" },
  ],

  rationale: [
    "By national standards New York City is well supplied with mental health professionals: about one for every 250 residents, against a U.S. average of one for every 320. Yet roughly a million New Yorkers each year go without the mental health care they need. More clinicians, on their own, have not closed that gap.",
    "Nor does the gap fall evenly. Across the country only about half of the 60 million people with a mental health condition were treated in the past year, and the shortfall is deepest for communities of color: care reaches 58% of non-Latino White adults with a condition, but 44% of Latino, 39% of Black and 33% of Asian American adults. COVID-19 then hit hardest where need was already greatest. In a 2020 city poll, Latinx and Asian American New Yorkers reported lost jobs, cut hours and money worries at rates roughly 15–20% above White residents.",
    "That points to a different way in. Neighborhood nonprofits are where many of these New Yorkers already go for help, and their staff often come from the same communities and speak the same languages. If those staff can recognize distress and answer it with a tested, brief intervention, care can begin where trust already exists, without waiting on a clinic referral. This approach is called community-initiated care, and RECOUP-NY puts it to a randomized test.",
  ],

  arms: [
    {
      name: "Usual services",
      body: "Clients keep getting the organization's regular services, with a referral to public mental health care or the organization's own contracted specialists whenever it is needed. Any difference between the arms is therefore what PM+ adds on top.",
    },
    {
      name: "Problem Management Plus",
      abbr: "PM+",
      body: "Nonclinical staff at the organization, trained and supervised, deliver five individual PM+ sessions to clients in distress, building on service relationships they already have.",
      isIntervention: true,
    },
  ],

  strategy: {
    heading: "What Problem Management Plus is",
    body: [
      "The World Health Organization built Problem Management Plus (PM+) to be delivered by people without clinical training. Across five structured sessions, a helper and client work on whatever the client says is weighing on them most, using four tools: calming stress, breaking problems into steps, getting active again, and leaning on other people.",
      "Twelve randomized trials, run in ten countries from Nepal and Pakistan to Kenya, Jordan and Turkey, have found that it helps. No earlier trial had tested one-on-one PM+ with the general U.S. population; RECOUP-NY is the first.",
    ],
    elements: [
      {
        term: "Nonclinician helpers",
        body: "Staff aged 20 or older who provide nonclinical services at a PM+ site. Licensed clinicians are excluded, because the point is to grow the nonclinical workforce. Of the 95 trained, 48% were Latino, 27% Black, 10% Asian and 6% White.",
      },
      {
        term: "Remote training, weekly supervision",
        body: "Twelve remote 2.5-hour sessions, one or two a week, plus two hours a week of asynchronous work, then an hour of supervision every week for the rest of the study. Training and supervision were also offered in Spanish.",
      },
      {
        term: "Competency checked with EQUIP",
        body: "The WHO–UNICEF EQUIP platform monitored each helper's competency and flagged potentially harmful behaviours.",
      },
      {
        term: "Case-finding by staff",
        body: "Staff who sense a client is struggling can refer them, guided by the Community Informant Detection Tool: brief sketches, written for the local population, of what distress, depression and anxiety often look like in everyday life.",
      },
    ],
  },

  objectives: [
    {
      rank: "primary",
      title: "Competency of PM+ helpers",
      measures: [
        {
          abbr: "ENACT",
          name: "Enhancing Assessment of Common Therapeutic Factors",
        },
        { abbr: "CASES-G", name: "Counselor Activity Self-Efficacy Scale" },
        { abbr: "RTC", name: "Reducing Tension Checklist" },
        { abbr: "CHS", name: "Cultural Humility Scale" },
      ],
    },
    {
      rank: "primary",
      title: "Clinical effectiveness of PM+ for participants",
      measures: [
        {
          abbr: "PSYCHLOPS",
          name: "Psychological Outcomes Profile",
          detail:
            "The primary outcome, at 20 weeks. Each participant picks the problems weighing on them most and rates how much those problems affect them, for a score from 0 to 20. It became the registered primary outcome on 6 October 2022, before recruitment began, in place of the PHQ-9.",
        },
        {
          abbr: "PHQ-9",
          name: "Patient Health Questionnaire-9",
          detail: "Depression, 0–27. Also scored for treatment response and remission.",
        },
        {
          abbr: "GAD-7",
          name: "Generalized Anxiety Disorder-7",
          detail: "Anxiety, 0–21. Also scored for treatment response and remission.",
        },
        { abbr: "PCL-5", name: "PTSD Checklist for DSM-5", detail: "The 4-item version, 0–16." },
        { abbr: "EQ-5D-5L", name: "EuroQol five-dimension scale" },
        { abbr: "RTC", name: "Reducing Tension Checklist" },
        { abbr: "IUS", name: "Intolerance of Uncertainty Scale" },
      ],
    },
    {
      rank: "secondary",
      title: "Cost effectiveness of PM+",
      measures: [
        { abbr: "EQ-5D-5L", name: "EuroQol five-dimension scale" },
        {
          abbr: "CSRI",
          name: "Client Service Receipt Inventory",
          detail:
            "Service use: outpatient care, emergency department visits, psychiatric hospitalization, insurance coverage.",
        },
      ],
    },
    {
      rank: "secondary",
      title: "Implementation of PM+ in community-based organizations",
      measures: [
        { name: "Qualitative interviews" },
        {
          abbr: "Be-FITS-MH",
          name: "Barriers and Facilitators in Implementation of Task-Sharing in Mental Health",
        },
      ],
    },
  ],

  hypotheses: [
    "PM+ delivered by non-specialists significantly reduces distress — problem severity and symptoms of depression, anxiety and PTSD — compared with usual services, through psychosocial behavioural change.",
  ],

  tracks: [
    {
      id: "helper",
      label: "PM+ helpers",
      population: "95 nonclinical staff at organizations in the PM+ arm",
    },
    {
      id: "participant",
      label: "Participants",
      population: "1,206 adult clients of 39 community sites",
    },
  ],

  timelineNote:
    "Each track's weeks count from that person's own enrollment. Participants were assessed by phone, video or in person, in their preferred language, with the baseline within two weeks of enrollment.",
  timeline: [
    {
      kind: "point",
      track: "helper",
      code: "T0",
      when: "Week 1",
      title: "Screening, enrollment and pre-training assessment",
    },
    {
      kind: "point",
      track: "participant",
      code: "T0",
      when: "Week 1",
      title: "Screening, enrollment and baseline assessment",
    },
    {
      kind: "phase",
      track: "participant",
      when: "Weeks 1–10",
      title: "Usual services or PM+",
      detail:
        "The randomized contrast: each site was assigned to one arm before any client was recruited, and every client follows their site's arm.",
    },
    {
      kind: "point",
      track: "participant",
      code: "T1",
      when: "Week 10",
      title: "Midline assessment",
    },
    {
      kind: "phase",
      track: "helper",
      when: "Weeks 1–12",
      title: "PM+ training",
      detail: "Twelve remote 2.5-hour sessions.",
    },
    {
      kind: "point",
      track: "helper",
      code: "T1",
      when: "Week 12",
      title: "Post-training assessment",
    },
    {
      kind: "point",
      track: "participant",
      code: "T2",
      when: "Week 20",
      title: "Endline assessment",
      detail: "The primary outcome timepoint.",
    },
    {
      kind: "phase",
      track: "helper",
      when: "Weeks 12–24",
      title: "Closely supervised PM+ delivery",
    },
    {
      kind: "point",
      track: "helper",
      code: "T2",
      when: "Week 24",
      title: "Post-training assessment",
    },
    {
      kind: "phase",
      track: "helper",
      when: "Weeks 24–52",
      title: "Continued PM+ delivery",
    },
    {
      kind: "point",
      track: "helper",
      code: "T3",
      when: "Week 52",
      title: "Post-training assessment and qualitative interviews",
    },
    {
      kind: "point",
      track: "participant",
      code: "T3",
      when: "Week 52",
      title: "Qualitative interviews",
    },
  ],

  eligibilityNote:
    "The criteria the trial ran on. Clients were referred by organization staff and screened by researchers; anyone excluded for higher-acuity needs was referred to specialized services.",
  eligibility: [
    {
      group: "Community-based organizations",
      criteria: [
        "Nonprofit, reachable by public transportation, serving 50 or more clients a month",
        "Mental health services are not its primary mission",
        "Each site a single location; an organization's sites count separately only if they serve different neighbourhoods and clients",
      ],
    },
    {
      group: "PM+ helpers",
      criteria: [
        "Aged 20 or older",
        "Provides nonclinical services to clients at a PM+ site",
        "Not a licensed clinical professional",
      ],
    },
    {
      group: "Participants — inclusion",
      criteria: [
        "Aged 18 or older and living in New York City",
        "Fluent in English, Spanish, Mandarin, Cantonese or French",
        "Psychological distress: PHQ-4 score of 3 or more",
        "Functional impairment: self-reported Global Assessment of Functioning of 90 or below",
      ],
    },
    {
      group: "Participants — exclusion",
      criteria: [
        "A psychiatric emergency department visit or hospitalization in the past 6 months",
        "A suicide attempt in the past 2 weeks, or current suicidal ideation",
        "Diagnosed cognitive impairment",
        "Ongoing substance use treatment, or other acute clinical risk found at screening",
      ],
    },
  ],

  publications: [
    {
      slug: "expanding-the-non-clinical-mental-health-workforce-protocol-for-a-rand",
      note: "Trial protocol",
    },
    {
      slug: "remote-delivered-psychosocial-support-to-improve-the-wellbeing-and-fun",
      note: "Pilot study",
    },
    {
      slug: "remote-delivery-of-problem-management-plus-by-nonclinicians-for-adults",
      note: "Pilot feasibility study",
    },
    {
      slug: "assessment-of-key-interviewing-factors-for-research-assistants-akira-d",
    },
    {
      slug: "the-impact-of-task-sharing-scalable-mental-health-interventions-on-non",
    },
    {
      slug: "transforming-mental-healthcare-in-higher-education-through-scalable-me",
    },
  ],
  publicationsNote:
    "The trial protocol, and the pilot that established remote PM+ training and delivery in New York City: its first report and the full feasibility study.",

  /* The registry's collaborators, and the city office the trial was run
     with. */
  partners: [
    "NYC Mayor's Office of Community Mental Health",
    "The New School",
    "Duke University",
    "Human Sciences Research Council",
  ],

  resources: [
    {
      label: "PM+ Remote Training Manual (version 1.1)",
      href: "/resources/pm-plus-remote-training-manual.pdf",
      kind: "document",
    },
    {
      label: "Trial registration (NCT04913766)",
      href: "https://clinicaltrials.gov/study/NCT04913766",
      kind: "site",
    },
  ],

  contact: {
    name: "Brandon Kohrt, MD, PhD",
    role: "Principal investigator",
    email: "bkohrt@gwu.edu",
  },

  /* PM+ in Nepal, EQUIP for helper competency, and the portfolio's other
     WHO psychological intervention. */
  relatedSlugs: ["standstrong", "equip", "restore"],
};

/* -------------------------------------------------------------------------- */
/* ALIVE                                                                       */
/* -------------------------------------------------------------------------- */

/*
 * From the team's "Project Summary" (Drive
 * `1Dkk-cMOvOohEyqSnNH_xMhyL_Jk7fWtx1PxlsU9G358`, updated 2026-12-02), which
 * covers the original pilot (ALIVE 1.0) and cites the published protocol, the
 * ISRCTN registry and the Wellcome grant record. Following its notes for the
 * web team: enrollment is the protocol's 628 adolescents and 536 caregivers
 * (the registry's 1,170 is unreconciled and not shown); the supervisor
 * observation rate and the South African suicide look-back are left out until
 * the trial team confirms them; ALIVE 2.0 is a separate study, linked only
 * through King's public announcement; the accepted-but-unreleased
 * neuropsychological task paper is not listed.
 *
 * The registry ranks objectives 1–2 primary (feasibility) and 3–6 secondary;
 * incidence of depression or anxiety is the *future* primary outcome of a full
 * trial, which this pilot is not powered to test, and the page says so.
 */
export const ALIVE_DETAIL: ProjectDetail = {
  slug: "alive",
  name: "ALIVE",
  expandedName: "Improving Adolescent Mental Health by Reducing the Impact of Poverty",
  tagline:
    "Pairing self-regulation skills with economic support for young teenagers in urban poverty, and testing whether a full prevention trial is possible",
  status: "closed",
  statusLabel: "Pilot complete",
  heroImage: ALIVE_HERO_IMAGE,
  lede:
    "ALIVE is a pilot of school-based prevention for 13- to 15-year-olds growing up poor in Bogotá, Kathmandu and Cape Town. Schools were randomly assigned to one of four conditions: a programme building self-regulation, one easing financial pressure with money skills and cash transfers, the two combined, or usual care. The pilot's job was to find out whether families would join, whether local teams could run the programmes well, and what they cost, so that a larger trial can later ask which approach actually prevents depression and anxiety.",

  facts: [
    { term: "Design", detail: "Four-arm pilot cluster-randomized controlled trial" },
    {
      term: "Funder",
      detail:
        "Wellcome (221940/Z/20/Z), with support from the UK National Institute for Health Research through the Department of Health and Social Care–Wellcome Partnership for Global Health Research",
    },
    {
      term: "Sponsor",
      detail:
        "King's College London; principal investigators Crick Lund and Mark J. D. Jordans",
    },
    { term: "Sites", detail: "Bogotá, Colombia · Kathmandu, Nepal · Cape Town, South Africa" },
    { term: "Ages", detail: "Adolescents aged 13–15, and their caregivers" },
    { term: "Registration", detail: "ISRCTN14601588" },
  ],

  /* Enrollment from the published protocol (Table 4). */
  figures: [
    { value: "628", label: "Adolescents enrolled", note: "Published protocol" },
    { value: "536", label: "Caregivers enrolled", note: "Not required in Nepal" },
    { value: "24", label: "Schools", note: "Eight per country, randomized" },
    { value: "20", label: "Weekly adolescent sessions", note: "Plus six caregiver sessions" },
  ],

  rationale: [
    "Depression and anxiety are a large share of what disables young people, and most of the world's adolescents live in low- and middle-income countries, where there is little evidence on how to stop these conditions before they start.",
    "Poverty is part of the picture. Money worries and missed schooling raise the risk, yet prevention programmes usually work only on the psychological side. ALIVE starts from the idea that an adolescent under financial strain may need both: skills for handling emotions and setbacks, and some relief from the pressure itself.",
  ],

  armsLabel: "What the pilot compares",
  arms: [
    {
      name: "Self-regulation",
      body: "Goal setting, problem solving, breathing-based mindfulness and biofeedback, paired with a demanding group sport: martial arts in Nepal, skateboarding in Colombia, surfing in South Africa. Caregivers meet for psychoeducation, parenting and stress reduction.",
      isIntervention: true,
    },
    {
      name: "Economic support",
      body: "Sessions on managing money, negotiating household spending on schooling and wellbeing, and finding a way into education, alongside six monthly cash transfers to adolescent and caregiver worth about one month's household income in total.",
      isIntervention: true,
    },
    {
      name: "Combined",
      body: "Both programmes in a condensed form, the same cash transfers, and a session tying the economic and self-regulation content together.",
      isIntervention: true,
    },
    {
      name: "Care as usual",
      body: "No active comparator. The programmes are preventive, no enrolled adolescent is above a clinical threshold, and the pilot compares them with what adolescents would otherwise receive.",
    },
  ],

  strategy: {
    heading: "How the programmes run",
    body: [
      "All three active arms follow the same rhythm: twenty weekly group sessions for adolescents and six monthly sessions for their caregivers, spread over four to six months. Groups of about fifteen are led by lay facilitators who have worked with young people and come from neighbourhoods like the participants' own.",
      "Self-regulation here means steering one's emotions, thoughts and actions towards a goal. The sport is not decoration: learning a hard new skill alongside peers and trusted adults is meant to build exactly that capacity, and to offer a break from everyday hardship.",
    ],
    elements: [
      {
        term: "Facilitator competence, checked with EQUIP",
        body: "Facilitators were assessed with the WHO–UNICEF EQUIP tools for work with young people (WeACT) and foundational helping skills (ENACT).",
      },
      {
        term: "Measures adapted first",
        body: "Core outcome measures were culturally adapted and validated before the pilot began, including an ALIVE version of UNICEF's MMAPP questionnaire for depression and anxiety.",
      },
      {
        term: "Attendance logged offline",
        body: "Facilitators record attendance and session length in TeamPACT, a mobile app that works without a connection.",
      },
      {
        term: "Adolescents as advisers",
        body: "Advisory groups of adolescents in every site have shaped the research since October 2022, from intervention activities to the wording of study instruments.",
      },
    ],
  },

  objectives: [
    {
      rank: "primary",
      title: "Feasibility of the trial procedures",
      measures: [
        { name: "Randomization", detail: "Checked against baseline demographics." },
        {
          name: "Completeness of data",
          detail: "Share of missing depression and anxiety items on the MMAPP instrument.",
        },
        { name: "Masking of field workers", detail: "Self-report questions after each assessment." },
        {
          name: "Retention",
          detail:
            "Share of adolescents lost by 18 months. Progression to a full trial is judged against pre-set traffic-light criteria.",
        },
      ],
    },
    {
      rank: "primary",
      title: "Feasibility and safety of delivery",
      measures: [
        {
          name: "Fidelity",
          detail: "Facilitator checklists at each session, and supervisor observation of a sample.",
        },
        { name: "Attendance", detail: "Session by session, through TeamPACT." },
        { name: "Adverse and serious adverse events", detail: "Intervention arms against control." },
        {
          name: "Safety of the cash transfers",
          detail: "Reports after sessions of any harm a transfer caused, such as theft or conflict.",
        },
      ],
    },
    {
      rank: "secondary",
      title: "Recruitment, contamination, facilitator competence and acceptability",
      measures: [
        { name: "Recruitment", detail: "Numbers screened, eligible and invited; consent and refusal." },
        { name: "Contamination", detail: "Contact with participants from other arms." },
        {
          abbr: "WeACT · ENACT",
          name: "EQUIP competency tools",
          detail: "Adapted versions (13 and 15 items): the share of harmful and of adequate ratings.",
        },
        { name: "Interviews with adolescents and caregivers" },
      ],
    },
    {
      rank: "secondary",
      title: "Incidence of depression and anxiety",
      note: "The intended primary outcome of a future full trial. This pilot is not powered to test it.",
      measures: [
        {
          abbr: "MMAPP",
          name: "ALIVE version of UNICEF's adolescent mental health questionnaire",
          detail:
            "28 items, scored as PHQ-A and GAD-7 equivalents. Any follow-up above a validated cut-off within 18 months counts as an incident case.",
        },
      ],
    },
    {
      rank: "secondary",
      title: "Mechanisms and outcomes for adolescents",
      measures: [
        { abbr: "DERS-SF", name: "Difficulties in Emotion Regulation Scale – Short Form" },
        { abbr: "IDEA-RS", name: "Identifying Depression Early in Adolescence Risk Score" },
        { abbr: "DBIS", name: "Disruptive Behavior International Scale" },
        { name: "Children's Hope Scale" },
        {
          name: "Child and Youth Resilience Measure",
          detail: "With the Rugged Resilience Measure in Nepal.",
        },
        {
          name: "Neuropsychological tasks",
          detail: "Balloon Analogue Risk Task – Youth, Emotional Go/No-Go (Colombia and South Africa), and delay discounting.",
        },
        { name: "Resting heart rate variability, height and weight" },
        {
          name: "Schooling and economic outcomes",
          detail: "Grades, enrolment, aspirations, child labour, and financial knowledge and negotiation.",
        },
      ],
    },
    {
      rank: "secondary",
      title: "Mechanisms and outcomes for caregivers",
      measures: [
        {
          name: "Alabama Parenting Questionnaire",
          detail: "Positive parenting, involvement and corporal punishment.",
        },
        { abbr: "PHQ", name: "Patient Health Questionnaire" },
        { abbr: "CSRI", name: "Client Service Receipt Inventory, adapted" },
        {
          name: "Household economics",
          detail: "Multidimensional poverty, stressors and adverse events, benefits, income, debt and spending.",
        },
      ],
    },
  ],

  tracks: [
    {
      id: "site",
      label: "Each city",
      population: "Adolescents aged 13–15 at eight schools, and their caregivers",
    },
  ],
  timelineNote:
    "The formative work that built the programmes, then the pilot's assessment points. Follow-up is counted from each adolescent's baseline.",
  timeline: [
    {
      kind: "phase",
      track: "site",
      when: "2022–2024",
      title: "Formative research",
      detail:
        "Adolescent advisory groups, qualitative studies in Bogotá and Kathmandu, evidence reviews, adaptation of the measures, a survey of 1,107 adolescents across the three cities, and development of the programmes.",
    },
    {
      kind: "phase",
      track: "site",
      when: "February – June 2024",
      title: "Recruitment and screening",
    },
    {
      kind: "point",
      track: "site",
      code: "T0",
      when: "Before the programmes",
      title: "Baseline assessment",
    },
    {
      kind: "phase",
      track: "site",
      when: "May – November 2024",
      title: "Programme delivery",
      detail:
        "Four to six months of weekly adolescent sessions and monthly caregiver sessions, or usual care, according to each school's arm.",
    },
    {
      kind: "point",
      track: "site",
      code: "T1",
      when: "End of the programmes",
      title: "Post-intervention assessment and qualitative interviews",
      cohorts: ["Adolescents", "Caregivers", "Facilitators"],
    },
    {
      kind: "point",
      track: "site",
      code: "T2",
      when: "12 months after baseline",
      title: "Follow-up assessment",
    },
    {
      kind: "point",
      track: "site",
      code: "T3",
      when: "18 months after baseline",
      title: "Final follow-up assessment",
    },
    {
      kind: "point",
      track: "site",
      when: "31 December 2025",
      title: "Pilot trial ends",
    },
  ],

  eligibilityNote:
    "From the published pilot protocol. Adolescents could have some symptoms, but none at or above the validated thresholds for depression or anxiety, since the programmes aim at prevention.",
  eligibility: [
    {
      group: "Adolescents",
      criteria: [
        "Aged 13–15 at the first assessment",
        "Fluent in Spanish (Colombia), Nepali (Nepal) or English (South Africa)",
        "Living in high multidimensional poverty, as each country defines it: a district classed as multidimensionally poor in Colombia, a no-fee public school in South Africa, a positive study poverty screen in Nepal",
        "Below the validated cut-offs on the PHQ-A and GAD-7",
        "A primary caregiver also enrolled, in Colombia and South Africa",
      ],
    },
    {
      group: "Caregivers",
      criteria: [
        "Aged 18 or older",
        "A parent or legal guardian living with the adolescent, whose child is enrolled",
        "Fluent in the local language: Spanish; Nepali; or English, isiXhosa or Afrikaans",
      ],
    },
    {
      group: "Not eligible",
      criteria: [
        "Adolescents assessed as at high risk of suicide",
        "A significant disability, in adolescent or caregiver, that reasonable adjustments cannot accommodate",
        "Unaccompanied minors, and married adolescents",
      ],
    },
  ],

  findingsNote:
    "From the Nepal arm of the pilot and from the studies that prepared it. None of these shows that the programmes prevent depression or anxiety; that question is for a full trial.",
  findings: [
    {
      heading: "Resilience in the Nepal pilot",
      context: "Pilot trial, Nepal · 229 adolescents",
      takeaway:
        "No programme shifted resilience significantly, so no route from the programmes to fewer symptoms through resilience could be shown. Changes mostly leaned the expected way, and internal resilience at 6 months went with lower anxiety at 12.",
      source: "exploring-the-role-of-resilience-in-selective-prevention-intervention",
    },
    {
      heading: "Poverty and symptoms",
      context: "Cross-sectional survey, Kathmandu · 491 adolescents",
      stats: [
        { value: "54%", label: "Depression link explained" },
        { value: "32%", label: "Anxiety link explained" },
      ],
      takeaway:
        "External resilience, such as support from others and a sense of belonging, was the one pathway that statistically accounted for part of the tie between poverty and symptoms. A single survey cannot show that it causes the difference.",
      source: "relationship-between-poverty-and-symptoms-of-depression-and-anxiety-am",
    },
    {
      heading: "Heart rate variability",
      context: "Cross-sectional · 1,107 adolescents in all three cities",
      takeaway:
        "Resting heart rate variability, a proposed physical marker of self-regulation, did not track emotion regulation, inhibitory control, delay discounting, anxiety or depression in this sample.",
      source: "rethinking-resting-heart-rate-variability-no-evidence-of-association-w",
    },
    {
      heading: "Handling suicide risk in a survey",
      context: "Survey, Nepal · 490 adolescents aged 13–15",
      stats: [
        { value: "33", label: "Flagged by the screening item" },
        { value: "25", label: "Confirmed on assessment" },
      ],
      takeaway:
        "A counsellor saw every confirmed adolescent; after two to six sessions all were safe and functioning normally, showing a survey can screen for suicide risk responsibly when a care pathway is in place.",
      source: "assessment-and-management-of-suicidality-in-a-mental-health-survey-amo",
    },
    {
      heading: "How adolescents cope",
      context: "Qualitative · 30 in Kathmandu, 29 in Bogotá",
      takeaway:
        "In Kathmandu, problem solving was the most common strategy, and mid-teens leaned more on unhelpful ones. In Bogotá, adolescents calmed themselves through stepping away, reflecting, breathing and self-care, and turned mostly to friends, held back by others' reactions and a lack of resources.",
      source: "coping-strategies-among-poverty-affected-adolescents-experiencing-or-a",
    },
    {
      heading: "Taking part in the Nepal pilot",
      context: "Interviews · 18 adolescents, 18 caregivers, 3 head teachers",
      takeaway:
        "Participants found the programmes acceptable and described picking up coping or money skills. Interviews like these cannot show lasting change.",
      source: "adolescents-experiences-of-participating-in-a-school-based-preventive",
    },
    {
      heading: "Why combine the two",
      context: "Systematic review and meta-analysis · 31 trials in 21 countries",
      stats: [
        { value: "0.70", label: "Risk ratio, children" },
        { value: "0.82", label: "Risk ratio, adults" },
      ],
      takeaway:
        "Across low- and middle-income countries, pairing psychological prevention with help on the social causes of poor mental health lowered new cases of depression and PTSD just after the programmes; for children, the effect on depressive symptoms lasted up to two years.",
      source: "effectiveness-of-combining-psychological-prevention-interventions-with",
    },
  ],

  publications: [
    {
      slug: "combining-self-regulation-and-poverty-reduction-to-prevent-depression",
      note: "Pilot trial protocol",
    },
    {
      slug: "strengthening-self-regulation-and-reducing-poverty-to-prevent-adolesce",
      note: "Rationale and methods",
    },
    {
      slug: "the-use-of-neuropsychological-tasks-to-evaluate-self-regulation-in-dep",
      note: "Scoping review, led by GW",
    },
    {
      slug: "exploring-the-role-of-resilience-in-selective-prevention-intervention",
      note: "Nepal pilot: resilience",
    },
    {
      slug: "adolescents-experiences-of-participating-in-a-school-based-preventive",
      note: "Nepal pilot: participants' experiences",
    },
    {
      slug: "effectiveness-of-combining-psychological-prevention-interventions-with",
      note: "Evidence review",
    },
    {
      slug: "rethinking-resting-heart-rate-variability-no-evidence-of-association-w",
      note: "Heart rate variability",
    },
    {
      slug: "relationship-between-poverty-and-symptoms-of-depression-and-anxiety-am",
      note: "Poverty and resilience, Nepal",
    },
    {
      slug: "assessment-and-management-of-suicidality-in-a-mental-health-survey-amo",
      note: "Suicide-risk management",
    },
    {
      slug: "translation-and-adaptation-of-the-child-and-youth-resilience-measure-r",
      note: "Measure adaptation, Nepal",
    },
    {
      slug: "coping-strategies-among-poverty-affected-adolescents-experiencing-or-a",
      note: "Coping, Kathmandu",
    },
    {
      slug: "i-take-a-deep-breath-first-adolescent-self-regulation-and-co-regulati",
      note: "Self-regulation, Bogotá",
    },
    {
      slug: "adolescent-advisory-groups-in-the-alive-study-feasibility-and-acceptab",
      note: "Adolescent advisory groups",
    },
    {
      slug: "how-can-adolescent-engagement-shape-mental-health-research-a-qualitati",
      note: "Youth engagement, Nepal",
    },
  ],
  publicationsNote:
    "The protocol and design papers, the pilot's first analyses from Nepal, and the formative studies and reviews behind the programmes.",

  /* From the Wellcome grant record, the registry and the publications' author
     affiliations. */
  partners: [
    "King's College London",
    "University of Cape Town",
    "Innovations for Poverty Action Colombia",
    "Universidad de los Andes",
    "War Child",
    "Waves for Change",
    "Interfer",
    "SaveAct",
    "TPO Nepal",
    "Vrije Universiteit Amsterdam",
    "London School of Economics and Political Science",
    "University of Lausanne",
    "University of Exeter",
    "University of Copenhagen",
    "Harvard T.H. Chan School of Public Health",
    "Johns Hopkins Bloomberg School of Public Health",
    "World Health Organization",
  ],

  resources: [
    { label: "The ALIVE study", href: "https://www.alive4mentalhealth.org", kind: "site" },
    {
      label: "Trial registration (ISRCTN14601588)",
      href: "https://www.isrctn.com/ISRCTN14601588",
      kind: "site",
    },
    {
      label: "ALIVE 2.0: the follow-on trial in the Western Cape",
      href: "https://www.kcl.ac.uk/news/kings-researchers-lead-major-study-to-improve-adolescent-mental-health-in-south-africa",
      kind: "site",
    },
  ],

  contact: {
    name: "Georgia Eleftheriou, PhD",
    email: "geleftheriou@gwu.edu",
  },

  /* The notes' cross-links: EQUIP for facilitator competence, UNICEF-MMAPP
     for the symptom measure, IDEA for the IDEA-RS. */
  relatedSlugs: ["unicef-mmapp", "idea", "equip"],
};

/* -------------------------------------------------------------------------- */
/* RESTORE                                                                     */
/* -------------------------------------------------------------------------- */

/*
 * From the team's "Project Summary" (Drive
 * `16KScVdXn8pqMxkaTQf_4fyBalH0mbI3ah02TL6ZwE88`, updated 2026-12-02), which
 * cites the published protocol, the formative qualitative paper, the
 * registry (NCT06698471) and the World Bank's SASPP reporting. Following its
 * notes: Georgetown sponsors and the World Bank funds and collaborates, with
 * GW credited for its part; the only sample figure is the 750 baseline
 * respondents; masking is left out (protocol and registry disagree); the four
 * communes are settings, not the randomized clusters; EQUIP is described as
 * the protocol states it (facilitator competence during training), not as
 * having scored field delivery; the midline attendance figures are World Bank
 * programme reporting and are labelled as such, with no outcome claims.
 *
 * The registry's labels are primary, secondary and exploratory. `Objective`
 * has no exploratory rank, so the exploratory objective carries none and says
 * so in its note.
 */
export const RESTORE_DETAIL: ProjectDetail = {
  slug: "restore",
  name: "RESTORE",
  expandedName: "Relief from Stress via Social Protection in Senegal",
  tagline:
    "Offering WHO's Self-Help Plus through Senegal's national cash-transfer programme, delivered by the community workers who already serve its families",
  status: "closed",
  statusLabel: "Completed",
  heroImage: RESTORE_HERO_IMAGE,
  lede:
    "RESTORE asked whether psychological support could reach Senegal's poorest households through a door they already use: the national cash-transfer programme. The team adapted the World Health Organization's Self-Help Plus, a group stress-management course, for Wolof-speaking communities, and trained the programme's own community workers to lead it. A pilot cluster-randomized trial then tested whether people would come, stay and be well served, as groundwork for a trial large enough to measure benefit.",

  facts: [
    {
      term: "Design",
      detail: "Pilot feasibility cluster-randomized controlled trial",
    },
    {
      term: "Funder",
      detail:
        "World Bank, Sahel Adaptive Social Protection Program, with support from its Early Learning Partnership",
    },
    {
      term: "Sponsor",
      detail:
        "Georgetown University; principal investigators Syed Shabab Wahid (Georgetown) and Anne Hilger (World Bank)",
    },
    {
      term: "GW's role",
      detail:
        "Adaptation for Senegal, planning of competency assessment, and co-authorship of the protocol and formative study",
    },
    { term: "Settings", detail: "Four Wolof-speaking communes in Senegal, urban to rural" },
    { term: "Registration", detail: "ClinicalTrials.gov NCT06698471" },
  ],

  figures: [
    { value: "750", label: "Baseline respondents", note: "World Bank programme report" },
    { value: "53", label: "Formative interviews", note: "Before the pilot" },
    { value: "5", label: "Weekly group sessions", note: "Up to 30 adults a group" },
    { value: "4", label: "Communes", note: "Study settings, not clusters" },
  ],

  rationale: [
    "In Senegal, mental health care is scarce, and scarcer still away from the big cities. Poverty compounds the problem twice over: it adds stress to daily life, and it makes what care exists harder to reach. Distress, in turn, can make it harder to earn, look after a family or ride out a lost harvest or a medical bill.",
    "Senegal's National Family Security Grants Program (PNBSF) already reaches low-income households across the country through community workers they know. RESTORE treats that relationship as the delivery route: if the people who bring the cash transfer can also bring a structured way of coping with stress, support arrives without anyone having to find a clinic.",
  ],

  arms: [
    {
      name: "Usual services",
      body: "Households keep their social protection benefits as before, with referral into the Senegalese health system when needed.",
    },
    {
      name: "Self-Help Plus",
      abbr: "SH+",
      body: "The same benefits, plus the Wolof adaptation of SH+, led by two trained community social protection workers per group.",
      isIntervention: true,
    },
  ],

  strategy: {
    heading: "What Self-Help Plus is",
    body: [
      "Self-Help Plus is the World Health Organization's group course for managing stress, built on Acceptance and Commitment Therapy. Over five weekly sessions, groups of up to thirty adults listen to prerecorded audio and work through an illustrated guide, with two facilitators keeping the group on track. Because the teaching is in the recordings, the facilitators need not be mental health professionals.",
      "Nobody needed a diagnosis to join. The course is for anyone under strain, which suits a programme serving whole households rather than patients.",
    ],
    elements: [
      {
        term: "Adapted for Wolof speakers",
        body: "Interviews with 53 facilitators, beneficiaries and community members shaped the Wolof materials, and the World Bank produced a French-language interactive toolkit for facilitators.",
      },
      {
        term: "Community workers as facilitators",
        body: "Local relais from the social protection programme led the groups, supported by a Senegalese psychiatrist.",
      },
      {
        term: "Competence checked in training",
        body: "The protocol has facilitators assessed in standardized role plays during training, scored with ENACT and the SH+ competency tool on the WHO–UNICEF EQUIP platform. That is separate from checking whether each session followed the manual.",
      },
    ],
  },

  objectives: [
    {
      rank: "primary",
      title: "Engagement",
      measures: [
        {
          name: "Attendance",
          detail: "Benchmark: at least a quarter of those offered the course attend one or more sessions.",
        },
      ],
    },
    {
      rank: "primary",
      title: "Retention",
      measures: [
        {
          name: "Course completion",
          detail:
            "Benchmark: at least half of those who attend any session complete the course. The protocol counts completion as all five sessions; the registry as four of five.",
        },
      ],
    },
    {
      rank: "primary",
      title: "Fidelity of delivery by non-specialists",
      measures: [
        {
          name: "Session fidelity checklist",
          detail: "15 elements, scored 0–100%, with a benchmark mean of 75% or more.",
        },
      ],
    },
    {
      rank: "secondary",
      title: "Feasibility and safety of the trial procedures",
      measures: [
        { name: "Cluster randomization", detail: "Whether it limits bias and contamination." },
        { name: "Recruitment and retention rates" },
        { name: "Feasibility and acceptability of the outcome measures" },
        {
          name: "Safety",
          detail: "Of the shortened training curriculum, and of the trial as a whole, through the adverse event protocol.",
        },
      ],
    },
    {
      rank: "secondary",
      title: "Psychological wellbeing and symptoms",
      measures: [
        {
          abbr: "GHQ-12",
          name: "General Health Questionnaire-12",
          detail: "0–36. The main clinical outcome.",
        },
        { abbr: "PHQ-9", name: "Patient Health Questionnaire-9" },
        { abbr: "GAD-7", name: "Generalized Anxiety Disorder-7" },
      ],
    },
    {
      rank: "secondary",
      title: "How SH+ might work",
      measures: [
        {
          abbr: "AAQ",
          name: "Acceptance and Action Questionnaire",
          detail: "Psychological flexibility, the skill SH+ teaches.",
        },
        { name: "Brief Resilience Scale" },
        { name: "Self-efficacy scale" },
        { name: "Locus of control questionnaire" },
      ],
    },
    {
      title: "Local ways of describing distress",
      note: "Exploratory in the registry.",
      measures: [
        { name: "\"Thinking too much\"", detail: "One item, 0–5." },
        { name: "\"Feelings that hurt the heart\"", detail: "One item, 0–5." },
        { name: "\"Heart has felt calm\"", detail: "One item, 0–3." },
      ],
    },
  ],
  objectivesNote:
    "Ranked as the trial registry ranks them. As a pilot, the trial was built to test feasibility and acceptability, not to establish whether SH+ works.",

  tracks: [
    {
      id: "beneficiary",
      label: "Programme beneficiaries",
      population: "Adults in households enrolled in the national cash-transfer programme",
    },
  ],
  timelineNote:
    "The formative work, then the pilot as it ran in 2025. The endline date is the registry's estimate.",
  timeline: [
    {
      kind: "phase",
      track: "beneficiary",
      when: "2024",
      title: "Formative interviews and adaptation",
      detail:
        "53 interviews across four districts, then translation and adaptation of the SH+ materials into Wolof.",
    },
    {
      kind: "point",
      track: "beneficiary",
      when: "October 2024",
      title: "Facilitator training",
      detail: "60 community facilitators trained in Dakar and Thiès, as the World Bank's programme reports it.",
    },
    {
      kind: "point",
      track: "beneficiary",
      when: "21 November 2024",
      title: "Trial registered",
    },
    {
      kind: "point",
      track: "beneficiary",
      when: "March 2025",
      title: "Baseline survey",
      detail: "Before the first session.",
    },
    {
      kind: "phase",
      track: "beneficiary",
      when: "April – May 2025",
      title: "Five weekly SH+ sessions, or usual services",
    },
    {
      kind: "point",
      track: "beneficiary",
      when: "June 2025",
      title: "Midline survey",
      detail: "About two months after the course began.",
    },
    {
      kind: "point",
      track: "beneficiary",
      when: "About October 2025",
      title: "Endline survey",
      detail: "Roughly five months after the course began, with qualitative interviews alongside.",
      cohorts: ["Beneficiaries", "Facilitators", "Training staff and the supervisor"],
    },
  ],

  eligibilityNote:
    "No mental health diagnosis was needed to take part. Anyone excluded was referred for specialist care.",
  eligibility: [
    {
      group: "Participants",
      criteria: [
        "Aged 18 or older",
        "Living in a household enrolled in the National Family Security Grants Program",
      ],
    },
    {
      group: "Not eligible",
      criteria: ["Symptoms of psychosis", "Active suicidality"],
    },
  ],

  findingsNote:
    "The formative study is peer reviewed. The attendance figures are early World Bank programme reporting, not trial results; no outcome results have been published yet.",
  findings: [
    {
      heading: "What communities said first",
      context: "Qualitative · 11 facilitators, 34 beneficiaries, 8 community members",
      takeaway:
        "People valued talking problems through and showed empathy towards those struggling, and communities were keen on the idea. The obstacles were a strong habit of keeping problems inside the family, stigma, and money, with transfers arriving only every three months. Participants asked for facilitators who listen well and keep confidences, which the authors read as a call for solid training and supervision.",
      source: "contextually-salient-barriers-and-facilitators-to-implementing-communi",
    },
    {
      heading: "Early attendance",
      context: "World Bank programme reporting, at midline · not peer reviewed",
      stats: [
        { value: "78%", label: "Attended at least one session" },
        { value: "41%", label: "Attended all five" },
      ],
      takeaway:
        "Figures for the group offered SH+, reported by the programme before any trial analysis. They are not the trial's engagement or retention results.",
    },
  ],

  publications: [
    {
      slug: "relief-from-stress-via-social-protection-in-senegal-restore-study-prot",
      note: "Trial protocol",
    },
    {
      slug: "contextually-salient-barriers-and-facilitators-to-implementing-communi",
      note: "Formative qualitative study",
    },
  ],
  publicationsNote:
    "The trial protocol and the formative study that shaped the Senegal adaptation.",

  partners: [
    "Georgetown University",
    "World Bank",
    "Government of Senegal",
    "CRDES",
    "Cheikh Anta Diop University",
    "World Health Organization",
  ],

  resources: [
    {
      label: "Trial registration (NCT06698471)",
      href: "https://clinicaltrials.gov/study/NCT06698471",
      kind: "site",
    },
    {
      label: "RESTORE at Georgetown",
      href: "https://gmhwb.georgetown.edu/research/restore",
      kind: "site",
    },
    {
      label: "Self-Help Plus, from WHO",
      href: "https://www.who.int/publications/i/item/9789240035119",
      kind: "site",
    },
    {
      label: "Facilitator toolkit for Senegal (French)",
      href: "https://documents1.worldbank.org/curated/en/099060225112633783/pdf/P173603-df635158-7ba2-43db-a94c-a886a143667b.pdf",
      kind: "document",
    },
  ],

  contact: {
    name: "Laure Experton, MD",
    email: "lexperton@mfa.gwu.edu",
  },

  /* EQUIP for facilitator competence; RECOUP-NY for the same idea, a WHO
     psychological intervention delivered by non-clinical staff of a service
     people already use. */
  relatedSlugs: ["equip", "recoup-ny"],
};

/* -------------------------------------------------------------------------- */
/* StandStrong                                                                 */
/* -------------------------------------------------------------------------- */

/*
 * From the team's "Project Summary" (Drive
 * `16BmwRlU5kt--0jGw28b4hHAsuuaoExRf8Lwy36drXng`, updated 2026-12-02), which
 * cites the registry (NCT06253676), NIH RePORTER and eight papers. Following
 * its notes: NIMH is the funder, with Gates credited for the proof of concept
 * only; Pokhara for the R33, Chitwan for the proof of concept, Dhulikhel for
 * the R21; ages 16–45; only outcome assessors and interviewers were masked;
 * no unreviewed results, internal documents or the project video. The R33's
 * outcomes are not published, so every finding below is from an earlier
 * phase and the findings note says so.
 *
 * The registry ranks PHQ-9 primary and PSYCHLOPS, GAD-7 and WHODAS secondary,
 * with the Reducing Tension Checklist as "other"; the implementation aims
 * come from the grant, not the registry. Those two carry no rank.
 */
export const STANDSTRONG_DETAIL: ProjectDetail = {
  slug: "standstrong",
  name: "StandStrong",
  expandedName: "Sensing Technologies for Maternal Depression Treatment in Low-Resource Settings",
  tagline: "Using smartphone and wearable data to personalize care for postpartum depression",
  status: "closed",
  statusLabel: "Completed; analysis and dissemination",
  heroImage: STANDSTRONG_HERO_IMAGE,
  lede:
    "StandStrong asks whether a counselor who is not a mental health specialist can help a new mother more if both can see what her days actually look like. With her consent, a phone and a small beacon on her baby's clothes record how much she moves, how far she goes, how close she stays to her infant and whether there is talk around her. In Pokhara, Nepal, 121 mothers enrolled in a pilot randomized trial comparing Problem Management Plus with and without counselors drawing on those data.",

  facts: [
    { term: "Design", detail: "Pilot randomized controlled trial, two parallel arms" },
    {
      term: "Funder",
      detail:
        "National Institute of Mental Health (R21/R33 MH126877); the earlier proof of concept by the Bill & Melinda Gates Foundation's Grand Challenges Explorations",
    },
    {
      term: "Sponsor",
      detail: "George Washington University; principal investigator Brandon A. Kohrt",
    },
    { term: "Delivery", detail: "TPO Nepal" },
    { term: "Trial site", detail: "Pokhara, Kaski District, Nepal" },
    { term: "Registration", detail: "ClinicalTrials.gov NCT06253676" },
  ],

  figures: [
    { value: "121", label: "Mothers enrolled", note: "Pilot trial, per the registry" },
    { value: "2", label: "Arms", note: "Randomized individually" },
    { value: "5", label: "PM+ sessions", note: "In person, in both arms" },
    { value: "20", label: "Weeks", note: "To the primary endpoint" },
  ],

  rationale: [
    "Depression after childbirth often goes untreated, and nowhere more than in low- and middle-income countries. It harms the mother's own health, now and later, and it can affect whether her child survives and how well the child grows.",
    "Many health systems now train community health workers and other non-specialists to provide psychological care, with mixed success. One reason may be that a counselor sees a mother for an hour and must rely on what she remembers of the rest of the week. StandStrong tests whether a quiet record of daily routine, discussed together, helps that conversation become more specific and the care more personal.",
  ],

  arms: [
    {
      name: "Standard PM+",
      body: "Five in-person sessions of Problem Management Plus with a trained helper, without passive-sensing data.",
    },
    {
      name: "Sensor-informed PM+",
      abbr: "StandStrong",
      body: "The same five sessions, with the helper reviewing summaries of the mother's sensor data with her to tailor each session, following an adapted fidelity checklist.",
      isIntervention: true,
    },
  ],

  strategy: {
    heading: "How the platform works",
    body: [
      "The mother carries a smartphone running a data-collection app, and a Bluetooth beacon clipped to her infant's clothing tells the phone how near the baby is. The beacon reports proximity only, not a location. Short audio samples are checked for whether anyone is speaking; the counselor sees a chart, not recordings.",
      "Counselor and mother look at the charts together to talk about routines, difficulties and goals. The numbers are prompts for conversation. They do not diagnose anything, and they are not a judgment of her caregiving.",
    ],
    elements: [
      {
        term: "Problem Management Plus",
        body: "The WHO's five-session intervention in which trained non-specialist helpers coach stress management, problem solving, getting active and building social support. The earlier proof of concept used the Healthy Activity Program instead.",
      },
      {
        term: "Devices chosen with the community",
        body: "Before any pilot, a structured method called QualCAPDT asked people in South Africa and Nepal which sensors they would accept, through focus groups, demonstrations, ratings and card sorts.",
      },
      {
        term: "Masked assessment",
        body: "In the pilot trial, the people collecting outcomes and running interviews did not know which arm a mother was in.",
      },
    ],
  },

  objectives: [
    {
      rank: "primary",
      title: "Depression severity",
      measures: [
        {
          abbr: "PHQ-9",
          name: "Patient Health Questionnaire-9",
          detail: "0–27, at 20 weeks after baseline.",
        },
      ],
    },
    {
      rank: "secondary",
      title: "Distress, anxiety and functioning",
      measures: [
        {
          abbr: "PSYCHLOPS",
          name: "Psychological Outcome Profiles",
          detail: "A personalized measure of distress, four items.",
        },
        { abbr: "GAD-7", name: "Generalized Anxiety Disorder-7" },
        {
          abbr: "WHODAS",
          name: "WHO Disability Assessment Schedule, 12 items",
        },
      ],
    },
    {
      title: "Use of psychosocial skills",
      note: "An additional outcome in the registry.",
      measures: [{ abbr: "RTC", name: "Reducing Tension Checklist", detail: "Ten items, at 20 weeks." }],
    },
    {
      title: "Feasibility, acceptability and implementation",
      note: "From the grant's aims, not a registered outcome.",
      measures: [
        { name: "Acceptability and feasibility of sensor-informed delivery" },
        { name: "Cost, scalability and sustainability" },
        {
          abbr: "RE-AIM",
          name: "Reach, Effectiveness, Adoption, Implementation, Maintenance",
          detail: "The framework for recommendations to Nepal's health system.",
        },
      ],
    },
  ],

  hypotheses: [
    "Mothers whose PM+ helper draws on their sensor data will see their depressive symptoms fall further than mothers receiving standard PM+. As a pilot, the trial is designed to prepare a fully powered test of this, not to settle it.",
  ],

  timelineHeading: "Project timeline",
  timelineNote:
    "StandStrong grew in three phases, each in a different part of Nepal: a proof of concept in Chitwan, design work around Dhulikhel, and the pilot trial in Pokhara.",
  tracks: [
    {
      id: "programme",
      label: "StandStrong",
      population: "Mothers in their child's first years, and the counselors who support them",
    },
  ],
  timeline: [
    {
      kind: "phase",
      track: "programme",
      when: "May 2018 – November 2019",
      title: "Proof of concept, Chitwan",
      detail:
        "Device selection with the community, two weeks of passive data collection per mother, and 24 mothers receiving five sessions informed by their data. Funded by the Gates Foundation.",
    },
    {
      kind: "phase",
      track: "programme",
      when: "September 2021 – August 2023",
      title: "R21: refining the platform",
      detail:
        "Human-centred design of the platform and materials, and an evaluation of acceptability, feasibility, use and validity, including a study with husbands.",
    },
    {
      kind: "point",
      track: "programme",
      when: "12 February 2024",
      title: "Pilot trial registered",
    },
    {
      kind: "point",
      track: "programme",
      when: "15 May 2024",
      title: "Enrollment opens, Pokhara",
      detail: "Baseline assessment, then randomization; five PM+ sessions follow.",
    },
    {
      kind: "point",
      track: "programme",
      when: "22 January 2026",
      title: "Follow-up complete",
      detail: "The primary endpoint is 20 weeks after each mother's baseline.",
    },
    {
      kind: "point",
      track: "programme",
      when: "31 August 2026",
      title: "Award period ends",
      detail: "Costing and scale-up analysis continue; data go to the NIMH Data Archive.",
    },
  ],

  eligibilityNote: "Criteria for the Pokhara pilot trial.",
  eligibility: [
    {
      group: "Mothers",
      criteria: [
        "Aged 16–45",
        "An infant within the first 1,000 days of life",
        "A PHQ-9 score of 8 or more",
        "A way to charge devices at home",
        "Staying in the study area for at least six months after enrolling",
      ],
    },
    {
      group: "Not eligible",
      criteria: [
        "Mother and infant living at different permanent homes",
        "Acute medical need or hospitalization of mother or infant at recruitment",
        "Psychotic symptoms on the locally validated Community Informant Detection Tool",
      ],
    },
  ],

  findingsNote:
    "All from the earlier phases. The Pokhara trial's results are not yet published, and nothing here is an outcome of it.",
  findings: [
    {
      heading: "Proof of concept",
      context: "Chitwan · 24 mothers aged 15–25",
      takeaway:
        "Mothers' depressive symptoms eased over the five sessions, and some sensor readings moved as they did, though patterns differed widely between mothers. With no comparison group, the study could not say whether the sensing itself helped; it did show the approach can run in a low-resource setting, given care over privacy and interpretation.",
      source: "integration-of-passive-sensing-technology-to-enhance-delivery-of-psych",
    },
    {
      heading: "Would the devices work?",
      context: "38 mothers · two weeks of passive data each",
      stats: [
        { value: "57%", label: "Hours with audio data" },
        { value: "51%", label: "Hours with activity data" },
        { value: "41%", label: "Hours with proximity data" },
        { value: "35%", label: "Hours with GPS data" },
      ],
      takeaway:
        "Charging, data costs and carrying a phone got in the way, as did privacy worries and families left out of the process. How well the family understood the technology was the barrier most open to change.",
      source: "passive-sensing-on-mobile-devices-to-improve-mental-health-services-wi",
    },
    {
      heading: "Listening for social support",
      context: "23 mothers · 7,725 audio clips",
      stats: [
        { value: "43%", label: "Clips with speech" },
        { value: "62%", label: "Speech missed by the model" },
      ],
      takeaway:
        "Checked by hand, the off-the-shelf speech model missed much of the talk around mothers and could not tell warm exchanges from hostile ones, so audio alone undercounts a mother's social world.",
      source: "what-does-social-support-sound-like-challenges-and-opportunities-for-u",
    },
    {
      heading: "Husbands",
      context: "R21 phase · 13 husbands interviewed",
      takeaway:
        "Where a wife's depression scores fell, her husband was more likely to hold equal views on gender, offer emotional support and share housework and childcare. Time, at home and at work, was what held husbands back.",
      source: "engaging-husbands-in-a-digital-mental-health-intervention-to-provide-t",
    },
  ],

  publications: [
    {
      slug: "integration-of-passive-sensing-technology-to-enhance-delivery-of-psych",
      note: "Proof of concept",
    },
    {
      slug: "wearable-digital-sensors-to-identify-risks-of-postpartum-depression-an",
      note: "Proof-of-concept protocol",
    },
    {
      slug: "procedures-to-select-digital-sensing-technologies-for-passive-data-col",
      note: "Device selection",
    },
    {
      slug: "utilizing-passive-sensing-data-to-provide-personalized-psychological-c",
      note: "The platform",
    },
    {
      slug: "passive-sensing-on-mobile-devices-to-improve-mental-health-services-wi",
      note: "Feasibility and acceptability",
    },
    {
      slug: "what-does-social-support-sound-like-challenges-and-opportunities-for-u",
      note: "Passive audio",
    },
    {
      slug: "now-i-have-my-baby-so-i-don-t-go-anywhere-a-mixed-method-approach-to-t",
      note: "Young motherhood in everyday life",
    },
    {
      slug: "engaging-husbands-in-a-digital-mental-health-intervention-to-provide-t",
      note: "Husbands",
    },
  ],
  publicationsNote:
    "The earlier phases and the methods behind the platform. The pilot trial's outcome paper is not yet published.",

  /* The pilot trial's sponsor and registered collaborators, as the notes
     direct. */
  partners: [
    "George Washington University",
    "TPO Nepal",
    "University of the Witwatersrand",
    "Yale University",
    "Duke University",
  ],

  resources: [
    {
      label: "Trial registration (NCT06253676)",
      href: "https://clinicaltrials.gov/study/NCT06253676",
      kind: "site",
    },
    {
      label: "NIH award R33 MH126877",
      href: "https://reporter.nih.gov/quickSearch/R33MH126877",
      kind: "site",
    },
    {
      label: "StandStrong at TPO Nepal",
      href: "https://www.tponepal.org/sensing-technology-to-personalize-adolescent-maternal-depression-treatment-in-low-resource-settings-standstrong/",
      kind: "site",
    },
  ],

  contact: {
    name: "Sauharda Rai, PhD",
    email: "sauharda@gwu.edu",
  },

  /* RECOUP-NY tests the same intervention, PM+, in New York; RESHAPE shares
     the delivery partner, TPO Nepal. */
  relatedSlugs: ["recoup-ny", "reshape"],
};

/* -------------------------------------------------------------------------- */
/* EQUIP-SU                                                                    */
/* -------------------------------------------------------------------------- */

/*
 * From the team's "Project Summary" (Drive
 * `1RbsnwnjaC4uvWks1RGtc9P8EKOU7PHym0yaHIStgIgc`, updated 2026-12-02), which
 * cites the NIH RePORTER award record and TPO Nepal's project page. Following
 * its notes for the web team: the only research update is participation in
 * Liberia (the summary's public counts, not the internal workbook's 130);
 * nothing from the internal meeting minutes or slides (a Washington, DC site,
 * the draft domains, an AI-assisted version, survey plans); places are
 * Liberia and Nepal; no publications, since the EQUIP background paper is
 * about the platform; the NIH award title is the name; the page links the
 * EQUIP project and innovation pages. No eligibility (not yet public) and no
 * contact (to confirm with the team).
 */
export const EQUIP_SU_DETAIL: ProjectDetail = {
  slug: "equip-su",
  name: "EQUIP-SU",
  expandedName:
    "Ensuring Quality in Psychological and Mental Health Services – Service User Quality Assessment",
  tagline:
    "A quality measure for mental health care that the people receiving it fill in, designed with them and with the managers who act on it",
  status: "active",
  statusLabel: "Active",
  heroImage: EQUIP_SU_HERO_IMAGE,
  lede:
    "EQUIP-SU is building a way for people who use primary care mental health services to rate the care they get. Service users and caregivers are writing the tool together with the health managers and policymakers who will use its results, in the format of the WHO–UNICEF EQUIP platform, and it is being piloted with service users in Liberia.",

  facts: [
    {
      term: "Design",
      detail: "Co-created assessment tool, followed by a pilot with service users",
    },
    {
      term: "Funder",
      detail:
        "US National Institute of Mental Health (R34MH137346, continued as RF1MH137346)",
    },
    {
      term: "Lead",
      detail: "The George Washington University; principal investigator Brandon A. Kohrt, MD, PhD",
    },
    {
      term: "Locations",
      detail: "Liberia (formative work and the tool pilot) · Nepal (formative work, with TPO Nepal)",
    },
    { term: "Builds on", detail: "The WHO–UNICEF EQUIP platform" },
  ],

  figures: [
    { value: "93", label: "Service users in the tool pilot", note: "Liberia" },
    {
      value: "100+",
      label: "Enrollments in Liberia",
      note: "Across formative work and the pilot",
    },
    { value: "2", label: "Countries", note: "Liberia and Nepal" },
    { value: "3", label: "Groups co-creating", note: "Service users; caregivers; managers and policymakers" },
  ],

  rationale: [
    "EQUIP, the platform WHO and UNICEF built with GW as academic partner, lets trainers and supervisors check whether a helper has the skills to give psychological care safely. Its view of quality is the provider's side of the room.",
    "EQUIP-SU adds the other side. People receiving care notice things a supervisor may not see: whether there was somewhere private to talk, whether the medicine was in stock, whether anyone explained what happens next. The project turns those observations into feedback that managers and policymakers can act on.",
  ],

  strategy: {
    heading: "What the tool asks",
    body: [
      "A satisfaction scale asks how someone felt about a visit. EQUIP-SU asks what happened during it: how the provider communicated, whether there was a private space, whether medicines were available, whether the person was referred for psychological support, and whether they left with information to take home.",
    ],
    elements: [
      {
        term: "Co-created",
        body: "Service users and caregivers choose and word the items alongside the managers and policymakers who run services. TPO Nepal describes people with lived experience as co-designers and co-leads of the research, not only participants.",
      },
      {
        term: "Observation, not opinion",
        body: "Items cover what a person saw of the provider's behaviour, the treatment and education resources on offer, and the facility itself.",
      },
      {
        term: "Built to sit in EQUIP",
        body: "The tool follows the EQUIP platform's format so that it can eventually be offered free alongside EQUIP's other resources.",
      },
    ],
  },

  objectivesNote: "The award does not rank its objectives as primary and secondary.",
  objectives: [
    {
      title: "Co-create the EQUIP-SU tool",
      measures: [
        {
          name: "An agreed set of items and domains",
          detail: "Developed with service users, caregivers, managers and policymakers.",
        },
      ],
    },
    {
      title: "Pilot the tool",
      measures: [
        { name: "Completion", detail: "Whether service users can fill it in." },
        { name: "Acceptability", detail: "Whether service users find it acceptable." },
      ],
    },
    {
      title: "Prepare for a larger evaluation",
      measures: [
        {
          name: "Capacity and formative work",
          detail: "Groundwork for a multi-site study of quality improvement using the tool.",
        },
      ],
    },
  ],

  tracks: [
    {
      id: "project",
      label: "The project",
      population: "People using primary care mental health services, their caregivers, and the managers and policymakers who run those services",
    },
  ],
  timelineHeading: "Where the project stands",
  timelineNote: "From the award to the Liberia pilot.",
  timeline: [
    { kind: "point", track: "project", when: "September 2024", title: "NIMH R34 award begins" },
    {
      kind: "phase",
      track: "project",
      when: "2024–2025",
      title: "Co-creating the tool",
    },
    {
      kind: "point",
      track: "project",
      when: "2025",
      title: "Award continues as RF1MH137346",
    },
    {
      kind: "point",
      track: "project",
      when: "December 2026",
      title: "Liberia pilot: 93 service users enrolled",
    },
  ],

  partners: [
    "The George Washington University",
    "The Carter Center (Liberia)",
    "TPO Nepal",
  ],

  resources: [
    {
      label: "The EQUIP research programme",
      href: "/projects/equip",
      kind: "page",
    },
    {
      label: "Using EQUIP: the platform, its tools and training",
      href: "/innovations/equip",
      kind: "page",
    },
    {
      label: "The award on NIH RePORTER",
      href: "https://reporter.nih.gov/project-details/10954356",
      kind: "site",
    },
    {
      label: "EQUIP-SU at TPO Nepal",
      href: "https://www.tponepal.org/ensuring-quality-in-psychological-support-service-user-quality-assessment-equipsu/",
      kind: "site",
    },
  ],

  relatedSlugs: ["equip", "scape-u"],
};

/* -------------------------------------------------------------------------- */
/* HOPE                                                                        */
/* -------------------------------------------------------------------------- */

/*
 * From the team's "Project Summary" (Drive
 * `1C1YqHrfHkGV2N6_SpzSCTZEs8s8vs0srbxNXzaHg4bU`, updated 2026-12-02), which
 * cites the programme overview, the consortium's site, King's College
 * London's award announcement and BasicNeeds-Ghana's site update. Following
 * its notes for the web team: places are Ethiopia, Ghana and Kenya (never
 * "Africa" alone); GW's role is stated as the consortium states it (Kohrt and
 * Rai as GW investigators and overview coauthors), and the draft crisis
 * de-escalation curriculum is left off until the team confirms its scope;
 * there is no completion label or end date; the partner list is the selected
 * consortium list, not the overview's affiliations; publications are the three
 * HOPE papers, under "selected"; contact goes through the consortium's page.
 *
 * No hero photograph, deliberately: the notes ask for no identifiable street
 * photographs without consent, and a stock placeholder could be one. The
 * hero shows its contours alone until the consortium supplies an image.
 *
 * Still to confirm (from the notes): whether the page acknowledges the
 * overview's dedication to Dr Phyllis Dako-Gyeke.
 */
export const HOPE_DETAIL: ProjectDetail = {
  slug: "hope",
  name: "HOPE",
  expandedName: "NIHR Global Health Research Group on Homelessness and Mental Health in Africa",
  tagline:
    "Working with people who are homeless and living with severe mental illness in Ethiopia, Ghana and Kenya to build support they want, on their terms",
  status: "active",
  statusLabel: "Active: piloting under way",
  lede:
    "HOPE is a research consortium in Ethiopia, Ghana and Kenya. Its starting point is that people who are homeless and living with severe mental illness, and the families, services and governments around them, should decide together what help looks like. Country teams first find out what people need and value, then co-produce community-based, rights-based packages of support, pilot them, and prepare to test them at scale.",

  facts: [
    {
      term: "Design",
      detail:
        "Co-produced development of complex interventions (MRC/NIHR framework), with participatory action research and realist analysis",
    },
    {
      term: "Funder",
      detail:
        "UK National Institute for Health and Care Research (NIHR134325), using UK aid from the UK Government",
    },
    {
      term: "Leadership",
      detail:
        "Established under the co-leadership of Charlotte Hanlon and Atalay Alem; the University of Edinburgh is NIHR's contracting organization",
    },
    {
      term: "GW's role",
      detail:
        "Consortium partner. Brandon A. Kohrt and Sauharda Rai are the GW investigators.",
    },
    {
      term: "Settings",
      detail: "Addis Ababa, Ethiopia · Tamale, Ghana · Nairobi and Makueni County, Kenya",
    },
  ],

  figures: [
    { value: "3", label: "Countries", note: "Ethiopia, Ghana and Kenya" },
    { value: "4", label: "Settings", note: "Two capitals, a regional city and a rural county" },
    {
      value: "1,850",
      label: "Survey target",
      note: "Planned: 750 each in Ethiopia and Ghana, 350 in Kenya",
    },
    { value: "741", label: "Surveyed in Tamale", note: "BasicNeeds-Ghana's site report" },
  ],

  rationale: [
    "Being homeless and living with a severe mental illness compound each other. Shelter, food, safety, health care and the support of other people can all be out of reach at once, and services built for one problem rarely see the other.",
    "HOPE begins by asking what support people want, rather than bringing in a model from elsewhere. People with lived experience are partners in the research, not only its subjects: they help set its methods and priorities and decide which outcomes count.",
  ],

  strategy: {
    heading: "How HOPE builds its support packages",
    body: [
      "The four settings were picked to differ: two capital cities, a regional city and a rural county. Each team works through the same sequence, from understanding the problem locally to co-producing a response and trying it out, so that what is learned in one place can be compared with the others.",
    ],
    elements: [
      {
        term: "Formative research",
        body: "Systematic reviews and expert consensus; mapping each setting; focused ethnography; a survey of people who are homeless; and interviews and focus groups with everyone involved.",
      },
      {
        term: "Theory of Change",
        body: "Country teams and their stakeholders agree priorities and map how changes in services could improve people's lives. Draft roadmaps for each country are public.",
      },
      {
        term: "Co-production and piloting",
        body: "Intervention packages are designed with local partners, then piloted and refined for feasibility and acceptability through participatory action research.",
      },
      {
        term: "Guided locally",
        body: "Multisector community advisory groups and local partners steer each site, alongside people with lived experience.",
      },
      {
        term: "Building research capacity",
        body: "Training and research roles for early-career and peer researchers, such as participatory action research training in Addis Ababa in March 2023.",
      },
    ],
  },

  objectivesNote:
    "HOPE is a research programme rather than a single trial, so its objectives are not ranked as primary and secondary.",
  objectives: [
    {
      title: "Build the partnership",
      measures: [
        {
          name: "A working partnership across the three countries",
          detail: "Including lived experience representatives and community advisory groups.",
        },
      ],
    },
    {
      title: "Gather global evidence and agree on priorities",
      measures: [{ name: "Systematic reviews" }, { name: "Expert consensus on priority actions" }],
    },
    {
      title: "Learn local needs and valued outcomes",
      measures: [
        {
          name: "Survey of people who are homeless",
          detail: "How many are living with severe mental illness, and which needs they rank highest.",
        },
        { name: "Ethnography" },
        { name: "Interviews and focus groups" },
      ],
    },
    {
      title: "Co-produce and pilot interventions",
      measures: [
        { name: "A Theory of Change and primary outcomes agreed for each setting" },
        { name: "Feasibility and acceptability of the piloted packages" },
      ],
    },
    {
      title: "Strengthen research capacity",
      measures: [
        {
          name: "Training delivered",
          detail: "To researchers, peer researchers and lived experience representatives.",
        },
      ],
    },
  ],

  tracks: [
    {
      id: "programme",
      label: "The consortium",
      population: "People experiencing homelessness and severe mental illness, and those around them, in four settings",
    },
  ],
  timelineHeading: "How the programme has unfolded",
  timelineNote:
    "The original award covered September 2022 to September 2026. An overall completion date has not been confirmed.",
  timeline: [
    {
      kind: "point",
      track: "programme",
      when: "November 2022",
      title: "Award announced",
      detail: "About £3 million from NIHR, announced by King's College London.",
    },
    {
      kind: "point",
      track: "programme",
      when: "March 2023",
      title: "Participatory action research training, Addis Ababa",
    },
    {
      kind: "phase",
      track: "programme",
      when: "After the award",
      title: "Formative research",
      detail: "The survey, ethnography, interviews and focus groups, followed by Theory of Change workshops.",
    },
    {
      kind: "point",
      track: "programme",
      when: "April 2025",
      title: "Programme overview published",
      detail: "In Epidemiology and Psychiatric Sciences.",
    },
    {
      kind: "phase",
      track: "programme",
      when: "2026",
      title: "Piloting begins",
      detail:
        "Co-produced packages are piloted and refined. In Tamale, BasicNeeds-Ghana reports formative work complete and a local plan for outreach, assessment, stabilization and linkage to care.",
    },
  ],

  eligibilityNote:
    "HOPE has several study components, each with its own protocol and criteria. The programme starts from a definition of homelessness that includes sleeping without shelter or in places not meant for living, and adapts it to each setting.",
  eligibility: [
    {
      group: "Focus population",
      criteria: ["People experiencing homelessness and severe mental illness"],
    },
    {
      group: "Stakeholders",
      criteria: [
        "People with lived experience, caregivers, service providers, community members and policymakers in each setting, for interviews and workshops",
      ],
    },
  ],

  publications: [
    {
      slug: "improving-outcomes-for-people-who-are-homeless-and-have-severe-mental",
      note: "Programme overview",
    },
    {
      slug: "programmes-for-people-who-are-homeless-and-have-severe-mental-illness",
      note: "Systematic review",
    },
    {
      slug: "developing-community-based-programme-theories-to-address-unmet-needs-o",
      note: "Realist review protocol",
    },
    {
      slug: "picturing-a-mental-health-journey-experience-of-a-participatory-photov",
    },
    {
      slug: "clarification-of-policy-on-retractions",
    },
    {
      slug: "is-there-a-mental-health-diagnostic-crisis-in-primary-care-current-res",
    },
    {
      slug: "reducing-stigma-and-improving-access-to-care-for-people-with-mental-he",
    },
    {
      slug: "establishing-partnerships-with-people-with-lived-experience-of-mental",
    },
    {
      slug: "understanding-mental-health-stigma-and-discrimination-in-ethiopia-a-qu",
    },
  ],
  publicationsNote:
    "Selected publications. The review brings together programmes elsewhere in low- and middle-income countries; the overview and protocol describe methods and plans. None of them tests HOPE's own packages.",

  /* The summary's selected consortium list, from King's announcement and
     current institutional records. */
  partners: [
    "University of Edinburgh",
    "Addis Ababa University",
    "BasicNeeds-Ghana",
    "University of Ghana",
    "Africa Institute of Mental and Brain Health",
    "King's College London",
    "University of Nottingham",
    "University of Warwick",
    "CBM Global",
    "The George Washington University",
  ],

  resources: [
    { label: "The HOPE consortium", href: "https://www.thehopeproject.net", kind: "site" },
    {
      label: "Draft country roadmaps (Theory of Change)",
      href: "https://www.thehopeproject.net/theory-of-change",
      kind: "site",
    },
    {
      label: "Contact the consortium",
      href: "https://www.thehopeproject.net/contact",
      kind: "site",
    },
    {
      label: "HOPE in Tamale: BasicNeeds-Ghana",
      href: "https://basicneedsghana.org/project/hope-research-project/",
      kind: "site",
    },
    {
      label: "The award announcement (King's College London)",
      href: "https://www.kcl.ac.uk/news/new-nihr-global-health-research-group-on-homelessness-and-severe-mental-illness-in-africa-receives-3-million-funding",
      kind: "site",
    },
  ],

  /* SCAPE-U also works with people with severe mental illness and their
     families in Africa, alongside people with lived experience. */
  relatedSlugs: ["scape-u", "reshape"],
};

/* -------------------------------------------------------------------------- */
/* IDEA                                                                        */
/* -------------------------------------------------------------------------- */

/*
 * From the team's "Project Summary" (Drive
 * `1iXq9BRAFpdHTa1MK2_LDUlIsWEOjYdXQzpHl3HtO7PI`, updated 2026-12-02), which
 * cites each paper behind its figures; every number in `findings` names that
 * paper. Following its notes for the web team: "Selected publications" with
 * no fixed total; fieldwork in Brazil, Nepal, Nigeria and the UK, with Dunedin
 * and the Great Smoky Mountains Study labelled as external validation
 * datasets; MQ Brighter Futures for the original programme and phase-specific
 * awards in the detail; no participant quotes (consent for public use is
 * unconfirmed); IDEA-IMPACT as an active, separately funded phase, with no
 * claim that a prevention intervention works; a phase-specific status; and a
 * cross-link to ALIVE, which uses the IDEA-RS. No contact until the team
 * confirms one (the old page listed Anna Viduani).
 *
 * The ABCD-cohort validation the summary mentions is not listed: it is not a
 * consortium paper and is not in the bibliography.
 */
export const IDEA_DETAIL: ProjectDetail = {
  slug: "idea",
  name: "IDEA",
  expandedName: "Identifying Depression Early in Adolescence",
  tagline:
    "Estimating which adolescents are most likely to develop depression from a few questions about their lives, and asking young people and communities what should follow",
  status: "active",
  statusLabel: "Cohort complete · IDEA-IMPACT active",
  heroImage: IDEA_HERO_IMAGE,
  lede:
    "IDEA is an international consortium working on a simple question with hard consequences: can we tell, early, which young people are on a path towards depression? It built a short risk score from things adolescents can report about their own lives, tested it on four continents, followed a Brazilian cohort for three years to see whether its predictions came true, and asked youth, families, teachers and health workers whether such a score is wanted, and what it would have to lead to.",

  facts: [
    {
      term: "Design",
      detail:
        "Prognostic model development and external validation, a prospective risk-stratified cohort, and qualitative and consensus studies",
    },
    {
      term: "Funder",
      detail:
        "MQ Mental Health Research, Brighter Futures (MQBF/1), for the original programme; linked studies and IDEA-IMPACT are funded separately (below)",
    },
    {
      term: "Leads",
      detail:
        "King's College London and Universidade Federal do Rio Grande do Sul; principal investigators Valeria Mondelli and Christian Kieling",
    },
    {
      term: "GW's role",
      detail:
        "The cross-country qualitative studies and the global Delphi study, and the Nepal risk-score validation with TPO Nepal. In IDEA-IMPACT, GW leads the work on protective factors.",
    },
    { term: "Fieldwork", detail: "Brazil · Nepal · Nigeria · United Kingdom" },
    {
      term: "Validation datasets",
      detail: "Dunedin Study (New Zealand) · Great Smoky Mountains Study (United States) · E-Risk (UK) · Brazilian High-Risk Cohort",
    },
  ],

  figures: [
    { value: "7,720", label: "Adolescents screened", note: "101 public schools, Porto Alegre" },
    { value: "150", label: "In the IDEA-RiSCo cohort", note: "50 low risk, 50 high risk, 50 with depression" },
    { value: "11", label: "Predictors in the original score", note: "Reported by the adolescents themselves" },
    { value: "88%", label: "Retained at year three", note: "IDEA-RiSCo; 96% and 94% in years one and two" },
  ],

  rationale: [
    "Depression often begins in the teenage years, and by the time it is diagnosed much of the damage to schooling, friendships and family life may already be done. If risk could be spotted earlier, support could start earlier too.",
    "IDEA chose to predict from information an adolescent can report about their own life, which any setting can collect, and to check whether a score built in one country still works in very different ones. The result is a research tool, not a diagnosis or a screening recommendation, and it needs validating and calibrating locally before it is used somewhere new.",
  ],

  strategy: {
    heading: "How the consortium works",
    body: [
      "IDEA runs as several connected studies rather than one trial. The risk score is the common thread; around it sit a cohort that tests it over time, research on how communities see early identification, and linked studies of what biology and smartphones might add.",
    ],
    elements: [
      {
        term: "The IDEA Risk Score (IDEA-RS)",
        body: "Built from 11 sociodemographic predictors reported at age 15 by adolescents in Brazil's 1993 Pelotas Birth Cohort, to estimate the risk of depression around 18. It was then tested in the UK, New Zealand, Nepal, Nigeria, the United States and a second Brazilian cohort, using whichever predictors each dataset held (seven in Nepal and Nigeria). A calculator was published in 2026.",
      },
      {
        term: "IDEA-RiSCo",
        body: "Adolescents in Porto Alegre's public schools were screened with the score, and three equal groups recruited: low risk, high risk, and current untreated depression. Each was followed for three years with psychiatric interviews, questionnaires for adolescents and parents, blood samples, brain MRI, sleep and activity monitoring, and smartphone data.",
      },
      {
        term: "Qualitative and consensus work",
        body: "Interviews and focus groups in Brazil, Nepal, Nigeria and the UK explored how people recognise depression and whether predicting it would be useful or welcome. A global Delphi study asked experts which early signs and risk factors are both specific and practical to measure.",
      },
      {
        term: "Linked studies",
        body: "IDEA-FLAME (immune processes and depression; MQ, MQBF/4), BRAIN-IDEA (a US–Brazil brain-imaging collaboration; NIH Fogarty and NIMH, R21MH124072) and IDEA-TECH (smartphone measures, including IDEABot, a WhatsApp mood chatbot; Royal Academy of Engineering, FF/1920/1/61).",
      },
      {
        term: "IDEA-IMPACT",
        body: "The active follow-on, funded by Wellcome (333426/Z/25/Z) and led by Christian Kieling at Hospital Moinhos de Vento. It studies what protects adolescents from depression and works with young people and local partners to link risk identification to practical prevention. No prevention intervention has yet been shown to work.",
      },
    ],
  },

  objectivesNote:
    "IDEA is a programme of several studies, so its objectives are not ranked as primary and secondary.",
  objectives: [
    {
      title: "Build and test the IDEA-RS",
      measures: [
        { name: "Discrimination", detail: "C-statistic or AUC, in each cohort." },
        { name: "Calibration", detail: "In each cohort." },
      ],
    },
    {
      title: "Risk factors and detection across settings",
      measures: [
        {
          name: "Delphi rankings",
          detail: "Of risk factors and early signs, for specificity and ease of measurement.",
        },
        { name: "Themes from interviews and focus groups" },
      ],
    },
    {
      title: "Test the score prospectively (IDEA-RiSCo)",
      measures: [
        {
          abbr: "K-SADS-PL",
          name: "Kiddie Schedule for Affective Disorders and Schizophrenia",
          detail: "New cases of depression over three years, by risk group.",
        },
        { name: "Retention at each annual wave" },
      ],
    },
    {
      title: "Biological and digital markers",
      measures: [
        { name: "Inflammatory cytokines, cortisol and kynurenine pathway metabolites" },
        { name: "Gene expression" },
        { abbr: "fMRI", name: "Amygdala and brain network measures" },
        { name: "Sleep and circadian activity" },
        { name: "Smartphone mood reports", detail: "Through IDEABot." },
        { abbr: "IDEA-BIO-RS", name: "A combined biological risk score" },
      ],
    },
  ],

  tracks: [
    {
      id: "programme",
      label: "The consortium",
      population: "Adolescents in Brazil, Nepal, Nigeria and the UK, and the people around them",
    },
  ],
  timelineHeading: "How the programme has unfolded",
  timelineNote: "From MQ's original award to the Wellcome-funded follow-on.",
  timeline: [
    {
      kind: "phase",
      track: "programme",
      when: "2018–2020",
      title: "MQ-funded consortium work",
    },
    {
      kind: "point",
      track: "programme",
      when: "2019",
      title: "Consortium launched",
      detail: "Introduced in The Lancet Child & Adolescent Health.",
    },
    {
      kind: "point",
      track: "programme",
      when: "2020",
      title: "Qualitative study protocol published",
    },
    {
      kind: "point",
      track: "programme",
      when: "2020–2021",
      title: "Score validated in Nepal and Nigeria; Delphi study published",
    },
    {
      kind: "phase",
      track: "programme",
      when: "Protocol 2021",
      title: "IDEA-RiSCo",
      detail: "School screening and baseline, then three annual follow-ups. The follow-up methods were published in 2023.",
    },
    {
      kind: "phase",
      track: "programme",
      when: "2024–2026",
      title: "Cohort results",
      detail: "Prospective test of the score, biological and neuroimaging analyses, and the IDEA-RS calculator.",
    },
    {
      kind: "phase",
      track: "programme",
      when: "From 2026",
      title: "IDEA-IMPACT",
      detail: "Protective factors, and preventive support designed with young people and local partners.",
    },
  ],

  eligibilityNote: "Full criteria are in the cohort protocol (Kieling et al., 2021).",
  eligibility: [
    {
      group: "IDEA-RiSCo",
      criteria: [
        "Aged 14–16 and attending a public state school in Porto Alegre at screening",
        "Low- and high-risk groups: drawn from the two ends of the IDEA-RS, with no current or past depression",
        "Depression group: a current, untreated major depressive episode",
      ],
    },
    {
      group: "Risk-score validation",
      criteria: ["Adolescents in each existing cohort who were free of depression at baseline"],
    },
  ],

  findingsNote:
    "How well the score has predicted depression in each population, and what the cohort, consensus and qualitative studies found. The score's accuracy varies from place to place, which is why local validation matters.",
  findings: [
    {
      heading: "The original score",
      context: "Pelotas Birth Cohort, Brazil · 2,192 adolescents",
      stats: [
        { value: "0.78", label: "C-statistic, Pelotas" },
        { value: "0.63", label: "Dunedin, New Zealand" },
        { value: "0.59", label: "E-Risk, UK" },
      ],
      takeaway:
        "The score discriminated well where it was built and less well in the two high-income cohorts at first; its calibration improved once differences between the samples were taken into account.",
      source: "identifying-adolescents-at-risk-for-depression-a-prediction-score-perf",
    },
    {
      heading: "Nepal",
      context: "Adolescents affected by conflict · 126 in the final analysis",
      stats: [{ value: "0.73", label: "AUC (0.62–0.83)" }],
      takeaway:
        "Using seven of the original predictors, the score held up reasonably well in Nepal, though the small sample leaves a wide margin of uncertainty.",
      source: "predicting-the-risk-of-depression-among-adolescents-in-nepal-using-a-m",
    },
    {
      heading: "Nigeria",
      context: "School sample, Lagos · 1,928 students",
      stats: [{ value: "0.62", label: "AUC (0.58–0.66)" }],
      takeaway: "Also with seven predictors, discrimination among Lagos students was modest.",
      source: "predicting-the-risk-of-future-depression-among-school-attending-adoles",
    },
    {
      heading: "United States",
      context: "Great Smoky Mountains Study",
      stats: [{ value: "0.63", label: "AUC (0.53–0.74)" }],
      takeaway: "A further external test in an American cohort found modest discrimination.",
      source: "identifying-adolescents-at-risk-for-depression-assessment-of-a-global",
    },
    {
      heading: "A second Brazilian sample",
      context: "Brazilian High-Risk Cohort",
      stats: [{ value: "0.65", label: "AUC, standard external validation" }],
      takeaway: "In an independent cohort from the score's own country, discrimination was again moderate.",
      source: "identifying-depression-early-in-adolescence-assessing-the-performance",
    },
    {
      heading: "Did the predictions come true?",
      context: "IDEA-RiSCo, Porto Alegre · three years of follow-up",
      stats: [
        { value: "14 of 45", label: "High-risk adolescents developed depression" },
        { value: "5 of 43", label: "Low-risk adolescents did" },
        { value: "2.68", label: "Incidence rate ratio (1.05–6.79)" },
      ],
      takeaway:
        "Adolescents the score placed at high risk went on to depression at more than twice the rate of those it placed at low risk, and nearly nine in ten were still in the study after three years.",
      source: "predicting-the-incidence-of-depression-in-adolescence-using-a-sociodem",
    },
    {
      heading: "Adding biology",
      context: "IDEA-RiSCo",
      takeaway:
        "Selected neurobiological measures improved on the score alone in this cohort. That does not yet show they would help elsewhere.",
      source: "combining-neurobiological-markers-and-a-sociodemographic-risk-score-to",
    },
    {
      heading: "The kynurenine pathway",
      context: "IDEA-RiSCo",
      takeaway:
        "Differences in this metabolic pathway were linked both to risk and to depression that persisted, and showed up mainly in girls.",
      source: "sex-specific-alterations-of-the-kynurenine-pathway-in-association-with",
    },
    {
      heading: "What experts agree on",
      context: "Global Delphi study · 21 experts in round one, 17 in rounds two and three",
      stats: [
        { value: "31", label: "Risk factors proposed" },
        { value: "3", label: "Rated specific and easy to measure" },
      ],
      takeaway:
        "The three were a family history of depression, being bullied, and a negative family environment.",
      source: "identifying-risk-factors-and-detection-strategies-for-adolescent-depre",
    },
    {
      heading: "What stands in the way",
      context: "Qualitative · Brazil, Nepal and Nigeria",
      takeaway:
        "Stigma and low recognition of depression were the barriers people named most; parents and teachers were seen as the likeliest sources of early help.",
      source: "barriers-and-facilitators-to-identifying-depression-in-adolescents-a-c",
    },
    {
      heading: "No prediction without prevention",
      context: "Qualitative · four countries",
      takeaway:
        "People were open to risk prediction on conditions: a clear explanation of what the risk means, confidentiality, and affordable, evidence-based prevention for the young people it flags.",
      source: "no-prediction-without-prevention-a-global-qualitative-study-of-attitud",
    },
  ],

  publications: [
    {
      slug: "identifying-adolescents-at-risk-for-depression-a-prediction-score-perf",
      note: "Risk score development",
    },
    {
      slug: "the-identifying-depression-early-in-adolescence-risk-stratified-cohort",
      note: "IDEA-RiSCo protocol",
    },
    {
      slug: "predicting-the-risk-of-depression-among-adolescents-in-nepal-using-a-m",
      note: "Validation, Nepal",
    },
    { slug: "identifying-depression-early-in-adolescence", note: "Consortium launch" },
    {
      slug: "predicting-the-incidence-of-depression-in-adolescence-using-a-sociodem",
      note: "IDEA-RiSCo: prospective test",
    },
    {
      slug: "predicting-the-risk-of-future-depression-among-school-attending-adoles",
      note: "Validation, Nigeria",
    },
    {
      slug: "identifying-adolescents-at-risk-for-depression-assessment-of-a-global",
      note: "Validation, United States",
    },
    {
      slug: "identifying-depression-early-in-adolescence-assessing-the-performance",
      note: "Validation, Brazilian High-Risk Cohort",
    },
    {
      slug: "stratifying-the-risk-of-depression-in-adolescence-the-idea-rs-calculat",
      note: "The IDEA-RS calculator",
    },
    {
      slug: "detection-of-risk-for-depression-among-adolescents-in-diverse-global-s",
      note: "Qualitative study protocol",
    },
    {
      slug: "identifying-risk-factors-and-detection-strategies-for-adolescent-depre",
      note: "Delphi consensus study",
    },
    {
      slug: "barriers-and-facilitators-to-identifying-depression-in-adolescents-a-c",
      note: "Qualitative: Brazil, Nepal, Nigeria",
    },
    {
      slug: "no-prediction-without-prevention-a-global-qualitative-study-of-attitud",
      note: "Qualitative: four countries",
    },
    {
      slug: "adolescent-perspectives-on-depression-as-a-disease-of-loneliness-a-qua",
      note: "Qualitative: Kathmandu",
    },
    {
      slug: "defining-culturally-compelling-mental-health-interventions-a-qualitati",
      note: "Qualitative: Lagos",
    },
    {
      slug: "detection-of-risk-for-future-depression-among-adolescents-stakeholder",
      note: "Qualitative: United Kingdom",
    },
    {
      slug: "prospective-follow-up-of-adolescents-with-and-at-risk-for-depression-p",
      note: "IDEA-RiSCo follow-up methods",
    },
    {
      slug: "combining-neurobiological-markers-and-a-sociodemographic-risk-score-to",
      note: "IDEA-RiSCo: neurobiological markers",
    },
    {
      slug: "sex-specific-alterations-of-the-kynurenine-pathway-in-association-with",
      note: "IDEA-RiSCo: kynurenine pathway",
    },
    {
      slug: "exploring-the-role-of-immune-pathways-in-the-risk-and-development-of-d",
      note: "IDEA-FLAME protocol",
    },
    {
      slug: "assessing-mood-with-the-identifying-depression-early-in-adolescence-ch",
      note: "IDEA-TECH: IDEABot",
    },
    {
      slug: "combining-self-regulation-and-poverty-reduction-to-prevent-depression",
    },
    {
      slug: "exploring-gpt-based-models-for-depression-detection-in-adolescents-usi",
    },
    {
      slug: "what-retrospective-and-dynamic-assessments-tell-us-about-youth-depress",
    },
    {
      slug: "longitudinal-transcriptomic-profiles-associated-with-onset-and-remissi",
    },
    {
      slug: "modeling-variability-in-tdcs-induced-electric-fields-in-depression-age",
    },
    {
      slug: "first-person-pronouns-as-linguistic-markers-of-depression-among-brazil",
    },
    {
      slug: "self-reported-social-media-use-by-adolescents-in-brazil-a-school-based",
    },
    {
      slug: "inflammation-and-immune-system-pathways-as-biological-signatures-of-ad",
    },
    {
      slug: "strengthening-self-regulation-and-reducing-poverty-to-prevent-adolesce",
    },
    {
      slug: "a-magnetic-resonance-imaging-based-morphometric-and-structural-covaria",
    },
    {
      slug: "sleep-disturbances-circadian-activity-and-nocturnal-light-exposure-cha",
    },
    {
      slug: "the-experience-of-receiving-a-diagnosis-of-depression-in-adolescence-a",
    },
    {
      slug: "adolescent-depression-beyond-dsm-definition-a-network-analysis",
    },
    {
      slug: "p-0688-investigating-the-biological-mechanisms-underlying-the-risk-of",
    },
    {
      slug: "investigating-the-biological-mechanisms-underlying-the-risk-of-develop",
    },
    {
      slug: "mind-the-brain-gap-the-worldwide-distribution-of-neuroimaging-research",
    },
    {
      slug: "social-isolation-as-a-core-feature-of-adolescent-depression-a-qualitat",
    },
    {
      slug: "protocol-for-a-systematic-review-of-the-development-of-depression-amon",
    },
    {
      slug: "ethical-considerations-for-conducting-cross-cultural-biological-psychi",
    },
  ],
  publicationsNote:
    "Selected publications: the score and its validations, the cohort, the qualitative and consensus studies, and the linked studies.",

  /* The original consortium, from the summary. IDEA-IMPACT, coordinated by
     Hospital Moinhos de Vento, is listed among the resources instead, as the
     notes ask follow-on partners to be kept separate. */
  partners: [
    "King's College London",
    "Universidade Federal do Rio Grande do Sul",
    "Universidade Federal de Pelotas",
    "Lagos State University College of Medicine",
    "Harvard University",
    "University of California, Davis",
    "Human Sciences Research Council (South Africa)",
    "TPO Nepal",
    "The George Washington University",
  ],

  resources: [
    {
      label: "IDEA at MQ Mental Health Research",
      href: "https://www.mqmentalhealth.org/research/identifying-depression-early-in-adolescence-idea/",
      kind: "site",
    },
    {
      label: "IDEA-IMPACT: Hospital Moinhos de Vento's announcement (Portuguese)",
      href: "https://www.hospitalmoinhos.org.br/institucional/noticias/hospital-moinhos-de-vento-lidera-estudo-internacional-inedito-sobre-prevencao-da-depressao-na-adolescencia-financiado-pelo-wellcome-trust",
      kind: "site",
    },
    {
      label: "IDEA-IMPACT at King's College London",
      href: "https://kclpure.kcl.ac.uk/portal/en/projects/identifying-depression-early-in-adolescence-for-maximizing-preven/",
      kind: "site",
    },
    {
      label: "BRAIN-IDEA: the NIH Fogarty award",
      href: "https://www.fic.nih.gov/Grants/Search/Pages/brain-r21mh124072.aspx",
      kind: "site",
    },
    {
      label: "ALIVE, which uses the IDEA-RS",
      href: "/projects/alive",
      kind: "page",
    },
  ],

  /* ALIVE measures risk with the IDEA-RS (the notes' cross-link). */
  relatedSlugs: ["alive", "unicef-mmapp"],
};

/* -------------------------------------------------------------------------- */
/* SCAPE-U                                                                     */
/* -------------------------------------------------------------------------- */

/*
 * From the team's "Project Summary" (Drive
 * `1WhpQkGGZp7kPJ2OvanLEdWCTQrxDeDCSCfDE9ic6V4Y`, updated 2026-12-02), which
 * cites the published protocol, the ClinicalTrials.gov record and YouBelong
 * Uganda's project page. Following its notes for the web team: status is
 * "Completed"; the protocol is the one SCAPE-U publication; it is described as
 * a feasibility pilot, with the protocol's 36 facilities and the 32 YouBelong
 * Uganda reports both stated as such; the only results shown are the service
 * user recruitment and follow-up counts from the team's April 2026
 * quantitative report (no clinical, implementation, qualitative, safety or
 * economic results, and no internal reports linked); masking is left out; the
 * protocol's and registry's outcome hierarchies are not contrasted (the page
 * follows the protocol's ranks).
 */
export const SCAPE_U_DETAIL: ProjectDetail = {
  slug: "scape-u",
  name: "SCAPE-U",
  expandedName:
    "Strengthening Care in Collaboration with People with Lived Experience of Psychosis in Uganda",
  tagline:
    "Bringing people who have recovered from psychosis into health worker training and family home visits in central Uganda, to see whether a full trial can follow",
  status: "closed",
  statusLabel: "Completed",
  heroImage: SCAPE_U_HERO_IMAGE,
  lede:
    "SCAPE-U asked whether people who have lived through psychosis can help run the care system meant for them. In Kampala and Wakiso, peer facilitators told their own recovery stories while co-leading the training of primary care and community health workers, then visited service users and their families at home. The pilot set this against the usual specialist-led training, to learn whether the approach and the study's procedures hold up well enough for a larger trial.",

  facts: [
    { term: "Design", detail: "Pilot cluster-randomized controlled feasibility trial" },
    { term: "Funder", detail: "Wellcome (223791/Z/21/Z)" },
    {
      term: "Lead",
      detail:
        "YouBelong Uganda; principal investigator Byamah Brian Mutamba, MD, PhD. The George Washington University is the registered sponsor.",
    },
    {
      term: "Location",
      detail: "Kampala and Wakiso districts, central Uganda: public primary care facilities, their communities and service users' homes",
    },
    { term: "Language", detail: "Luganda" },
    { term: "Registration", detail: "NCT05863572" },
  ],

  /* Service users only, from the team's April 2026 quantitative report (v4),
     Figure 1, as the summary's notes direct. */
  figures: [
    { value: "60", label: "Service users enrolled", note: "30 per arm, from 197 screened" },
    { value: "49", label: "Followed up at 8 months", note: "51 at 4 months" },
    { value: "6", label: "Clusters randomized", note: "Three per arm" },
    { value: "32", label: "Primary health facilities", note: "As implemented; the protocol planned 36" },
  ],

  rationale: [
    "Most people with psychosis in Uganda who get care at all get it from a general clinic or a community health worker, not a psychiatrist. What those workers believe about psychosis, and whether they expect people to recover, shapes whether someone is recognized, treated and welcomed back.",
    "Training usually comes from specialists. SCAPE-U puts people who have recovered at the front of the room and on the doorstep instead, on the view that meeting someone who has been through psychosis changes attitudes in a way a lecture cannot, and that families benefit from hearing the same thing at home.",
  ],

  armsLabel: "What the pilot compares",
  arms: [
    {
      name: "Usual implementation",
      body: "Primary care workers take a five-day course in recognising, diagnosing and managing psychosis with the WHO mhGAP Intervention Guide (version 2.0), and community health workers learn to detect and refer. Mental health specialists lead every session.",
    },
    {
      name: "SCAPE-U",
      body: "The same courses, co-facilitated by people with lived experience of psychosis who share PhotoVoice recovery stories. The facilitators then make five home visits to each service user and their family.",
      isIntervention: true,
    },
  ],

  strategy: {
    heading: "How the peer facilitators work",
    body: [
      "Both arms are trained by psychiatrists or psychiatric clinical officers, coordinated by YouBelong Uganda with Butabika National Referral Hospital and the Ministry of Health. What SCAPE-U changes is who else is in the room, and what happens once someone has been diagnosed.",
    ],
    elements: [
      {
        term: "Recovery stories through PhotoVoice",
        body: "Facilitators build their stories from their own photographs, then use them to open a conversation with health workers about what psychosis is and what recovery looks like.",
      },
      {
        term: "Co-led training",
        body: "Facilitators teach alongside the specialists in the mhGAP course for primary care workers and the detect-and-refer training for community health workers.",
      },
      {
        term: "Five home visits",
        body: "After a service user is diagnosed at a participating facility, the same facilitators visit them and their family at home five times.",
      },
      {
        term: "Facilitators who are supported",
        body: "Facilitators are graduates of YouBelong Uganda's YouBelongHOME recovery programme. They receive travel costs rather than a salary, and the YouBelong team supervises both their technique and any emotional, social or financial strain the work brings.",
      },
    ],
  },

  objectives: [
    {
      rank: "primary",
      title: "Feasibility and acceptability of working with people with lived experience",
      measures: [
        {
          name: "Qualitative interviews",
          detail: "With facilitators, health workers, service users and families.",
        },
        { name: "Session delivery records" },
      ],
    },
    {
      rank: "primary",
      title: "Recruitment, retention and contamination",
      measures: [
        { name: "Facilitators", detail: "Half still taking part when PhotoVoice training ends." },
        { name: "Health workers", detail: "60% of each group still in post at 8 months." },
        {
          name: "Home visits",
          detail: "Half of service users and families completing all five.",
        },
        { name: "Contamination", detail: "Under 20% movement between arms during follow-up." },
      ],
    },
    {
      rank: "primary",
      title: "Ethics and safety of the trial procedures",
      measures: [
        { name: "Adverse events" },
        { name: "Acceptability of data collection and trial procedures" },
      ],
    },
    {
      rank: "secondary",
      title: "Change in outcomes for service users and the health system",
      note: "To estimate effect sizes for a future trial, not to test effectiveness.",
      measures: [
        { abbr: "PANSS", name: "Positive and Negative Syndrome Scale" },
        { abbr: "WHOQOL-BREF", name: "WHO Quality of Life, brief version" },
        { abbr: "EQ-5D-5L", name: "EuroQol five-dimension, five-level questionnaire" },
        { name: "Discrimination and Stigma Scale, brief version" },
        { name: "Service user collaboration checklist" },
      ],
    },
    {
      rank: "secondary",
      title: "Cost of the SCAPE-U strategy",
      measures: [
        { name: "Implementation costs" },
        { abbr: "EQ-5D-5L", name: "For the health economic analysis" },
      ],
    },
  ],

  tracks: [
    {
      id: "trial",
      label: "The pilot",
      population: "Service users diagnosed with psychosis at participating facilities, and their families",
    },
  ],
  timelineNote:
    "From approval to completion. Service users are assessed at enrolment and again four and eight months later.",
  timeline: [
    {
      kind: "point",
      track: "trial",
      when: "Before the study",
      title: "Ethics approval",
      detail:
        "Makerere University School of Public Health IRB (SPH-2022-232) and the Uganda National Council for Science and Technology.",
    },
    {
      kind: "point",
      track: "trial",
      when: "18 May 2023",
      title: "Registered on ClinicalTrials.gov",
    },
    {
      kind: "point",
      track: "trial",
      when: "16 January 2024",
      title: "Study starts",
    },
    {
      kind: "phase",
      track: "trial",
      when: "Before the trainings",
      title: "Facilitator preparation",
      detail: "PhotoVoice and preparation for co-facilitating, followed by the mhGAP trainings in both arms.",
    },
    {
      kind: "point",
      track: "trial",
      when: "At enrolment",
      title: "Baseline assessment",
      cohorts: ["Service users", "Family members"],
    },
    {
      kind: "phase",
      track: "trial",
      when: "After diagnosis",
      title: "Home visits",
      detail: "Five sessions with each service user and family, in the SCAPE-U arm.",
    },
    {
      kind: "point",
      track: "trial",
      when: "4 months",
      title: "Follow-up assessment",
    },
    {
      kind: "point",
      track: "trial",
      when: "8 months",
      title: "Final follow-up assessment",
    },
    {
      kind: "point",
      track: "trial",
      when: "13 January 2026",
      title: "Study completed",
    },
    {
      kind: "point",
      track: "trial",
      when: "May 2026",
      title: "Stakeholder dissemination meeting",
      detail: "Held by YouBelong Uganda.",
    },
  ],

  eligibilityNote: "From the published protocol.",
  eligibility: [
    {
      group: "Peer facilitators",
      criteria: [
        "Aged 18 or older, with a primary psychotic disorder confirmed by a psychiatrist or psychiatric clinical officer",
        "A graduate of the YouBelongHOME programme, fluent in Luganda, functioning well day to day in the YouBelong team's judgement, and with a supportive family member",
        "Able to give informed consent",
      ],
    },
    {
      group: "Health workers",
      criteria: [
        "Primary care workers and community health workers working at, or linked to, a participating facility in Kampala or Wakiso",
        "Selected by the facility in-charge",
      ],
    },
    {
      group: "Service users",
      criteria: [
        "Diagnosed with psychosis at a participating facility after the trial's mhGAP training: schizophrenia spectrum and other psychotic disorders (including psychosis from a medical condition or substance use), or bipolar and related disorders",
        "Suitable for outpatient care",
        "Consenting, or with consent from a responsible surrogate when the person cannot consent",
        "Not eligible: needing inpatient care, too unwell for the facility to treat, or with no consent obtainable",
      ],
    },
    {
      group: "Family members",
      criteria: ["A family member or caregiver of an enrolled service user, who consents"],
    },
  ],

  publications: [
    {
      slug: "strengthening-care-in-collaboration-with-people-with-lived-experience",
      note: "Pilot trial protocol",
    },
    {
      slug: "the-photovoice-method-for-collaborating-with-people-with-lived-experie",
    },
  ],

  /* YouBelong Uganda's SCAPE-U project page names these partners. */
  partners: [
    "YouBelong Uganda",
    "The George Washington University",
    "Butabika National Referral Mental Hospital",
    "Uganda Ministry of Health",
    "Makerere University",
    "Liverpool School of Tropical Medicine",
    "University of Nottingham",
  ],

  resources: [
    {
      label: "SCAPE-U at YouBelong Uganda",
      href: "https://youbelongcommunity.org/programs/scape-u/",
      kind: "site",
    },
    {
      label: "Trial registration (NCT05863572)",
      href: "https://clinicaltrials.gov/study/NCT05863572",
      kind: "site",
    },
    {
      label: "The May 2026 dissemination meeting",
      href: "https://youbelongcommunity.org/news/scape-u-dissemination-meeting-highlights-community-led-lived-experience-approaches-to-mental-health-care-in-uganda/",
      kind: "site",
    },
  ],

  /* The summary's contact row; the People strip links his team profile. */
  contact: {
    name: "Sauharda Rai, PhD",
    email: "sauharda@gwu.edu",
  },

  /* RESHAPE runs the same lived-experience and PhotoVoice approach in Nepal;
     HOPE also works with people with severe mental illness in Africa. */
  relatedSlugs: ["reshape", "hope"],
};

/** Every project with a detail record, keyed by slug. */
export const PROJECT_DETAILS: Record<string, ProjectDetail> = {
  [RESHAPE_DETAIL.slug]: RESHAPE_DETAIL,
  [UNICEF_MMAP_DETAIL.slug]: UNICEF_MMAP_DETAIL,
  [EQUIP_PROJECT_DETAIL.slug]: EQUIP_PROJECT_DETAIL,
  [RECOUP_NY_DETAIL.slug]: RECOUP_NY_DETAIL,
  [ALIVE_DETAIL.slug]: ALIVE_DETAIL,
  [RESTORE_DETAIL.slug]: RESTORE_DETAIL,
  [STANDSTRONG_DETAIL.slug]: STANDSTRONG_DETAIL,
  [EQUIP_SU_DETAIL.slug]: EQUIP_SU_DETAIL,
  [HOPE_DETAIL.slug]: HOPE_DETAIL,
  [IDEA_DETAIL.slug]: IDEA_DETAIL,
  [SCAPE_U_DETAIL.slug]: SCAPE_U_DETAIL,
};

/**
 * The slugs that have a detail page, passed to the blocks so a related-project
 * card links only where a route exists. Since 2026-12-02 all eleven projects
 * have one; a project added to the portfolio links once its record exists.
 */
export const PROJECT_DETAIL_SLUGS = Object.keys(PROJECT_DETAILS);

export function getProjectDetail(slug: string): ProjectDetail | undefined {
  return PROJECT_DETAILS[slug];
}
