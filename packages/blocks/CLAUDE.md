# CLAUDE.md — packages/blocks

This file provides guidance to Claude Code (claude.ai/code) when working in `packages/blocks`. Repo-wide rules (build order, `dist/` consumption, the fixed brand) are in the root `CLAUDE.md`.

The record-driven page blocks. Their records live in `apps/web/src/content/` (see `apps/web/CLAUDE.md`); `apps/docs/src/fixtures/sample-content.ts` is the synthetic corpus that proves each block is library code.

## The shape every page block shares

These are full GW Center for Global Mental Health pages, rebuilt from the live
site onto the design system. They share one deliberate shape — follow it when
adding a fourth:

- **The content is not in this package.** `@gmhlab/blocks` is published
  publicly, and one organization's portfolio and bibliography are not library
  code. Every page here is a **record-driven renderer**: it takes its records as
  props and names no project, publication or innovation. The records live in
  **`apps/web/src/content/`**. This split is what keeps the package generic —
  it also cut the blocks bundle from 408KB to 161KB.
- **Three files per page**: `<name>-page.tsx`, a co-located `<name>-page.css`,
  and a `<name>-types.ts` holding the *contract* — the record types plus the
  pure helpers that read them (`projectSearchText`, `resolvePublicationRefs`,
  `resolveRelatedProjects`). All are exported from the barrel, so the consuming
  app writes its records against them.
- **Page content only.** No header or footer — the site chrome belongs to
  `apps/web`'s layout (see "The `apps/web` app shell" in the root `CLAUDE.md`).
- **CSS is scoped under a page-level class** (`.projects-page`, …) and uses only
  uniquely-prefixed class names. The deleted `innovations.css` leaked a `*`
  reset and generic names like `.header`/`.btn` into every consumer of
  `@gmhlab/blocks/styles.css`; don't reintroduce that.
- **Links are prop-driven, not hardcoded** — `ProjectsPage` takes a `basePath`
  so the block travels with whatever site mounts it. If you move a route in
  `apps/web`, update the `basePath` passed at the call site.
- **Off-site links open in a new tab; nothing bounces a reader off the site**
  (the user's rule, 2026-12-02). Publication DOIs above all, but also registries,
  funders, partners and CTAs pointing elsewhere. ui's `TextLink` does this
  itself for any absolute `http(s)` href. A raw `<a>` (or a `render={<a …/>}`
  button) must spread ui's `externalLinkProps(href)`, which gives `target="_blank"`
  and `rel="noopener noreferrer"` for external URLs and nothing for internal
  paths. Never write a bare `<a href={x.doi}>`. Check a page by grepping its
  HTML for `href="http` anchors without `_blank`. Internal links (`/projects/…`,
  `?topic=…`, `#…`) navigate in place as usual.
- **Copy defaults to the GW Center's, and is always overridable.** This is a
  deliberate attribution choice (2026-10-18): other teams adopt these blocks,
  and they should see whose work they are building on. Structural labels
  ("Objectives and measures", "How It Works", "Funders & partners") are fixed;
  copy in the Center's voice comes from `shared/gmh-copy.ts` and follows one
  rule — **omit the prop for the Center's wording, pass a value to replace it,
  pass `null` to drop the section.** Index pages take `title`, `subtitle`,
  `cta: PageCta | null` and extras (`partnersSubheading`, `listHeading`,
  `listSubheading`, `centerBadge`); a `ProjectDetail` record's `cta` defaults
  to `gmhProjectDetailCta(detail)` (which adds "Contact the project" when
  `contact` is set). Keep every new copy default in `gmh-copy.ts`, never inline
  in a page, so the Center's voice stays in one auditable place.
  **Never default a factual claim about a dataset**: `PublicationsPage`'s
  `note` (the Kohrt/Rai provenance line) has no default, because it would be
  false over another team's records — `apps/web` passes `PUBLICATIONS_NOTE`.
  Every link must be overridable: a hardcoded GW mailto with no prop once
  lived in the project detail page. No function-valued props: `apps/web`
  route files may become server components, which cannot pass functions to
  the `"use client"` blocks bundle.
- **Faceted filtering convention**: counts for each facet are computed against
  the *other* active facets (never the whole set), and zero-count options are
  rendered `disabled`, so a chip can never advertise a number and land on an
  empty list. The active option stays enabled so a filter is always reversible.
- **Data provenance is documented in each content module's header** (in
  `apps/web/src/content/`), including which fields are derived rather than
  sourced. Read that header before touching the records — it is the spec, and it
  carries detail this file does not repeat.
- **An index page derives nothing at module scope.** Search indexes, facet
  lists and stat strips are `useMemo`d on the records prop, because the corpus
  is no longer a module-level constant. A new derived value goes in a memo keyed
  on the records, never at file scope.

