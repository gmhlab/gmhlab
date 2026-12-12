import type { ReactNode } from "react";
import {
  Badge,
  Card,
  CardGrid,
  ContourGlobe,
  externalLinkProps,
  Flex,
  PhotoBackdrop,
  ResearchGlyph,
  Section,
  Text,
  TextHeading,
  TextLink,
  TextSmall,
  TextStrong,
  TextSubheading,
  TextTitleHero,
  TextTitlePage,
} from "@gmhlab/ui";
import {
  resolvePublicationRefs,
  type Publication,
} from "../publications/publications-types";
import { PublicationCover } from "../publications/publication-cover";
import {
  INNOVATION_PUBLICATION_LIMIT,
  type InnovationDetail,
  type InnovationResult,
  type InnovationStat,
} from "./innovation-detail-types";
import { InnovationResultChart } from "./innovation-chart";
import { Aurora, useLitReveal } from "../shared/lit";
import { Cover } from "../shared/ornaments";
import { PageActions } from "../shared/page-cta";
import { ProjectMark } from "../shared/project-mark";
import { PeopleSection } from "../team/team-page";
import { projectPeople, type Person } from "../team/team-types";
import "./innovation-detail-page.css";

/**
 * An *innovation detail* page: a tool, introduced to the person who might use
 * it.
 *
 * ## Deliberately not a project page
 *
 * A project page is a paper document with navy bands: breadcrumb, hero card,
 * protocol, findings. This one is a single continuous navy page (the root is
 * a `.navy` island, the same in light and dark) with white panels set into
 * it, centred question headings ("How do I use it?"), a jump bar of those
 * questions, and a Buff closing panel. Keep the two apart: don't give this
 * page alternating paper bands or a hero card on a stage.
 *
 * ## One component, driven by records
 *
 * This page **names no innovation**. It renders an `InnovationDetail` record
 * (see `./innovation-detail-types`); adding an innovation is adding a record
 * plus a one-line route wrapper. Every section is conditional on its data,
 * and the jump bar lists only the sections that render.
 *
 * Page content only: the site header and footer belong to the consuming app's
 * layout. Everything this file adds on top of the design system lives in
 * `innovation-detail-page.css`, under `innovation-detail-` classes.
 */

/* -- Shared --------------------------------------------------------------- */

/** "Smith J, Okafor A, Lee M, et al." */
function formatAuthors(publication: Publication): string {
  const shown = publication.authors.slice(0, 3).join(", ");
  const truncated =
    publication.authorCount > Math.min(3, publication.authors.length);
  return truncated ? `${shown}, et al.` : shown;
}

/** "Josephine Akellot, MSc" → "JA". */
function initials(name: string): string {
  const words = name.split(",")[0]!.trim().split(/\s+/);
  return [words[0], words.length > 1 ? words[words.length - 1] : undefined]
    .map((word) => word?.[0] ?? "")
    .join("");
}

/** A section headed by its question, centred, with an anchor. */
function Question({
  id,
  question,
  note,
  children,
}: {
  id: string;
  question: string;
  note?: string;
  children: ReactNode;
}) {
  return (
    <Section id={id} padding="1600" className="innovation-detail-section">
      <Flex container direction="column" alignSecondary="stretch" gap="1200">
        <div className="innovation-detail-question">
          <TextTitlePage>{question}</TextTitlePage>
          {note ? <TextSubheading>{note}</TextSubheading> : null}
        </div>
        {children}
      </Flex>
    </Section>
  );
}

