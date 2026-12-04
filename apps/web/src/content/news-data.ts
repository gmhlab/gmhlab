import type { NewsArticle } from "@gmhlab/blocks";

/**
 * The Center's news: the 11 posts of the old Wix blog
 * (gwglobalmentalhealth.com/post/<slug>), captured 2026-12-04 before the
 * domain moved. Served at `/blog/<slug>` — the old site's address, though
 * every label says "News" — and the Wix slugs are kept, so `/post/<slug>`
 * redirects straight to its story (next.config.ts). Images: `public/news/<slug>/`, originals
 * and what was shipped from each in `assets/gw-site/news/README.md`.
 *
 * **The text is the posts' own**, with mechanical cleanup only:
 *
 *   - Wix line-break artifacts joined (Gurung's post was pasted with hard
 *     line breaks, one paragraph per line).
 *   - Links to the old site's own pages made site paths
 *     (`/projects/reshape`); off-site links unchanged.
 *   - Wix's SEO-style bolding of names and phrases inside running text
 *     dropped; bold kept where it labels a list item.
 *   - Headings: "1.)" numbering made "1.", trailing colons dropped.
 *   - Two typos: "Guatam" (Gautam, his photo caption) and "Brandon Kohrt CUGH
 *     Distinguished Leadership Award" (the award is the CUGH Distinguished
 *     Leadership Award; the name was SEO stuffing).
 *   - The competency post's citation, which Wix had split into six links to
 *     the same DOI, made one citation line.
 *   - Gurung's "LinkedIn: Dristy Gurung" line dropped: it named no URL.
 *   - "Read the full article here." in the magazine post made a link to the
 *     article its own last paragraph links.
 *
 * Added for the new site, none of it new wording:
 *
 *   - `quote` blocks are **pull quotes lifted verbatim** from the same post
 *     (Shigemura's are his own words as the post quotes him).
 *   - `stats` blocks set figures the post states as large numbers (NMHRN's
 *     come from its infographic, which is not served; see the README).
 *   - `dek`s are one-line summaries of the post, written for cards and search
 *     results.
 *   - `category` and `projects` are assigned from each post's subject.
 *   - Dates are the Wix `datePublished` in Washington time.
 *
 * **Bylines are people on the team only** (the user's rule, 2026-12-04). The
 * four "Staff Writer" posts are the Center's own and carry no `author`;
 * Sudhamsu Gautam was added to `team-data.ts` so his post is credited to him.
 */

const img = (slug: string, file: string) => `/news/${slug}/${file}.jpg`;

const RESHAPE = "reshape-study-dissemination-event-conducted-in-nepal";
const NMHRN = "a-heartfelt-thank-you-from-the-nmhrn-webinar-series";
const POSTDOC = "beginning-a-postdoctoral-journey-at-the-centre-for-global-mental-health";
const VISITOR =
  "from-community-to-global-mental-health-experience-of-a-visiting-research-associate";
const SHIGEMURA = "healing-after-disaster-dr-jun-shigemura-on-stigma-in-mental-health";
const STANDSTRONG =
  "how-passive-sensing-technology-is-revolutionizing-mental-health-care-insights-from-the-standstrong";
const BEST = "dr-chynere-best-honored-with-2026-gw-medicine-pillar-award";
const KOHRT_CUGH = "dr-brandon-kohrt-honored-with-cugh-distinguished-leadership-award";
const STIGMA = "5-key-takeaways-to-reduce-mental-health-stigma";
const FEEDBACK = "competency-based-feedback-a-new-approach";
const MAGAZINE =
  "staff-postspublications-closing-the-healing-gap-published-in-gw-research-magazine";