### The project *detail* page is one component driven by records

`projects/project-detail-page.{tsx,css}` renders a `ProjectDetail` record (the
type lives in `project-detail-types.ts`) and **names no project**. Adding a
project detail page is adding a record in `apps/web/src/content/` plus a route
wrapper — never editing the component. `RESHAPE_DETAIL` is the first instance
and the reference to copy.

The same is true of `innovations/innovation-detail-page.{tsx,css}`, which was
converted to this shape at the same time; `EQUIP_DETAIL` is its first record.

The record models a **study protocol** (arms, objectives ranked
primary/secondary with their instruments, a two-track assessment schedule,
eligibility criteria), because that is what these projects actually are. Every
field except the identity block is optional and each section is conditional on
its data, so a platform project with no eligibility criteria renders no
eligibility section rather than an empty heading.

Four things worth knowing before extending it:

- **Publications are slugs into `PUBLICATIONS`, not restated citations.**
  `resolveProjectPublications(detail, publications)` resolves them at render
  time against the bibliography passed in as a prop, so journal, DOI, citation
  count and open-access status come from the real records. The
  per-slug `note` records what a work *is* to the project ("Trial protocol") —
  a relationship the bibliography does not carry. Unknown slugs are dropped,
  so a typo shortens the list rather than breaking a row.
- **Related projects are slugs into `PROJECTS`**, and a card only renders a
  link when its slug is in the `detailSlugs` prop (the app passes
  `PROJECT_DETAIL_SLUGS`). Since 2026-12-02 all eleven projects have a
  detail record; the prop still matters for a project added to the
  portfolio before its record, which would otherwise ship a 404. `InnovationsPage` uses the same
  prop for the same reason.
- **The timeline is chronological across both tracks, not grouped by track.**
  That ordering is the point — it shows patient enrollment opening while
  providers are still being reassessed. Timepoint codes (T0, T1, …) are the
  protocol's own nomenclature; `phase` entries carry no code because nothing is
  measured at them.
- **The desktop timeline must not use `display: contents`** on the entry
  wrapper — sparse grid auto-flow then pushes each card one row below its own
  timepoint chip. The media query documents this inline; keep each entry as its
  own three-column grid.

Two more records exist since 2026-10-28 — `UNICEF_MMAP_DETAIL` (a validation
study) and `EQUIP_PROJECT_DETAIL` (a development programme) — and they changed
the contract in ways that matter for the next one:

- **Timeline tracks are placed by their order in `tracks`, never by `id`.**
  The CSS used to key on RESHAPE's `provider`/`patient` ids, so every other
  record's timeline lost its colours and stacked on one side. One track renders
  as a single left rail. A `point` with no `code` is a dated milestone (a dot);
  never invent T-numbers a source does not use.
- **`Objective.rank` is optional.** Omit it when the source does not rank its
  objectives; the section then stops calling the ranks the protocol's.
- **`findings`** renders published results as a "What it found" brand band,
  each card citing a bibliography slug (`source`, fail-soft like
  `publications`). Only published numbers go here.
- **Three navy bands (2026-12-06): objectives, findings and published work**
  are brand Sections (`.navy` islands, Buff chips with navy ink, opaque
  white-lift cards). Findings and published work meet when both render; the
  stylesheet joins them into one band (`.pd-findings-band + .pd-evidence-band`).
  The closing CTA sits on paper, the ground of the People band above it.
- **Published work features three works**, with the rest behind a "Show all
  N" disclosure. The project's admins choose the three in its dashboard room
  (`featuredPublications` prop, from `ProjectRoomService`, 2026-11-20);
  unchosen places fall back to the first works the record lists, so still
  order each record's `publications` most-important first (protocol /
  development paper). `featuredProjectPublications` is the one rule both the
  page and the room's picker use.
- Section copy that assumed a trial is overridable per record (`armsLabel`,
  `objectivesNote`, `timelineHeading`, `timelineNote`, `eligibilityNote`,
  `findingsNote`).

**`spotlight`** (2026-12-06) highlights one downloadable resource in a panel
straight under the hero (RECOUP-NY: the PM+ Remote Training Manual; RESHAPE:
the PhotoVoice training manual; the PDFs are in `apps/web/public/resources/`).
List the file in `resources` too. With no `ground` it is the brand's Buff
panel; **`ground` is the document's own cover colour** (the user's call: the
panel should look like the file), and the lettering turns black and white.
It is the one place a literal colour is allowed: it lives in the record,
never in blocks CSS, and is only ever the publication's own colour.
`illustration` swaps the book glyph for art cut from the document's cover (a
transparent PNG, bled off the panel's bottom-left corner): RESHAPE's camera
was rendered from the PDF's vector cover at 4x with its yellow keyed out.
`mark` swaps it for the document's own lettering instead (an SVG, no tile):
RECOUP-NY's white "PM+" is Poppins SemiBold, its outlines taken from the
font subset embedded in the manual (OFL), so the site loads no extra font.

