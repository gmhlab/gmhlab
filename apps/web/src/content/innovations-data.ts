/**
 * The GW Center for Global Mental Health innovations index — the tools,
 * platforms and instrument sets the Center builds and hands to other people,
 * as distinct from the studies in `./projects-data`.
 *
 * The shape these are written against (`Innovation`) lives in `@gmhlab/blocks`.
 *
 * `slug` is the last segment of the detail-page href. Only slugs present in
 * `INNOVATION_DETAIL_SLUGS` (`./innovation-detail-data`) render as links — the
 * other three have no detail record yet, and linking them would ship 404s.
 *
 * ## Publication counts (2026-12-12)
 *
 * Counted from this site's own bibliography; update them with it.
 *
 * - EQUIP, passive sensing and the stigma toolkit take the length of their
 *   project record's `publications` (`EQUIP_PROJECT_DETAIL`,
 *   `STANDSTRONG_DETAIL`, `RESHAPE_DETAIL`), so card and project page agree.
 * - Validated assessment tools has no project, so it was counted by hand: works
 *   in PUBLICATIONS whose main job is to develop, translate, adapt or validate
 *   an instrument that screens people for mental health problems. Left out:
 *   competency ratings (ENACT, GroupACT), stigma, resilience and
 *   quality-of-life scales, risk-prediction models, and trials of case
 *   detection. The 24:
 *   - data-driven-cutoff-selection-for-the-patient-health-questionnaire-9-de
 *   - validation-of-the-nepali-version-of-beck-anxiety-inventory
 *   - comparison-of-patient-health-questionnaire-9-edinburgh-postnatal-depre
 *   - translation-cultural-adaptation-and-validation-of-patient-health-quest
 *   - the-path-forward-emerging-lessons-from-validating-a-multicountry-popul
 *   - cultural-and-contextual-adaptation-of-mental-health-measures-in-kenya
 *   - validation-of-the-kriol-and-belizean-english-adaptation-of-the-revised
 *   - validation-of-the-english-and-swahili-adaptation-of-the-patient-health
 *   - detecting-depression-and-anxiety-among-adolescents-in-south-africa-val
 *   - challenges-in-simultaneous-validation-of-mental-health-screening-tools
 *   - translation-and-adaptation-of-the-revised-children-s-anxiety-and-depre
 *   - measurement-of-mental-health-among-adolescents-at-the-population-level
 *   - external-validation-of-a-shortened-screening-tool-using-individual-par
 *   - proactive-detection-of-people-in-need-of-mental-healthcare-accuracy-of
 *   - accuracy-of-a-proactive-case-detection-tool-for-internalizing-and-exte
 *   - feasibility-of-implementing-a-culturally-adapted-prolonged-grief-disor
 *   - adapting-culturally-appropriate-mental-health-screening-tools-for-use
 *   - validation-of-a-cross-cultural-instrument-for-child-behavior-problems
 *   - improving-detection-of-mental-health-problems-in-community-settings-in
 *   - development-and-cross-cultural-testing-of-the-international-depression
 *   - development-process-of-an-assessment-tool-for-disruptive-behavior-prob
 *   - detection-of-depression-in-low-resource-settings-validation-of-the-pat
 *   - accuracy-of-proactive-case-finding-for-mental-disorders-by-community-i
 *   - scale-properties-of-the-kreyol-distress-idioms-kdi-screener-associatio
 */

import type { Innovation } from "@gmhlab/blocks";

export const INNOVATIONS: Innovation[] = [
  {
    slug: "equip",
    glyph: "competency",
    logo: "/projects/equip.png",
    status: "WHO/UNICEF Partnership",
    statusTone: "info",
    heading: "EQUIP Platform",
    body: "Competency-based training and supervision system for non-specialist mental health providers. Standardizes quality assessment across diverse healthcare settings.",
    reach: "36+ countries",
    publications: "38 publications",
  },
  {
    slug: "passive-sensing",
    glyph: "sensing",
    status: "In Development",
    statusTone: "warning",
    heading: "Passive Sensing Technology",
    body: "Smartphone-based behavioral monitoring that uses GPS, accelerometer, and usage patterns to personalize depression interventions for new mothers.",
    reach: "Nepal",
    publications: "8 publications",
  },
  {
    slug: "validated-assessment-tools",
    glyph: "measurement",
    status: "Active",
    statusTone: "success",
    heading: "Validated Assessment Tools",
    body: "Culturally adapted and psychometrically validated mental health screening instruments (PHQ-9, GAD-7, EPDS) for use in LMIC contexts.",
    reach: "8+ countries",
    publications: "24 publications",
  },
  {
    slug: "reshape-stigma-toolkit",
    glyph: "stigma",
    status: "Active",
    statusTone: "success",
    heading: "RESHAPE Stigma Toolkit",
    body: "Evidence-based interventions combining social contact, education, and skills training to reduce mental health stigma among healthcare providers.",
    reach: "Nepal, Ethiopia, India",
    publications: "43 publications",
  },
];

/** Funders and implementing partners named across the innovation pages. */
export const INNOVATION_PARTNERS = [
  "WHO",
  "UNICEF",
  "NIMH",
  "World Bank",
  "Carter Center",
];