export const NEWS: NewsArticle[] = [
  {
    slug: BEST,
    title: "Dr. Chynere Best Honored with 2026 GW Medicine Pillar Award",
    dek: "One of 16 recipients across GW's School of Medicine and Health Sciences and the Medical Faculty Associates, recognized for her work leading RECOUP-NY.",
    date: "2026-02-09",
    category: "spotlight",
    projects: ["recoup-ny"],
    cover: {
      src: img(BEST, "cover"),
      alt: "The 2026 GW Medicine Pillar Award emblem in gold on navy",
      fit: "contain",
      position: "center 38%",
    },
    // Featured on /blog, the person rather than the emblem.
    feature: {
      src: img(BEST, "portrait"),
      alt: "Dr. Chynere Best",
      position: "center 25%",
    },
    body: [
      {
        type: "paragraph",
        text: "We are thrilled to announce that Dr. Chynere Best, Research Scientist at the GW Center for Global Mental Health, has been selected as a recipient of the prestigious 2026 GW Medicine Pillar Award!",
      },
      {
        type: "image",
        src: img(BEST, "portrait"),
        alt: "Dr. Chynere Best",
        caption: "Dr. Chynere Best",
        size: "portrait",
      },
      {
        type: "paragraph",
        text: "The GW Medicine Pillar Award recognizes faculty and staff at the School of Medicine and Health Sciences (SMHS) and Medical Faculty Associates (MFA) who exemplify the pillars of GW's academic medical enterprise. This year, Dr. Best was nominated by colleagues and selected as one of just **16 award winners** across the entire institution.",
      },
      {
        type: "paragraph",
        text: "Originally from Trinidad and Tobago, Dr. Best serves as the project lead for [RECOUP-NY](/projects/recoup-ny) (Restoring Mental Health Through Community-Based Psychological Services in NYC)—an R01 cluster-randomized clinical trial evaluating the efficacy and implementation of Problem Management Plus, a task-sharing intervention for mild-to-moderate distress delivered by community workers in New York City community-based organizations.",
      },
      {
        type: "quote",
        text: "Bridging the gap between global mental health research and local impact right here in the United States.",
      },
      {
        type: "paragraph",
        text: "Her groundbreaking work on RECOUP-NY exemplifies the Center's commitment to bringing evidence-based mental health interventions to underserved communities, bridging the gap between global mental health research and local impact right here in the United States.",
      },
      { type: "subheading", text: "Award ceremony details" },
      {
        type: "list",
        items: [
          "**Date:** February 11, 2026 at 4:00 PM",
          "**Location:** Grand Ballroom, 3rd Floor, GW University Student Center",
          "**Presented by:** Dean Barbara L. Bass, MD, FACS & MFA CEO Bill Elliott",
        ],
      },
      {
        type: "paragraph",
        text: "Please join us in congratulating Dr. Best on this well-deserved recognition. Her contributions to community mental health research continue to inspire our team and advance the field.",
      },
    ],
  },
  {
    slug: VISITOR,
    title: "From Community to Global Mental Health: Experience of a Visiting Research Associate",
    dek: "A month at the Center, from sharing a community program in Chitwan on day one to a list of what the “P” in psychiatry really stands for.",
    date: "2025-08-05",
    author: "sudhamsu-gautam",
    category: "reflection",
    cover: {
      src: img(VISITOR, "cover"),
      alt: "Dr. Sudhamsu Gautam and the GW Global Mental Health staff around a conference table",
      // Toward the right of the table, where Dr. Gautam sits.
      position: "80% 45%",
    },
    body: [
      {
        type: "paragraph",
        text: "**June 18, 2025** is a day to remember. I walked through the doors of the Center for Global Mental Health Equity for the first time. This wouldn’t have been possible without the invaluable support and guidance of Dr. Sauharda Rai. As an international medical graduate and an aspiring psychiatrist with a deep interest in community psychiatry and medical anthropology, meeting Dr. Kohrt and the incredible team here finally became a dream come true.",
      },
      { type: "heading", text: "Day 1: Connecting the CCMHP to the Center" },
      {
        type: "paragraph",
        text: "On my first day, I shared the community work I did with the Health Foundation Nepal and the Nepal Institute of Mental Health in three different wards (local government) of Chitwan, Nepal. With these two institutions, I lead the Collaborative Community Mental Health Program (CCMHP), a longitudinal implementation study that leveraged ward support. We raised Rs. 9,00,000 and conducted 2,014 home based screenings and counseling over the last two years. Now, neighboring wards are approaching us to integrate CCMHP; this major breakthrough in building community support and partnership came from anthropological insights into the existing local health system, the dynamics of power and politics at the ward level and understanding community representatives and leaders' perspectives in local health care.",
      },
      // The cover again: the hero's text covers him, so the body shows him.
      {
        type: "image",
        src: img(VISITOR, "cover"),
        alt: "Dr. Sudhamsu Gautam, right, presenting the CCMHP to the Center's team around a conference table",
        caption: "Day one: Dr. Gautam (right) shares the CCMHP with the Center's team.",
        size: "wide",
      },
      {
        type: "stats",
        heading: "The Collaborative Community Mental Health Program",
        items: [
          { value: 2014, label: "home-based screenings and counseling" },
          { value: 3, label: "wards of Chitwan, Nepal" },
          { value: 2, label: "years running" },
        ],
      },
      { type: "heading", text: "Day 30: Personal reflections on the “P” in psychiatry" },
      {
        type: "quote",
        text: "This month was about understanding the “p” in psychiatry. And no, it's not just about psyche, patients, or prescriptions.",
      },
      {
        type: "paragraph",
        text: "As I sat down to reflect on my first month at the Center, I looked back at my scribbled notes and realized something interesting: this month was about understanding the \"p\" in psychiatry. And no, it's not just about psyche, patients, or prescriptions—it’s about Power, Policy, Politics, Prevalence, Public-Private Partnerships, Perspectives, Pluralism, People, Practices, and most meaningfully, Praxis. The global mental health landscape is dynamic. Policy changes are reshaping how, where, and whether or not mental health care is delivered globally. From the Center, I have learned that localizing community mental health care, by advancing community engagement through public-private partnerships and culturally tailored and validated evidence-based interventions, can put forward sustainable health care in places of need.",
      },
    ],
  },
  {
    slug: NMHRN,
    title: "A Heartfelt Thank You from the Nepal Mental Health Research Network Webinar Series",
    dek: "Thirty-eight webinars, 2,657 registrants and 45 speakers later, the RESHAPE capacity-building series comes to a close. The recordings stay online.",
    date: "2025-07-09",
    author: "ritika-singh",
    category: "event",
    projects: ["reshape"],
    cover: {
      src: img(NMHRN, "cover"),
      alt: "Participants with laptops around a conference table during a Nepal Mental Health Research Network session",
    },
    body: [
      {
        type: "paragraph",
        text: "As we mark the conclusion of the Nepal Mental Health Research Series (July 2021–March 2025), we extend our sincere gratitude to every participant, speaker, and supporter who made this journey meaningful. This webinar series was conducted by TPO Nepal in close coordination with the Center for Global Mental Health Equity, George Washington University as part of the capacity-building initiative of the [RESHAPE](/projects/reshape) project. The series aimed to build the capacity of early and mid-career mental and behavioral health researchers through sessions led by a diverse group of professionals working on global mental health, offering skill-building, shared experiences, and insights for future directions.",
      },
      {
        type: "stats",
        heading: "The series in review, July 2021–March 2025",
        items: [
          { value: 38, label: "webinars" },
          { value: 2657, label: "registered participants" },
          { value: 45, label: "speakers, 30 of them Nepali experts" },
          { value: 68.5, suffix: "%", decimals: 1, label: "of participants women" },
          { value: 39.3, suffix: "%", decimals: 1, label: "identify as people with lived experience" },
          { value: 78, suffix: "%", label: "found it useful to their work" },
        ],
      },
      {
        type: "paragraph",
        text: "Over the course of 38 webinars, the series brought together 2,657 registered participants, with 68.5% women and 39.3% identifying as people with lived experience. 65% of our attendees had worked in the sector of mental health for less than a year, highlighting our role in nurturing early-career professionals.",
      },
      {
        type: "paragraph",
        text: "A special note of gratitude to our 45 speakers, including 28 women and 30 Nepali experts, who generously shared their time, insights, and professional expertise with us. These speakers represented diverse disciplines, ranging from psychology, psychiatry, public health, anthropology, and social work, and included voices from both grassroots service delivery and global mental health leadership.",
      },
      {
        type: "image",
        src: img(NMHRN, "session"),
        alt: "A network session in a conference room, attendees at long tables facing a presentation screen",
        size: "wide",
      },
      {
        type: "paragraph",
        text: "Additionally, feedback showed that 78% of participants found the information useful or very useful to their work, and 71.5% discovered new or very new content, affirming the series' value in bridging research, practice, and lived experience.",
      },
      {
        type: "paragraph",
        text: "While the webinar series has officially concluded, all recordings remain accessible on the [TPO Nepal YouTube channel](https://www.youtube.com/@TPONepal) for continued learning and reflection. We hope that you will continue to utilize the resources available, and keep the momentum going!",
      },
      {
        type: "paragraph",
        text: "Thank you for being part of this collaborative learning space and for your commitment to advancing mental health in Nepal and beyond.",
      },
      {
        type: "paragraph",
        text: "*With gratitude,*\n**The Nepal Mental Health Research Network Team**",
      },
    ],
  },
  {
    slug: SHIGEMURA,
    title: "Healing After Disaster: Dr. Jun Shigemura on Stigma in Mental Health",
    dek: "The first psychiatrist into Fukushima's restricted zone found that what harmed the plant's workers most was not the disaster, but the stigma that followed it.",
    date: "2025-07-03",
    category: "spotlight",
    cover: {
      src: img(SHIGEMURA, "interview"),
      alt: "Illustration of an interview on disaster relief and mental health",
    },
    body: [
      {
        type: "paragraph",
        text: "The physical aftermath after natural disasters often draws public attention. But beneath the destruction, an equally critical crisis unfolds: the silent trauma of survivors and health responders. [Dr. Jun Shigemura](/team#jun-shigemura), a psychiatrist and professor with decades of experience in disaster psychology has dedicated his career to address trends in the trauma healthcare providers face in disaster recovery.",
      },
      // His photo; the post's illustration is the cover.
      {
        type: "image",
        src: img(SHIGEMURA, "cover"),
        alt: "Dr. Jun Shigemura beside the Center for Global Mental Health Equity sign",
        caption: "Dr. Jun Shigemura at the Center.",
        size: "wide",
      },
      {
        type: "paragraph",
        text: "Dr. Shigemura earned his medical degree from Keio University - one of Japan’s top private institutions. Today, he serves as a professor in the Faculty of Health Sciences at Mejiro University and he also holds a position as an adjunct professor at the Uniformed Services University, the medical school for the U.S. Department of Defense. He completed a fellowship at the Uniformed Services University a couple years after the 9/11 terrorist attacks. Seeing the psychological effects of the attacks in members of his community was one of the factors that sparked his interest in disaster psychiatry.",
      },
      {
        type: "quote",
        text: "I was the first psychiatrist to enter the restricted area of the disaster zone.",
        attribution: "Dr. Jun Shigemura",
      },
      {
        type: "paragraph",
        text: "Dr. Shigemura’s research in the 2011 Great East Japan disaster, which developed from an earthquake, to a tsunami, and later, a Fukushima nuclear plant disaster, is truly astounding. Plant workers risked their lives to prevent the meltdown as hundreds of thousands of residents had to evacuate immediately. “I was the first psychiatrist to enter the restricted area of the disaster zone,” Dr. Shigemura recalled. “My role was to assess the mental health of the 2000 onsite workers.”",
      },
      {
        type: "paragraph",
        text: "What he found was quite surprising: although the workers had a horrific experience witnessing an earthquake, tsunami, and a nuclear power plant explosion, the major risk factor for their PTSD was the stigma that followed. “The public was very angry about the accident. People had to project their anger to the visible enemy, which was the Electric Power Company,” Dr. Shigemura explains. “So, the workers were risking their lives in order to save other people, but they were being criticized, and that became the major key factor for their adverse mental health.”",
      },
      {
        type: "quote",
        text: "The workers were risking their lives in order to save other people, but they were being criticized, and that became the major key factor for their adverse mental health.",
        attribution: "Dr. Jun Shigemura",
      },
      {
        type: "paragraph",
        text: "Dr. Shigemura’s findings were later published in [JAMA](https://doi.org/10.1001/jama.2012.9699) and some of his other work has been published in the [British Journal of Psychiatry](https://doi.org/10.1192/bjp.2022.2). Seeing how stigma and disaster response intersect in Japan, Dr. Shigemura hopes to work with the Center to expand his understanding of how they interact at the global level. We are excited to have such an accomplished researcher guide us!",
      },
    ],
  },
  {
    slug: RESHAPE,
    title: "RESHAPE Study Dissemination Event Conducted in Nepal",
    dek: "With the third and final wave complete, the RESHAPE trial shared its first findings with health officials, health workers and people with lived experience in Pokhara.",
    date: "2025-06-02",
    author: "ritika-singh",
    category: "event",
    projects: ["reshape"],
    cover: {
      src: img(RESHAPE, "cover"),
      alt: "Group photo of participants at the RESHAPE dissemination event in Pokhara, Nepal",
      position: "center 45%",
    },
    body: [
      // The cover again, whole: the hero's text covers half the group.
      {
        type: "image",
        src: img(RESHAPE, "cover"),
        alt: "Group photo of participants at the RESHAPE dissemination event in Pokhara, Nepal",
        caption: "Participants at the RESHAPE dissemination event in Pokhara, March 21, 2025.",
        size: "wide",
      },
      {
        type: "paragraph",
        text: "On March 21, 2025, the Reducing Stigma among Healthcare Providers ([RESHAPE](/projects/reshape)) study held a dissemination event in Pokhara Metropolitan City, Gandaki Province, Nepal, to share initial findings with key mental health stakeholders. The RESHAPE study is a cluster randomized trial looking at addressing health worker’s stigma in primary health settings to improve quality of care in collaboration with People With Lived Experience of mental health conditions (PWLE). The study was implemented in three waves by training primary health workers across 78 health facilities at Syangja, Parbat/Kaski district and Pokhara metropolitan city of Western Nepal. This event marked the completion of all field activities for the third and final wave.",
      },
      {
        type: "stats",
        items: [
          { value: 78, label: "health facilities" },
          { value: 3, label: "waves of training, all now complete" },
        ],
      },
      {
        type: "image",
        src: img(RESHAPE, "presentation"),
        alt: "A speaker presents to a seated audience at the RESHAPE event in Nepal",
        size: "wide",
      },
      {
        type: "paragraph",
        text: "Participants included public health officers, the provincial mental health focal person, government officials, public health inspectors, primary health care workers, non-profit staff, collaborators, and individuals with lived experience of mental health conditions. The event started with trained health workers and PWLE involved in the study sharing their perspectives on providing and receiving mental health care, highlighting the importance of sustainable community support and economic opportunities for those in recovery.",
      },
      {
        type: "paragraph",
        text: "Then [Dr Kamal Gautam](/team#kamal-gautam), Executive Director of TPO Nepal, presented the study’s preliminary findings and Mani Neupane, Implementation Coordinator of RESHAPE discussed implementation challenges and enablers, and based on the study provided recommendations to government and non-government representatives to promote a comprehensive approach to community-based mental health care. A key challenge identified was the shortage of human resources in health facilities and poor coordination between local and provincial governments, resulting in resource constraints.",
      },
      {
        type: "paragraph",
        text: "The event concluded with an active discussion. Government stakeholders shared ongoing initiatives, including mental health gap action program (mhGAP) training for health workers, quantification workshops for medication and logistics, and the development of mental health strategies at the local government level.",
      },
    ],
  },
  {
    slug: POSTDOC,
    title: "Beginning a Postdoctoral Journey at the GW Center for Global Mental Health",
    dek: "Dristy Gurung joins the Center as a Postdoctoral Associate, bringing her work on structural stigma in health systems from King’s College London and TPO Nepal.",
    date: "2025-04-03",
    author: "dristy-gurung",
    category: "announcement",
    projects: ["reshape", "equip-su"],
    cover: {
      src: img(POSTDOC, "cover"),
      alt: "Illustration of a woman presenting to colleagues before a globe",
    },
    body: [
      {
        type: "paragraph",
        text: "I am delighted to join the incredible team at the Centre for Global Mental Health Equity at George Washington University, under the mentorship of Dr. Brandon Kohrt, as a Postdoctoral Associate. This marks an exciting new chapter in my professional journey, building on my experience of implementing and evaluating global mental health programs in Nepal through the Center’s partner organization ([TPO-Nepal](https://www.tponepal.org/)), particularly focused on innovative and collaborative approaches of involving people with lived experiences of mental health conditions in reducing stigma, and improving access to mental health services in low-resourced settings. The Reducing Stigma Among Healthcare Providers ([RESHAPE](/projects/reshape)) and Ensuring Quality in Psychosocial and Mental Healthcare with Service Users ([EQUIP-SU](/projects/equip-su)) projects are examples of initiatives where I have collaborated with the Centre as a co-investigator.",
      },
      {
        type: "paragraph",
        text: "At the Centre, I will lead independent research initiatives focused on managing community participatory research and contributing to the development and implementation of research projects aimed at strengthening the mental health system, reducing stigma, and building capacity in low- and middle-income countries (LMICs). This opportunity follows my PhD work at King’s College London, where I explored the understanding and measurement of structural stigma and discrimination in the health system. This resulted in the development of a Framework for Comprehensive Understanding of Structural stigma in Mental Healthcare Systems (FOCUS-MHS) ([see published paper here](https://doi.org/10.1371/journal.pone.0316999)), which was then piloted in Nepal to assess the feasibility and applicability of the framework and its implementation strategy ([see published paper here](https://doi.org/10.1111/hex.70170)).",
      },
      {
        type: "paragraph",
        text: "I am eager to bring these insights into my postdoctoral role and look forward to learning from and collaborating with colleagues from within and outside the centre, who are interested in global mental health, health systems, and implementation science research.",
      },
      {
        type: "paragraph",
        text: "Stay tuned for updates from my work within the Centre, and feel free to reach out!\n**Email:** [dgurung28@gwu.edu](mailto:dgurung28@gwu.edu)",
      },
    ],
  },
  {
    slug: KOHRT_CUGH,
    title: "Dr. Brandon Kohrt Honored with CUGH Distinguished Leadership Award for Global Mental Health",
    dek: "The Center’s director received the Consortium of Universities for Global Health’s Distinguished Leadership Award at CUGH 2025 in Atlanta.",
    date: "2025-03-04",
    category: "spotlight",
    cover: {
      src: img(KOHRT_CUGH, "cover"),
      alt: "Dr. Brandon Kohrt speaking at the CUGH 2025 podium in Atlanta, Georgia",
      position: "center 30%",
    },
    body: [
      {
        type: "paragraph",
        text: "We’re thrilled to announce that [Dr. Brandon Kohrt](/team#brandon-kohrt), Director of the GW Center for Global Mental Health, has been honored with the **CUGH Distinguished Leadership Award** for his outstanding contributions to global mental health.",
      },
      {
        type: "paragraph",
        text: "Dr. Kohrt received the award on February 22, 2025, at the Consortium of Universities for Global Health (CUGH) conference in Atlanta, GA. This prestigious recognition highlights his groundbreaking work in advancing mental health equity, implementing innovative interventions, and advocating for policies that improve mental well-being worldwide.",
      },
      {
        type: "quote",
        text: "His dedication to bridging the gap between research and real-world impact has made him a driving force in the field.",
      },
      {
        type: "paragraph",
        text: "As the leader of the GW Center for Global Mental Health, Dr. Kohrt has spearheaded transformative initiatives, from training mental health professionals in underserved communities to developing research-driven solutions that address the global mental health crisis. His dedication to bridging the gap between research and real-world impact has made him a driving force in the field.",
      },
      {
        type: "paragraph",
        text: "Winning the CUGH Distinguished Leadership Award is a testament to his vision, leadership, and unwavering commitment to mental health advocacy. Join us in celebrating this well-deserved achievement!",
      },
    ],
  },
  {
    slug: STANDSTRONG,
    title:
      "How Passive Sensing Technology is Revolutionizing Mental Health Care: Insights from the StandStrong Project",
    dek: "What a smartphone can notice without being asked, and how StandStrong puts it in the hands of lay counselors supporting mothers with depression in Nepal.",
    date: "2024-11-19",
    author: "brandon-kohrt",
    category: "research",
    projects: ["standstrong"],
    cover: {
      src: img(STANDSTRONG, "cover"),
      alt: "Illustration of a mother, father and child holding hands before a range of mountains",
    },
    body: [
      {
        type: "paragraph",
        text: "In recent years, mobile technology has opened up new possibilities for healthcare, with one of the most intriguing advancements being “passive sensing technology.” This powerful tool is already transforming physical health, and now it’s showing promise in mental health care too. The [StandStrong](/projects/standstrong) project, led by researchers in Nepal, is one such initiative utilizing passive sensing to support mothers struggling with depression. By exploring how passive sensing works, how it’s applied in StandStrong, and the benefits and challenges involved, we can get a closer look at how innovative technology is helping to improve mental health care in low-resource settings.",
      },
      { type: "heading", text: "What is passive sensing technology?" },
      {
        type: "paragraph",
        text: "Simply put, passive sensing technology collects data without requiring active effort from the user. This means that everyday devices, like smartphones, can gather information on people’s physical movements, location, sounds, and even sleep patterns. Equipped with various sensors, these devices record data such as physical activity through accelerometers, movement patterns via GPS, and social interactions by detecting the presence of speech through audio sensors. Importantly, passive sensing data collection happens in the background, which is why it’s called “passive.” This non-invasive data-gathering method is helpful for mental health, as it can reveal behavioral patterns and emotional well-being without the need for individuals to remember to record every detail themselves.",
      },
      { type: "heading", text: "The StandStrong project: supporting mothers with depression" },
      {
        type: "paragraph",
        text: "The StandStrong project is an innovative mental health program that uses passive sensing technology to support mothers experiencing depression. Created by a team of international researchers, StandStrong focuses on young mothers in Nepal, a region where mental health resources are often limited. This project is unique because it uses passive sensing data to enhance the work of lay counselors—individuals without extensive mental health training—who provide basic mental health support to these mothers.",
      },
      {
        type: "paragraph",
        text: "Through the StandStrong mobile application, lay counselors can access data from the mother’s smartphone, which monitors key indicators such as physical activity, GPS location, proximity to her child, and social interactions. For example:",
      },
      {
        type: "list",
        items: [
          "**GPS data** creates a “heat map” showing where the mother spends her time, helping counselors understand her activity patterns.",
          "**Proximity data** indicates the time spent close to her baby, a useful measure of mother-child bonding.",
          "**Activity tracking** reveals levels of movement, indicating when the mother may be more active or less active, which can correlate with mood.",
          "**Audio sensing** detects the presence of human speech, giving insights into the mother’s level of social interaction.",
        ],
      },
      {
        type: "paragraph",
        text: "Using this data, counselors can help the mothers set goals to spend more time with their babies, become more physically active, or engage in social activities. This is a significant advantage because these mothers don’t have to remember to self-report their activities—something especially helpful for individuals with depression, who may struggle to track or report daily patterns.",
      },
      {
        type: "quote",
        text: "These mothers don’t have to remember to self-report their activities—something especially helpful for individuals with depression.",
      },
      { type: "heading", text: "Potential benefits of passive sensing in mental healthcare" },
      {
        type: "paragraph",
        text: "The StandStrong project highlights several promising benefits of using passive sensing in mental health care:",
      },
      {
        type: "list",
        items: [
          "**Objective data:** Unlike self-reported information, passive sensing data is objective and collected consistently. This allows counselors to track real changes in behavior over time.",
          "**Increased access:** Passive sensing can support mental health interventions in low-resource areas by enabling non-specialists to provide meaningful support with data-driven insights.",
          "**Continuous monitoring:** The technology enables continuous monitoring outside clinical settings, offering a more comprehensive view of mental health.",
          "**Support between sessions:** For those with limited access to mental health services, passive sensing provides a way to stay connected and receive support outside regular appointments.",
        ],
      },
      {
        type: "paragraph",
        text: "For mothers dealing with depression, these benefits can be life-changing. They can receive support tailored to their needs and find encouragement to reach their goals.",
      },
      { type: "heading", text: "Challenges to ethical and effective use of passive sensing" },
      {
        type: "paragraph",
        text: "While promising, there are several challenges that StandStrong and similar projects must overcome for passive sensing to be both successful and ethical.",
      },
      {
        type: "list",
        items: [
          "**Privacy concerns:** Continuous data collection raises important privacy questions. Participants must feel confident that their information is secure and used responsibly. In StandStrong, both the mothers and their family members were given detailed explanations about the data collected, and consent was sought not only from the mothers but also from family members to respect cultural sensitivities.",
          "**Battery and data usage:** Constantly gathering data, especially audio and GPS data, can drain a phone’s battery and may require cellular data access. For low-resource settings, finding ways to reduce battery strain and data needs is essential.",
          "**Data interpretation:** Passive data alone can only reveal part of the picture. Counselors need training to interpret this data effectively, which StandStrong provides through additional counselor training sessions on using the app. Nonetheless, further research is needed to ensure that data interpretations are accurate and helpful.",
          "**Scalability and accessibility:** While smartphones are common, they are not universally accessible, and the cost can be a barrier. Additionally, non-specialist counselors need both technology and cultural training to integrate the app into their sessions effectively. StandStrong addresses this by using affordable devices and simplifying the app for ease of use.",
          "**Ethical use and psychological impact:** Beyond technical challenges, ethical use is paramount. Participants must feel that the monitoring enhances their care without feeling invasive or triggering additional stress. The StandStrong project navigates this by fostering open communication with participants and ensuring that passive sensing is viewed as a supportive tool rather than a surveillance method.",
        ],
      },
      { type: "heading", text: "Looking forward: the future of passive sensing in mental health" },
      {
        type: "paragraph",
        text: "The StandStrong project is pioneering a new model of mental health care that leverages technology to enhance support for individuals in low-resource settings. As passive sensing technology continues to advance, projects like StandStrong will help refine best practices for its ethical use, training, and application in mental health care. By addressing challenges like privacy, accessibility, and data interpretation, passive sensing can potentially reshape the future of mental health services, making them more accessible and tailored to individual needs around the world.",
      },
      {
        type: "paragraph",
        text: "The StandStrong project demonstrates that with careful implementation, passive sensing can be a powerful ally in supporting mental health and promoting well-being, especially for those who need it most.",
      },
    ],
  },
  {
    slug: STIGMA,
    title: "5 Key Takeaways to Reduce Mental Health Stigma",
    dek: "Five messages from The Lancet Commission on Ending Stigma and Discrimination in Mental Health, from one of its commissioners.",
    date: "2024-11-13",
    author: "brandon-kohrt",
    category: "research",
    cover: {
      src: img(STIGMA, "cover"),
      alt: "Illustration of a diverse community holding hands in a circle, joined by a network of lines",
    },
    body: [
      {
        type: "paragraph",
        text: "Even though I’ve spent 20 years in global mental health and fighting stigma, participating in The Lancet Commission on Ending Stigma and Discrimination in Mental Health was a learning experience and an honor. Working alongside inspiring fellow commissioners, including the Global Mental Health Peer Network, enriched my understanding of the immense challenges and potential solutions to dismantle stigma.",
      },
      {
        type: "paragraph",
        text: "The Lancet Commission aims to end stigma and discrimination against people with mental health conditions, highlighting evidence-based approaches to address this pervasive issue. The Commission calls for a global commitment, centering the voices of people with lived experience, and presenting actionable recommendations for international organizations, governments, healthcare sectors, and communities worldwide.",
      },
      { type: "heading", text: "Five key messages for reducing mental health stigma" },
      { type: "subheading", text: "1. Stigma violates basic human rights" },
      {
        type: "paragraph",
        text: "Stigma and discrimination deny people with mental health conditions their fundamental rights, often resulting in harmful social exclusion, limited healthcare access, and reduced opportunities in education and employment. Recognizing stigma as a violation of human rights is essential to cultivating a more inclusive society.",
      },
      { type: "subheading", text: "2. Social contact is key to reducing stigma" },
      {
        type: "paragraph",
        text: "Evidence from over 200 systematic reviews shows that social contact interventions, adapted to different contexts and cultures, are among the most effective ways to reduce stigma. This approach allows people without lived experience to understand the realities of mental health conditions through meaningful interactions, breaking down stereotypes.",
      },
      { type: "subheading", text: "3. Engaging people with lived experience in program development" },
      {
        type: "paragraph",
        text: "Anti-stigma programs are most effective when they involve people with lived experience (PWLE) in every stage, from development to implementation. This co-production approach ensures that interventions are relevant, impactful, and truly address the needs and challenges PWLE face.",
      },
      { type: "subheading", text: "4. The media's role in both reducing and perpetuating stigma" },
      {
        type: "paragraph",
        text: "Media has a powerful influence on public perceptions. When media follows guidelines for responsible reporting on mental health and suicide, it can play a significant role in reducing stigma. Conversely, when it sensationalizes or misrepresents mental health conditions, it can exacerbate harmful stereotypes.",
      },
      { type: "subheading", text: "5. Ending stigma is a collective responsibility" },
      {
        type: "paragraph",
        text: "Ending stigma isn’t the sole responsibility of mental health advocates; it’s everybody’s business. From policymakers and educators to healthcare providers and community members, everyone has a role in fostering environments that support individuals with mental health conditions.",
      },
      {
        type: "quote",
        text: "Ending stigma isn’t the sole responsibility of mental health advocates; it’s everybody’s business.",
      },
      { type: "heading", text: "Everyone can play a role" },
      {
        type: "paragraph",
        text: "Ending stigma requires a collective commitment. Each one of us can make a difference, whether by challenging stereotypes, supporting inclusive policies, or simply engaging in open, compassionate conversations. Together, we can build a world where people with mental health conditions are empowered, respected, and fully included in society.",
      },
    ],
  },
  {
    slug: FEEDBACK,
    title: "Competency-Based Feedback: A New Approach",
    dek: "Feedback tailored to each trainee’s skills, in a setting where they feel safe to learn: what a recent study means for training non-specialists.",
    date: "2024-10-16",
    author: "brandon-kohrt",
    category: "research",
    projects: ["equip"],
    cover: {
      src: img(FEEDBACK, "cover"),
      alt: "Illustration of mental health workers in conversation among abstract shapes and plants",
    },
    body: [
      {
        type: "paragraph",
        text: "In global mental health care, training non-specialists to deliver psychological interventions is crucial, especially in low-resource settings. A recent study explored a novel approach to this training, focusing on competency-based feedback. This method could revolutionize how mental health care is delivered globally, providing valuable insights for policymakers and practitioners.",
      },
      { type: "heading", text: "Personalized and goal-specific feedback" },
      {
        type: "paragraph",
        text: "The study highlighted the benefits of competency-based feedback, which is tailored to the specific needs of each trainee. This personalized approach helps trainees identify their strengths and weaknesses, allowing them to focus on areas that need improvement. For example, trainees received specific feedback on skills like verbal and non-verbal communication, making the training more effective and relevant.",
      },
      { type: "heading", text: "Creating a comfortable learning environment" },
      {
        type: "paragraph",
        text: "Another innovation from this research is the creation of a comfortable and objective feedback environment. This approach encourages open communication between trainers and trainees, fostering a supportive atmosphere where trainees feel safe to learn and grow. The flexibility in training and supervision also allows for adjustments based on individual progress, making the training process more dynamic and responsive.",
      },
      {
        type: "quote",
        text: "A supportive atmosphere where trainees feel safe to learn and grow.",
      },
      { type: "heading", text: "Relevance for policymakers" },
      {
        type: "paragraph",
        text: "For policymakers, this study underscores the potential of competency-based training to enhance mental health care delivery worldwide. By adopting this approach, countries can standardize training methods while allowing for cultural and contextual adaptations. This flexibility is crucial for implementing effective mental health care systems in diverse settings.",
      },
      { type: "subheading", text: "Citation" },
      {
        type: "paragraph",
        text: "[1] *BJPsych Open*, Volume 10, Issue 4, July 2024, e125. [doi.org/10.1192/bjo.2024.37](https://doi.org/10.1192/bjo.2024.37)",
      },
    ],
  },
  {
    slug: MAGAZINE,
    title: "“Closing the Healing Gap” Published in GW Research Magazine",
    dek: "GW Research Magazine profiles the Center’s work training community members to deliver mental health care, from Nepal to the United States.",
    date: "2024-09-10",
    category: "announcement",
    projects: ["equip"],
    cover: {
      src: img(MAGAZINE, "cover"),
      alt: "The “Closing the Healing Gap” banner from GW Research Magazine: a collage of photographs of Center researchers and communities on gold",
    },
    body: [
      {
        type: "paragraph",
        text: "We are delighted to announce the publication of \"Closing the Healing Gap\" in GW Research Magazine! This insightful article showcases the pioneering work at the GW Center for Global Mental Health Equity, spearheaded by Dr. Brandon Kohrt. His initiatives, deeply inspired by his time in Nepal, emphasize training community members to provide critical mental health support in underserved regions. [Read the full article here.](https://researchmagazine.gwu.edu/closing-healing-gap)",
      },
      { type: "heading", text: "Overview of our mission" },
      {
        type: "paragraph",
        text: "Dr. Kohrt's work is driven by his firsthand experiences in Nepal, where he recognized the urgent need for accessible mental health care in low-resource settings. His initiatives focus on training community members, such as health workers and teachers, to provide vital mental health support.",
      },
      { type: "heading", text: "Innovative tools and approaches" },
      {
        type: "paragraph",
        text: "Central to these efforts is the [EQUIP](/innovations/equip) toolkit, which is designed to reduce stigma and improve access to mental health care on a global scale. This toolkit, along with other related projects, is being implemented both internationally and domestically, demonstrating a comprehensive approach to mental health equity.",
      },
      { type: "heading", text: "Global and local impact" },
      {
        type: "paragraph",
        text: "Our work is not confined to international borders. We are also committed to enhancing mental health care access and reducing stigma in the United States. By equipping local communities with the necessary tools and training, we aim to create a more inclusive and supportive environment for all individuals facing mental health challenges.",
      },
      { type: "heading", text: "Read more" },
      {
        type: "paragraph",
        text: "To learn more about our efforts and the impact we are making, read the full article in GW Research Magazine [here](https://researchmagazine.gwu.edu/closing-healing-gap). We are proud to be at the forefront of this critical work and look forward to continuing our mission to close the healing gap worldwide.",
      },
    ],
  },
];

/** Every news slug, for the routes' static params and the sitemap. */
export const NEWS_SLUGS = NEWS.map((article) => article.slug);