/** Figures as a `<dl>`; the stylesheet puts the value first. */
function Figures({
  stats,
  className,
}: {
  stats: InnovationStat[];
  className: string;
}) {
  return (
    <dl className={className}>
      {stats.map((stat) => (
        <div key={stat.label}>
          <dt>{stat.label}</dt>
          <dd>{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/* -- Hero ----------------------------------------------------------------- */

function Hero({
  detail,
  basePath,
  homeHref,
  indexLabel,
  jumps,
}: {
  detail: InnovationDetail;
  basePath: string;
  homeHref: string;
  indexLabel: string;
  jumps: { id: string; question: string }[];
}) {
  return (
    <header className="innovation-detail-hero">
      {detail.heroImage ? (
        <div className="innovation-detail-hero-photo" aria-hidden>
          <PhotoBackdrop src={detail.heroImage} />
        </div>
      ) : null}
      <div className="innovation-detail-hero-globe" aria-hidden>
        <ContourGlobe centerpiece="none" />
      </div>
      <Aurora />
      <nav aria-label="Breadcrumb" className="innovation-detail-breadcrumb">
        <Flex container alignSecondary="center" gap="200" wrap>
          <TextLink href={homeHref}>Home</TextLink>
          <TextSmall aria-hidden="true">›</TextSmall>
          <TextLink href={basePath}>{indexLabel}</TextLink>
          <TextSmall aria-hidden="true">›</TextSmall>
          <TextSmall>{detail.name}</TextSmall>
        </Flex>
      </nav>
      <div className="innovation-detail-title lit-enter">
        {detail.logo ? <ProjectMark src={detail.logo} size="large" /> : null}
        {detail.badges?.length ? (
          <Flex wrap gap="300" alignPrimary="center">
            {detail.badges.map((badge) => (
              <Badge
                key={badge.label}
                variant={badge.tone}
                className="innovation-detail-badge"
              >
                {badge.label}
              </Badge>
            ))}
          </Flex>
        ) : null}
        <TextTitleHero>{detail.name}</TextTitleHero>
        {detail.tagline ? (
          <p className="innovation-detail-tagline">{detail.tagline}</p>
        ) : null}
        {detail.expandedName ? (
          <TextSubheading>{detail.expandedName}</TextSubheading>
        ) : null}
      </div>
      {jumps.length > 2 ? (
        <nav aria-label="On this page" className="innovation-detail-jumps">
          <ul>
            {jumps.map((jump) => (
              <li key={jump.id}>
                <a href={`#${jump.id}`}>{jump.question}</a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}

/* -- What is it? ---------------------------------------------------------- */

function WhatIsIt({ detail }: { detail: InnovationDetail }) {
  const photos = (detail.photos ?? []).slice(0, 3);
  const hasAside =
    photos.length || detail.glyph || detail.visualCaption || detail.stats?.length;
  return (
    <div className="innovation-detail-intro" data-solo={hasAside ? undefined : ""}>
      <div className="innovation-detail-panel paper">
        {detail.headline ? <TextHeading>{detail.headline}</TextHeading> : null}
        <Text>{detail.summary}</Text>
        {detail.highlights?.length ? (
          <div className="innovation-detail-highlights">
            {detail.highlights.map((highlight, index) => (
              <details key={highlight.heading} open={index === 0}>
                <summary>{highlight.heading}</summary>
                <Text>{highlight.body}</Text>
              </details>
            ))}
          </div>
        ) : null}
        <PageActions actions={detail.actions ?? []} />
      </div>
      {hasAside ? (
        <div className="innovation-detail-aside">
          {photos.length ? (
            <div className="innovation-detail-photos" data-count={photos.length}>
              {photos.map((src) => (
                <img key={src} src={src} alt="" loading="lazy" decoding="async" />
              ))}
            </div>
          ) : detail.glyph || detail.visualCaption ? (
            <figure className="innovation-detail-visual">
              <Cover
                art={
                  detail.glyph
                    ? { kind: "glyph", name: detail.glyph }
                    : { kind: "shape", name: "arch" }
                }
                tone="gold"
                className="innovation-detail-visual-art"
              />
              {detail.visualCaption ? (
                <figcaption>
                  <TextSmall>{detail.visualCaption}</TextSmall>
                </figcaption>
              ) : null}
            </figure>
          ) : null}
          {detail.stats?.length ? (
            <Figures stats={detail.stats} className="innovation-detail-stats" />
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function Partners({ detail }: { detail: InnovationDetail }) {
  if (!detail.partners?.length) return null;
  return (
    <Section padding="800" className="innovation-detail-partners">
      <Flex container direction="column" alignSecondary="center" gap="600">
        {detail.partnersNote ? (
          <TextStrong className="text-align-center">
            {detail.partnersNote}
          </TextStrong>
        ) : null}
        <ul>
          {detail.partners.map((partner) => (
            <li key={partner}>{partner}</li>
          ))}
        </ul>
      </Flex>
    </Section>
  );
}

/* -- How do I use it? ----------------------------------------------------- */

function Steps({ detail }: { detail: InnovationDetail }) {
  return (
    <ol className="innovation-detail-steps">
      {detail.process?.map((step, index) => (
        <li className="innovation-detail-step lit-reveal" key={step.heading}>
          <span className="innovation-detail-step-number" aria-hidden="true">
            {index + 1}
          </span>
          {/* A plain `<img>` with its intrinsic size, rather than the `Image`
              primitive, whose fade-in waits on a load event. */}
          {step.image ? (
            <img
              alt={step.image.alt}
              decoding="async"
              height={720}
              loading="lazy"
              src={step.image.src}
              width={720}
            />
          ) : null}
          <div className="innovation-detail-step-copy">
            <TextHeading>{step.heading}</TextHeading>
            <Text>{step.body}</Text>
          </div>
        </li>
      ))}
    </ol>
  );
}

/* -- What's in it? / Where is it used? ------------------------------------ */

function Components({ detail }: { detail: InnovationDetail }) {
  return (
    <CardGrid type="third" gap="600">
      {detail.components?.map((component) => (
        <Card
          key={component.heading}
          variant="stroke"
          padding="800"
          asset={
            <span className="innovation-detail-icon">
              <ResearchGlyph name={component.glyph} size={40} />
            </span>
          }
        >
          <TextHeading>{component.heading}</TextHeading>
          <Text>{component.body}</Text>
        </Card>
      ))}
    </CardGrid>
  );
}

function Sites({ detail }: { detail: InnovationDetail }) {
  return (
    <ul className="innovation-detail-sites">
      {detail.sites?.map((site) => (
        <li key={site.name}>
          <span aria-hidden="true">{site.flag}</span>
          <div>
            <TextStrong>{site.name}</TextStrong>
            <TextSmall>{site.partner}</TextSmall>
          </div>
        </li>
      ))}
    </ul>
  );
}

/* -- How have we tested it? ----------------------------------------------- */

function Result({
  result,
  publications,
}: {
  result: InnovationResult;
  publications: Publication[];
}) {
  const source = result.source
    ? publications.find((publication) => publication.slug === result.source)
    : undefined;
  const citation = source ? `${source.journal}, ${source.year}` : "";
  return (
    <li className="innovation-detail-result lit-reveal">
      <div className="innovation-detail-result-head">
        <TextStrong elementType="h3">{result.heading}</TextStrong>
        <span className="innovation-detail-result-value">{result.value}</span>
        <TextSmall>{result.note}</TextSmall>
      </div>
      {result.chart ? <InnovationResultChart chart={result.chart} /> : null}
      <div className="innovation-detail-result-foot">
        {result.facts?.length ? (
          <Figures stats={result.facts} className="innovation-detail-facts" />
        ) : null}
        {source ? (
          <TextSmall className="innovation-detail-result-source">
            Source:{" "}
            {source.doi ? (
              <a href={source.doi} {...externalLinkProps(source.doi)}>
                {citation}
              </a>
            ) : (
              citation
            )}
          </TextSmall>
        ) : null}
      </div>
    </li>
  );
}

function Testing({
  detail,
  publications,
}: {
  detail: InnovationDetail;
  publications: Publication[];
}) {
  const { challenge, results, takeaway } = detail.testing ?? {};
  if (!challenge && !results?.length) return null;
  return (
    <div className="innovation-detail-glass innovation-detail-testing">
      {challenge ? (
        <div className="innovation-detail-challenge">
          <span className="innovation-detail-challenge-eyebrow">
            {challenge.eyebrow}
          </span>
          <span className="innovation-detail-challenge-value">
            {challenge.value}
          </span>
          <TextSubheading>{challenge.body}</TextSubheading>
          {challenge.note || challenge.source ? (
            <TextSmall>
              {challenge.note}{" "}
              {challenge.source ? (
                <a
                  href={challenge.source.href}
                  {...externalLinkProps(challenge.source.href)}
                >
                  {challenge.source.label}
                </a>
              ) : null}
            </TextSmall>
          ) : null}
        </div>
      ) : null}
      {results?.length ? (
        <ul className="innovation-detail-results">
          {results.map((result) => (
            <Result
              key={result.heading}
              result={result}
              publications={publications}
            />
          ))}
        </ul>
      ) : null}
      {takeaway ? (
        <Text className="innovation-detail-takeaway">{takeaway}</Text>
      ) : null}
    </div>
  );
}

function Evidence({
  entries,
  note: heading,
  publicationsHref,
}: {
  entries: ReturnType<typeof resolvePublicationRefs>;
  note?: string;
  publicationsHref: string;
}) {
  if (!entries.length) return null;
  return (
    <div className="innovation-detail-evidence">
      <TextHeading>{heading ?? "Key publications"}</TextHeading>
      <ul>
        {entries.map(({ publication, note }) => (
          <li className="innovation-detail-publication" key={publication.slug}>
            <PublicationCover publication={publication} />
            <div>
              {note ? (
                <span className="innovation-detail-publication-note">{note}</span>
              ) : null}
              <TextStrong>
                {publication.doi ? (
                  <a
                    href={publication.doi}
                    {...externalLinkProps(publication.doi)}
                  >
                    {publication.title}
                  </a>
                ) : (
                  publication.title
                )}
              </TextStrong>
              <TextSmall>
                {formatAuthors(publication)} · {publication.journal} ·{" "}
                {publication.year}
              </TextSmall>
            </div>
          </li>
        ))}
      </ul>
      <TextLink href={publicationsHref}>View all publications →</TextLink>
    </div>
  );
}

/* -- Who has used it? ----------------------------------------------------- */

function Story({ detail }: { detail: InnovationDetail }) {
  const story = detail.story;
  if (!story) return null;
  return (
    <div className="innovation-detail-panel innovation-detail-story paper">
      <div className="innovation-detail-story-copy">
        <TextHeading>{story.heading}</TextHeading>
        {story.paragraphs.map((paragraph) => (
          <Text key={paragraph}>{paragraph}</Text>
        ))}
        {story.stats?.length ? (
          <Figures
            stats={story.stats}
            className="innovation-detail-story-stats"
          />
        ) : null}
        {story.source ? (
          <Flex>
            <TextLink href={story.source.href}>{story.source.label}</TextLink>
          </Flex>
        ) : null}
      </div>
      <figure className="innovation-detail-story-person navy">
        {story.photo ? (
          <img src={story.photo} alt={story.name} loading="lazy" />
        ) : (
          <span className="innovation-detail-monogram" aria-hidden="true">
            {initials(story.name)}
          </span>
        )}
        {story.quote ? <blockquote>“{story.quote}”</blockquote> : null}
        <figcaption>
          <TextStrong>{story.name}</TextStrong>
          {story.role ? <TextSmall>{story.role}</TextSmall> : null}
          {story.organization ? (
            <TextSmall className="innovation-detail-story-org">
              {story.organization}
            </TextSmall>
          ) : null}
        </figcaption>
      </figure>
    </div>
  );
}

/* -- What builds on it? --------------------------------------------------- */

function Related({ detail }: { detail: InnovationDetail }) {
  return (
    <CardGrid type="half" gap="600">
      {detail.related?.map((project) => (
        <Card
          className="innovation-detail-related"
          key={project.heading}
          variant="stroke"
          padding="600"
          direction="horizontal"
          asset={
            project.logo ? (
              <ProjectMark src={project.logo} size="large" />
            ) : undefined
          }
          /* The whole card is the target, when there is somewhere to go. */
          interactionProps={
            project.href
              ? { href: project.href, "aria-label": project.heading }
              : undefined
          }
        >
          <TextHeading>{project.heading}</TextHeading>
          <Text>{project.body}</Text>
          {project.href ? (
            <TextSmall className="innovation-detail-more" aria-hidden="true">
              View project →
            </TextSmall>
          ) : null}
        </Card>
      ))}
    </CardGrid>
  );
}

/* -- How do I get it? ----------------------------------------------------- */

function GetIt({ detail }: { detail: InnovationDetail }) {
  return (
    <div className="innovation-detail-panel innovation-detail-resources paper">
      {detail.resourcesHeading || detail.resourcesNote ? (
        <div>
          {detail.resourcesHeading ? (
            <TextHeading>{detail.resourcesHeading}</TextHeading>
          ) : null}
          {detail.resourcesNote ? <Text>{detail.resourcesNote}</Text> : null}
        </div>
      ) : null}
      <ul>
        {detail.resources?.map((resource) => (
          <li key={resource.label}>
            <a href={resource.href} {...externalLinkProps(resource.href)}>
              <span className="innovation-detail-icon">
                <ResearchGlyph name={resource.glyph} size={32} />
              </span>
              <span>
                <TextStrong>{resource.label}</TextStrong>
                {resource.detail ? (
                  <TextSmall>{resource.detail}</TextSmall>
                ) : null}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* -- Page ----------------------------------------------------------------- */

export type InnovationDetailPageProps = {
  detail: InnovationDetail;
  /**
   * The bibliography, for resolving `detail.publications` into real citations.
   * Omit and no publications are listed.
   */
  publications?: Publication[];
  /** Base path the innovations index is mounted at. */
  basePath?: string;
  /** Label for the index in the breadcrumb. */
  indexLabel?: string;
  /** Where the breadcrumb's "Home" points. */
  homeHref?: string;
  /** Where "view all publications" points. */
  publicationsHref?: string;
  /**
   * Everyone on the team page. The page shows those tagged with this
   * innovation's slug; omit and the people section renders nothing.
   */
  people?: Person[];
  /** Where the team page is mounted; each person links to their card there. */
  teamHref?: string;
};

export function InnovationDetailPage({
  detail,
  publications = [],
  basePath = "/innovations",
  indexLabel = "Innovations",
  homeHref = "/",
  publicationsHref = "/publications",
  people = [],
  teamHref = "/team",
}: InnovationDetailPageProps) {
  const root = useLitReveal<HTMLDivElement>();
  /* Capped before resolving: the resolver sorts newest first, and the five
     to keep are the record's first five. */
  const evidence = resolvePublicationRefs(
    detail.publications?.slice(0, INNOVATION_PUBLICATION_LIMIT),
    publications,
  );

  const sections: {
    id: string;
    question: string;
    note?: string;
    show: unknown;
    content: ReactNode;
  }[] = [
    {
      id: "what-is-it",
      question: "What is it?",
      show: true,
      content: <WhatIsIt detail={detail} />,
    },
    {
      id: "how-to-use-it",
      question: "How do I use it?",
      note: detail.processNote,
      show: detail.process?.length,
      content: <Steps detail={detail} />,
    },
    {
      id: "whats-in-it",
      question: "What’s in it?",
      note: detail.componentsNote,
      show: detail.components?.length,
      content: <Components detail={detail} />,
    },
    {
      id: "where-it-is-used",
      question: "Where is it used?",
      note: detail.sitesNote,
      show: detail.sites?.length,
      content: <Sites detail={detail} />,
    },
    {
      id: "how-we-tested-it",
      question: "How have we tested it?",
      note: detail.testingNote,
      show:
        detail.testing?.challenge ||
        detail.testing?.results?.length ||
        evidence.length,
      content: (
        <>
          <Testing detail={detail} publications={publications} />
          <Evidence
            entries={evidence}
            note={detail.publicationsNote}
            publicationsHref={publicationsHref}
          />
        </>
      ),
    },
    {
      id: "who-has-used-it",
      question: "Who has used it?",
      show: detail.story,
      content: <Story detail={detail} />,
    },
    {
      id: "what-builds-on-it",
      question: "What builds on it?",
      note: detail.relatedNote,
      show: detail.related?.length,
      content: <Related detail={detail} />,
    },
    {
      id: "how-to-get-it",
      question: "How do I get it?",
      show: detail.resources?.length,
      content: <GetIt detail={detail} />,
    },
  ];
  const shown = sections.filter((section) => section.show);

  return (
    <div className="innovation-detail-page navy lit-cards" ref={root}>
      <Hero
        basePath={basePath}
        detail={detail}
        homeHref={homeHref}
        indexLabel={indexLabel}
        jumps={shown}
      />
      {shown.map((section) => (
        <div key={section.id}>
          <Question
            id={section.id}
            question={section.question}
            note={section.note}
          >
            {section.content}
          </Question>
          {section.id === "what-is-it" ? <Partners detail={detail} /> : null}
        </div>
      ))}
      <PeopleSection
        people={projectPeople(detail.slug, people)}
        teamHref={teamHref}
      />
      {detail.cta ? (
        <Section padding="1600">
          <Flex container direction="column" alignSecondary="stretch">
            <div className="innovation-detail-closing paper">
              <div>
                <TextTitlePage>{detail.cta.heading}</TextTitlePage>
                {detail.cta.body ? (
                  <TextSubheading>{detail.cta.body}</TextSubheading>
                ) : null}
              </div>
              <PageActions actions={detail.cta.actions ?? []} />
            </div>
          </Flex>
        </Section>
      ) : null}
    </div>
  );
}