`spotlight` also takes **an array** (2026-12-11): two panels side by side
from 1000px (stacked below), each laid out for half the width — copy on top,
the button and facts beside the cover art, which bleeds off the bottom-right
corner (`[data-paired]`). EQUIP uses it for the two WHO–UNICEF publications,
with `kind: "site"`: the buttons ("Download from WHO") open WHO's pages in a
new tab instead of downloading, and the PDFs sit unserved in
`apps/web/assets/who-manuals/` (its README records the art's extraction).
Their `ground`s layer the cover's top rule and an orange glow over its peach.

The EQUIP project page is the research; the platform as a product is the
innovation page (`EQUIP_DETAIL`). They link to each other — keep content on
its own side.

### The innovation detail page looks nothing like a project page (2026-12-12)

The user's call: innovations must read as a different kind of page. A project
page is a paper document with navy bands; `InnovationDetailPage` is **one
continuous navy page** (`.navy` on the root, the same in light and dark), with
white `.paper` panels set into it, centred headings that are the reader's
questions ("What is it?", "How do I use it?", "How have we tested it?", "Who
has used it?", "What builds on it?", "How do I get it?"), a jump bar of those
questions, and a Buff closing panel instead of the lit CTA card. Don't give it
paper bands or a hero card on a stage.

- The questions are fixed in the component; every section is conditional, and
  the jump bar lists only what renders.
- **At most five publications** (`INNOVATION_PUBLICATION_LIMIT`), the record's
  first five; the resolver then shows them newest first. The full list belongs
  to the project page.
- **No map** for now (its placeholder slot and `mapCaption`/`sitesListHeading`
  are gone); `sites` still renders as a plain list.
- `related[].logo` puts each project's mark on its card; the whole card links.
- `testing.results` takes sourced figures only, each with its sample or period
  in `note`. `story` is a real person from a published account, with a
  monogram, never stock, when there is no portrait.
- **A result's `chart` is drawn with Recharts** (`innovation-chart.tsx` →
  lazy `innovation-chart-plot.tsx`). Only that lazy import may reference the
  plot file: a static import puts Recharts (and Redux with it) into every page
  that uses any block. It loads when the chart scrolls into view. Charts plot
  real data only, use Buff then GW Potomac 80% (Buff beside sky is too close
  to tell apart), and always carry the "See the numbers" table, which is also
  what the server HTML and no-JS readers get. `react-is` is a dependency
  because Recharts peers on it.
- `EQUIP_DETAIL`'s header lists which numbers on the older EQUIP page were
  placeholders. Don't copy them back.

On the index, a card with a detail page is one link (`interactionProps`).

A design-system trap this page hit, which fails silently (a second one —
the default border matching the neutral band — was retired by the 2026-10-07
re-skin; the `border-default-secondary` call sites it left are still fine): grid children of a `Flex container` need
`min-width: 0`, since flex items default to `min-width: auto` and let a grid
push the whole page into horizontal scroll.

### The contact page (`contact/`)

`ContactPage` is contact-as-pitch: a care notice (not a care provider; 988
call/text, findahelpline.com, emergency number) pulled up over the hero so
it is read first, one card per `ContactTopic` saying what the Center offers
under that route, then the form on a brand band beside the address and a
direct email. **Never ship it without the care notice** unless the
organization really is a care provider — people in distress land on contact
pages. Its copy default is `GMH_CONTACT_COPY.careNotice`.

- **The form is a slot, not a prop function.** `ContactForm` needs a send
  function, and page blocks take none, so the app wraps it
  (`apps/web/src/components/site-contact-form.tsx`, `useContact().send`) and
  passes the element as `form`. The page shares the topics, chosen route,
  `replyTime` and email with it through an internal context.
- **The chosen route is shared and deep-linkable.** A card's "Write to us
  about this" chooses the route, scrolls to `#contact-form` and focuses the
  chip; `?topic=<id>` does the same on load. `GMH_INNOVATIONS_COPY`'s CTA
  links `/contact?topic=equip#contact-form`. The direct email and the
  failure fallback take the route as their subject (`contactMailto`), and the
  fallback carries the typed message, so a failed send loses nothing.
- **Routing is the service's job.** `ContactInquiry.topic` is the route id;
  which inbox gets which route belongs in the `ContactService`, set in
  `data-providers.tsx`. In `apps/web` that is `siteContactService`
  (`components/site-services.ts`), which POSTs to `app/api/contact`; that
  route emails every route to globalmh@gwu.edu through Resend
  (`src/server/mail.ts`, needs `RESEND_API_KEY` + `MAIL_FROM`). The newsletter
  signup does the same via `app/api/newsletter`. The docs app keeps the mocks
  (`error@example.com` demos the failure state).
- **`replyTime` has no default** — a promise only the inbox owner can make.
  `apps/web/src/content/contact-data.ts`'s header lists what is still
  unconfirmed: the reply time and the Center's exact name. The affiliation is
  settled: the GW **School of Medicine and Health Sciences** (Psychiatry and
  Behavioral Sciences), **not** the Milken Institute School of Public Health —
  the address block, utility bar and footer all say SMHS.

### The team page (`team/`)

`TeamPage` renders `Person` records (`team-types.ts`) in four groups — core,
affiliate, student, alumni — with **one person format**: credentials inline
after the name, `location` meaning *where they are based* (never nationality),
alt text = the name. A person with no `photo` gets an initials monogram; there
is deliberately no fallback image, because the live site's alumni photos were
Wix stock standing in for real people. Bios expand in place (`<details>`),
with selected publications resolved by **exact** `authorNames` match against
the bibliography (surname matching ties people to namesakes — "de Jong" in
`PUBLICATIONS` is Joop, not Ruth). `PeopleSection` + `projectPeople()` give
the project and innovation detail pages their People strip (pass `people` and
`teamHref`), so project ↔ person links run both ways. `team-data.ts`'s header
lists every correction made against the live site and every open question.

### The GW landing page (`home/`)

`HomePage` takes one `HomeContent` record (`home-types.ts`); every section after
`hero`/`stats` is optional and conditional on its record. `apps/web/src/content/home-data.ts`
**derives every figure** (stat band, per-theme publication counts on the cards,
the funder wall) from `PROJECTS`/`PUBLICATIONS` — don't type numbers in. The one
sourced figure (the care-gap field, 24 of 100) carries its WHO citation on the
page. The live site deliberately has **no pull quote**: the reference's quote is
unattributed design copy and must not be put under a real GW role; the docs demo
exercises that section with the synthetic institute. Placeholder photos have
`alt=""` because describing a random picsum scene would be false.

Since 2026-11-08 it is drawn in the lit language (below). Since 2026-11-20 the
hero is a **full-width lit band** (`lit-hero lit-band`, no stage, no card corners
or drop; the user's call), unlike the index heroes, which stay cards on a stage:
`hero.background` in full colour under a navy fade from the
left (`.home-hero.lit-hero-photo` opens the shared fade much further), the
striations behind the copy, and **the GMH mark large on the photo** — ui's
decorative `GmhMark`, its own element in the hero's grid, white ink with only a
tight shadow, centred both ways in its column of `.home-split-hero` (2026-11-20; it
was pushed to the column's end, set high, and shifted out on wide windows). The hero is min clamp(28rem, 58vh, 38rem) tall with 4–6rem
padding (6rem from 1372px), plus the wave's height at the bottom, because the stat band overlaps the
hero's foot up to its gold wave (transparent above the line, its paint on a masked
`::before`) so the photo runs to the wave with no edge showing. Stacked, it heads the
hero and the fade runs top to bottom. A side `hero.image` takes the mark's place.
Rejected, in order: leading with the photo and no mark (the index heroes do that;
the home page keeps the mark); then `ContourGlobe centerpiece="mark"` over a faint
texture, because its built-in clearing paints a halo over the photo and the wash
it needs hides the picture. Don't use that centrepiece over a photo. **The stats are not in
the hero** (2026-11-20, the user's call: the hero carried too much). They are the
pre-lit stat band again, a `Section variant="brand"` under the hero with ui's
`WaveDivider` carved into its top edge, no contour texture, and `StatsCard countUp`
tiles; don't move them back into the hero as glass tiles;
the gap field sits on a glass panel in a lit navy band like the research
lines' (2026-12-05, the user's call; contour texture off, the field is the
picture), so the partner strip is paper between two navy bands; the research lines are `TiltCard` glass
panels with `Cover` art on a lit band (graphics only, or photos only); the
partners are a tight marquee strip right under the stat band (2026-12-05, the
user's call: a strip, not a section; `PartnerStrip`: the eyebrow as a label on
the content edge, a gold hairline, brand-serif names with gold diamonds
drifting off the right, edge fade, pauses on hover, pure CSS; the record's
heading only labels the region and its lede and per-partner `detail` are not
shown; copies `aria-hidden`; a still wrapped list under reduced motion) — `home-data.ts` folds funder abbreviations into
full names (`FUNDER_ALIASES`) so no one appears twice; the CTA is a lit card.
Since 2026-12-05 a research card can take a `scene` (the shared
illustrations, heading set over it), and `apps/web` gives all six themes one. Motion is progressive and
server-safe: the hero rises in through CSS (`lit-enter`), and `useLitReveal`
marks on-screen elements visible *before* enabling the hidden state.
Everything is off under `prefers-reduced-motion`.

**The world map** (`home-map.tsx`, 2026-12-12) is the band under the care-gap
field (moved up from under the research lines on 2026-12-15, the user's call): the projects down the side, the world as a field of dots. `content.map`
is the record; `apps/web`'s sites are in `content/home-map-data.ts`.

- **Every light is a real site.** A site gets a `place` only where the
  project's detail record names one; otherwise it is the country, labelled so.
  Never add a dot for effect. A new project needs its sites added there.
- **The files**: `home-map.tsx` (state, list, card, and the markers and labels
  as DOM), `home-map-engine.ts` (the canvas: dots, waves, lines, camera; no
  React), `home-map-projection.ts` (Equal Earth, so Africa and South Asia are
  true to size) and the generated `home-map-dots.ts` (`pnpm --filter
  @gmhlab/blocks script:world-dots`; three levels of detail). The dots are a
  static import, decoded once by `home-map-land.ts`.
- **The map must be in the server's HTML.** `StillMap` draws the resting world
  and its lights as a 1-path SVG, framed exactly as the engine's camera frames
  it, and the canvas takes over (`data-live` on the band). The first version
  had only the canvas: until hydration, or with any script stalled, the
  section was everything but a map. Check it with JavaScript off.
  Projection and script share a formula.
- **Lines join a project's sites to each other**, never out from Washington.
- **Pointing at the map never moves the camera**; pointing at the list does.
  A press keeps a choice and ends the tour; Escape or "Whole world" clears it.
- The tour's clock is the row's CSS animation (`onAnimationEnd` advances it),
  so pausing is `animation-play-state`. It needs its pause button (WCAG 2.2.2)
  and never starts under reduced motion.
- The canvas loop stops itself when nothing moves. `.home-map-card` has a
  `min-height` per breakpoint sized to the longest tagline, so the tour never
  shifts the page; re-measure if a tagline grows.
- The navy band above dusks into the map's deep navy
  (`.home-gap-band:has(+ .home-map-band)`; the same rule covers
  `.home-focus-band` should the map return under the research lines), so
  there is no seam.

New ui pieces it introduced, all reusable: `TextEyebrow`, `TextBlockquote`, the
`eyebrow` prop on `TextContentHeading`/`TextContentTitle`, `Image treatment="duotone"`
(navy shadows, gold highlights), `Button`/`Badge` `variant="accent"`,
`Section variant="tint"`, the restyled `StatsCard`, and the brand-band gold glow
on every `Section variant="brand"`.

### News (`news/`, 2026-12-04)

`NewsPage` (index: hero with stats, the latest story as a featured lit band, category chips, card grid) and `NewsArticlePage` (photo hero, typed-block body, share, author panel, "More stories"). Records: `NewsArticle` in `news-types.ts`.

- **The body is typed blocks, never HTML** (`paragraph`, `heading` = H2, `subheading` = H3, `quote`, `image` with `size` column/wide/portrait, `list`, `stats`). Inline text knows only `**bold**`, `*italic*`, `[label](href)` and `\n`. The dashboard editor planned after launch writes these same records, so keep the set small and structural.
- **Bylines are team records only.** `author` is a `Person` slug (listed or `unlisted`), never a registered account; omitted means the organisation's own story (`OrganizationAvatar`, `organizationName`). `Person.unlisted` keeps someone off `/team` and out of `projectPeople` but creditable; their byline does not link to /team. `TeamPage` filters unlisted people itself, and its avatar is exported as `PersonAvatar` for these bylines.
- `basePath` defaults to `/news`; `apps/web` passes `/blog`. `feature` (optional) replaces the cover in the index's featured slot only (Dr. Best's headshot over her award emblem). `cover.fit: "contain"` shows lettered artwork whole on navy instead of cropping it.
- Copy defaults: `GMH_NEWS_COPY`. No docs-app demo route yet.

## The lit language (`shared/lit.{tsx,css}`, `shared/ornaments.tsx`, 2026-11-08)

The workspace's look, pulled out of `dashboard/` so the public pages share
it rather than copy it. **One definition, two users**: the dashboard and every
public page block. Every class is `lit-`. **It has no tokens of its own
(2026-12-05)**: every lit navy surface (`.lit-hero`, the brand bands, the
sidebar, the sign-in panel, navy chips and discs) carries `navy` beside its
class, so the colour roles inside are the tokens' navy island — write
`text-on-surface`, `text-tertiary` (Buff), `border-outline-variant`, never a
navy-specific colour. Light and pigment (gradients, aurora, glows, tile
grounds) use the fixed colours, `--gmh-color-fixed-navy`, `-navy-deep`,
`-gold`, `-gold-pale`, and `primary-fixed-dim` for sky. Radius is
`--gmh-shape-corner-extra-large`, the ease `--gmh-motion-easing-emphasized-decelerate`,
the grain ui's `--graphic-grain`. A paper card inside a navy band takes
`paper` (ui `Card` does this itself; `home-focus-card` sets it by hand).
`--lit-i` is not a token: it is the stagger index for `.lit-enter`/`.lit-reveal`.
Don't add a `color-mix` of a literal here; pick the nearest token.

- **Surfaces**: `.lit-canvas` (a page root: fixed brand lights and grain
  behind paper bands), `.lit-hero` (a lit navy card: gradient, grain,
  inset highlight), `Aurora` (`.lit-aurora`, three slow lights),
  `.lit-band` (a full-bleed brand Section with the lit gradient and grain;
  it keeps the band's contour texture unless the page switches it off),
  `Panel` (`.lit-panel`, glass), `TiltCard` (`.lit-tilt`, pointer tilt and
  glare), `ArtTile` (`.lit-art[data-tone]`), `.lit-shine`, `.lit-gold-text`
  (light gold on navy **only**), `.lit-cards` (gives ui `Card`s inside it the
  28px corner, glass shadow and gold hover via `--border-radius`).
- **Photos in a lit hero**: `.lit-hero-photo` turns ui's `PhotoBackdrop` into
  full colour under a navy fade from the left; `.lit-hero-striations` lays
  `ContourGlobe centerpiece="none"` behind the copy, masked out before the
  photo's subject.
- **The stage**: public heroes and CTAs sit on `.lit-stage` — the card inset
  from the viewport edges. `data-ground` is the surface it floats on
  (`neutral` continues into a toolbar band below; `paper`/unset lets the
  canvas through). A neutral ground fades out over the next 6rem (the
  stage's `::after`) so detail pages, which go straight onto paper, show no
  hard edge cutting the card's shadow; skipped before a navy band. A lit hero built on `Section variant="brand"` drops the
  band's `::before` contour texture and takes the lit gradient.
- **Glass stat tiles**: `.lit-stats` > `.lit-stat` (a `<dl>`; `dt` label,
  `dd` value — `order` puts the value first). `PageHeroStats` renders them.
- **Two kinds of motion.** `Stagger`/`Item` (motion variants, hidden state in
  the server HTML) are for the workspace only, which renders after the
  session restores. Public pages use `.lit-enter` (CSS, on load, staggered by
  `--lit-i`) and `useLitReveal` + `.lit-reveal` (scroll, hidden only after
  mount) so server HTML and no-JS readers always see everything.
- **The kit as labelled** lives in `shared/ornaments.tsx` (`Cover`,
  `Ornament`, `PhotoFrame`, `WaveRule`, `FigureRule`, `LessonPath`); its art
  type is `LitArt` (`ModuleArt` aliases it).
- **The aurora screened onto a whole band turns olive** at the hero's
  strength; bands and CTAs run it at 0.3–0.45.
- **Brand Section roles are for navy.** A light card inside a lit band must
  reset `--text-eyebrow-color` / `--text-heading-color` (the home research
  cards do), or the band's light-gold eyebrow lands on near-white.

Where it is applied: `PageHero` (every index page; lit card on a neutral
stage; `ground="paper"` for contact, whose care notice overlaps it),
`PageCtaSection` (a lit card on a stage; `variant` is now the stage's ground,
and `PageActions lit` makes the primary the gold accent with a shine and the
rest glass), the project detail hero (breadcrumb folded
onto the stage; facts and figures as dark glass), the index list bands (`lit-band lit-cards`), and `HomePage`.

## The member workspace (`dashboard/`, 2026-10-31)

The dashboard behind sign-in. It is the one group that **breaks two page-block
rules on purpose**, so know which:

- **It takes callbacks** (`onSave`, `onCheckout`, `onExport`, …). Its routes
  are interactive and always rendered by client wrappers in `apps/web`, so the
  "no function-valued props" rule (which protects server route files) does not
  apply. It is still **hook-free**: no block here imports `@gmhlab/data`. The
  app reads `useAccount`/`useLearning`/… and passes plain values in.
- **It renders its own chrome.** `DashboardShell` (sidebar, top bar, ⌘K
  palette, toaster) and `AuthScreen` are full-height layouts mounted *instead
  of* the site header and footer, in their own route groups.
- **Panels over the page are ui's `Sheet` or `Dialog`, never hand-built**: the
  cart, photo upload and phone menu are sheets; the lightbox and search palette
  are dialogs. They render in a portal, **outside `.dash`**, so `.dash …` rules
  and `--dash-*` variables don't reach them: scope such CSS to the piece itself
  (`.dash-sidebar`).

Everything else holds: records are props (`DashboardModule`, `Course`,
`PracticeScenario`, `ProjectRoom`, `HandbookSection` in `dashboard-types.ts`;
the records are `apps/web/src/content/dashboard-*.ts` and `equip-training.ts`),
copy defaults live in `GMH_DASHBOARD_COPY`, links go through a
`linkComponent` prop (pass `next/link`), and invented content takes a `note`
the page shows (`DemoNote`).

- **Access is core's `canAccess`**, never re-derived here. `unlockHint` only
  phrases a rule for the UI.
- **The home's module grid shows what the account can open, then only the
  next step** (2026-12-05, the user's call: a wall of padlocks reads as
  daunting, and the point is that people use these). `isNextStep` ranks a
  module by the tier that opens it (open → member, project → partner, plan →
  staff, tier → its own) and keeps locked ones one tier up; with `showStore`
  on, buyable plan modules count too. Further-off modules stay in the sidebar
  only, and the hero's "Modules open" has no "/total".
- **The look is the lit language** (above, `shared/lit.css`): lit heroes
  (`.lit-hero` + `Aurora`), grain, art tiles (`.lit-art`), glass panels
  (`.lit-panel`), the sweep (`.lit-shine`), and the shell's canvas
  (`.dash.lit-canvas`). `dashboard.css` keeps only the workspace's own chrome,
  `dash-`-prefixed: sidebar, nav pill, slides, the sign-in panel, skeletons.
  Motion is `motion/react`; `kit.tsx` re-exports the shared `Stagger`/`Item`,
  `TiltCard`, `CountUp`, `Panel`, `ArtTile` and owns `ProgressRing`,
  `Confetti`, `Chip` and its `PageHero`. The shell wraps everything in
  `MotionConfig reducedMotion="user"` and the CSS stops every animation under
  `prefers-reduced-motion`.
- **`.dash` sets `flex: none`.** The app's `<body>` is a 100%-tall flex column,
  and `min-height: 100vh` replaces a flex item's automatic minimum — without it
  the shell shrinks to the viewport, content overflows it, and the sticky
  sidebar scrolls away. The sidebar `aside` also needs `self-start`.
- **Logo overrides target `.logo-gmh > svg`** (where `logo.css` sets the roles,
  and again under `.dark`), with a `.dash` prefix to win on specificity.
- **The graphics kit opens with the logo** (2026-12-05): the crest lockup and
  both drawings of the mark, each in the designer's two colourways (full
  colour on white, reversed on navy), as SVG or a 2400px transparent PNG.
  The colourways are pinned in `dashboard.css` (`.dash-logo-art`), not taken
  from the theme, so a download is the same file in light and dark mode. No
  one-colour versions: the designer hasn't drawn any. The ground switcher
  (paper / navy / gold) paints only the pieces after the logo, so it is not in
  the hero: `GroundBar` heads those sections, sticky under the top bar, and
  scrolls away with the last of them.
- **Big corners need big padding.** The radius classes are the M3 scale, not
  Tailwind's: `rounded-2xl` is 28px and `rounded-3xl` 32px. A box whose text
  starts in a corner at `p-3`/`px-4 py-3` takes `rounded-xl` (16px), or the
  curve cuts in beside the first line; use 2xl and up from `p-5`. Single-line
  fields and rows are fine, their text sits mid-height.
- **Exports bake colour.** `bakeSvg` (graphics kit) inlines computed paint so a
  downloaded SVG looks right outside the page; the slide and signature tools
  read hex from the tokens at runtime (`useTokenColors`). Slides are always
  print — white paper, navy ink — using only the GW pins (navy, gold, light
  gold), which are the same in light and dark. `exportDeckToPptx` takes the
  `pptxgenjs` constructor as an argument, so blocks never depends on it.
- **Signature logos are hosted PNGs.** Mail clients drop SVG and data URLs,
  so `EmailSignatureBuilder`'s `rule-mark` / `mark` / `lockup` / `compact` layouts take
  `images` (paths for the preview) and `assetOrigin` (prefixed in the copied
  HTML). `apps/web` serves `public/email/gmh-{mark,crest}-tile.png` and points
  copies at `SITE_ORIGIN`. **They are the navy and Buff logos on a white
  tile** because dark inboxes recolour text but never images: a navy logo on
  a transparent ground vanishes there, while the tile is unseen on a light
  inbox (the user's choice over a navy tile, which was too heavy on light). Re-render with `pnpm --filter web
  email-logos` if the mark changes, and keep `MARK_RATIO`/`CREST_RATIO` in
  step. The untiled `gmh-{mark,crest}.png` stay served: sent mail and
  signatures installed before 2026-12-12 load them. The preview's "Dark
  inbox" approximates Gmail's recolouring (`darkInboxHtml`). A logo cell's
  `width` is the logo's alone, since mail clients add padding on top. Without `images` only the type-only `rule` layout is offered.
  `website` (`{ href, label }`, no default) closes every layout's contact
  line; `apps/web` passes `SITE_ORIGIN` shown as `SITE_HOST`.
- **The sign-in banner is `ContourGlobe centerpiece="mark"` on flat navy.**
  The mark's clearing is painted in `--graphic-ground`, so the panel must be
  a flat colour (depth comes from a vignette *over* the art). The banner is
  placed in container units (`cqw`/`cqh`, not `%` — `top` would resolve a `%`
  against height) to centre the mark, and its edge fade starts after 85.4%
  of the artwork, where the mark ends. The panel is a navy island, so the
  ink is the island's white `on-surface` in both modes.
- **The kit is used as its file labels it** (`shared/ornaments.tsx`, 2026-10-31; the
  boards are images in `.files/gmh-graphics-kit-v1.html` — render it headless
  to read them). Duotone shapes are **ornaments** (`Ornament`, cropped off a
  corner, behind content) or **cover art** (`Cover`: a shape cropped large off
  the bottom-right, or a glyph big-and-faint behind a crisp one, plus an icon
  badge) — never a small centred icon. Blob, arch, pill and bracket are
  **photo frames** (`PhotoFrame`, through ui's `Duotone`); with no photo
  they show a labelled "Photo to come" placeholder, never a stock stand-in.
  Dividers: `WaveRule` (the wave as a rule, no carve), `FigureRule` (the
  figure band, faded), `LessonPath` (the pathway rule as progress: one node
  per lesson, rings until done). `PageHero` takes `art` as an ornament, or
  `backdrop` for a full-bleed photo (the arch-window `photo` prop was removed
  with the rejected arch-window hero).
- **Wrap the pathway rule to position it.** `.graphic-pathway` sets
  `position: relative` in unlayered CSS, which beats Tailwind's layered
  `absolute` on the same element. On a cover, its gaps take the cover's tone
  (`.lit-art[data-tone] .lit-lesson-path.graphic`), or a bare `.dark` rule
  paints dark gaps on a gold cover.
- **Photographs lead where they exist** (2026-10-31). `Course.image` builds
  the course cover around a full-colour photo under a navy fade (`Cover
  photo`), the glyph moving into the badge. **Module tiles take no
  photographs** — one language per grid, not a mix (the user's call). Since
  2026-12-05 that language is moving to **illustrations** (the graphic
  covers weren't working): `DashboardModule.scene` makes `Cover
  illustration` show a flat, grainy navy-and-Buff scene with the module's
  name set over a navy foot (`caption`). `apps/web` turns them on for every
  module at once (every record sets `scene`); the reference is in
  `apps/web/assets/module-art/`. The scenes are `shared/scenes.tsx`
  (`Scene`), shared with the home research cards, drawn only in the fixed
  palette (`--gmh-ref-gw-*`, mark gold), bottom third kept quiet for the
  caption. `DashboardHome heroPhoto` and
  `PageHero backdrop` lay ui's `PhotoBackdrop` across the whole hero, but
  `.lit-hero-photo` overrides it to **full colour under a navy fade from the
  left** — the kit's duotone plus its wash turned a photo in a navy hero into
  a murky smudge. Over a photo the hero's progress moves into the stats row so
  nothing sits on the people in it. Never use a photo as a small framed inset
  with a widget on top (the abandoned arch-window hero).
- **The home hero: striations behind, the mark as a lockup above the copy.**
  `.lit-hero-striations` lays `ContourGlobe centerpiece="none"` across the
  hero at 0.55, masked out from ~42–64% so the lines never cross the photo's
  people. The GMH mark heads the copy (`.lit-hero-lockup`: simple drawing,
  white ink, soft gold glow, a hairline, then the role chips), read before the
  greeting like a letterhead. Rejected: the mark superimposed on the photo at
  the seam (too busy, out of place) and the detailed drawing at lockup size
  (its coastlines turn to noise).
