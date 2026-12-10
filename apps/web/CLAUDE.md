@AGENTS.md

# apps/web — content records

The GW Center's records in `src/content/` feed the page blocks (see `packages/blocks/CLAUDE.md`). Each module's header documents its provenance — read it before editing. The bibliography has the strictest conventions:

## `publications-data.ts` is generated data with hand-maintained conventions

It lives in **`apps/web/src/content/`** (it is the Center's bibliography, not
library code — see `packages/blocks/CLAUDE.md`). It is ~5,990 lines and **395
records** (as of 2026-12-09), merging the Center's
own listing with the *full* OpenAlex records of Brandon A. Kohrt, Sauharda
Rai and Dristy Gurung. Google Scholar has no API and blocks scraping, so OpenAlex is the
substitute — don't reach for Scholar. There is **no generator script in the
repo**: the records were produced by throwaway scripts, so anything added by
hand has to match the existing shape exactly. Five conventions, all of which
fail silently:

- **All three author pulls are unwindowed (2015 onward).** Kohrt was originally
  pulled 2023+ and backfilled. Adding another author means pulling them
  unwindowed too, or the early years quietly become one author's back
  catalogue while the year facet implies a full archive.
- **`slug` is a pure function of `title`**: Unicode-normalise, drop combining
  marks, map every non-alphanumeric run (including en dashes and apostrophes,
  *not* just spaces) to `-`, lowercase, truncate to **70 chars**, strip the
  trailing `-`. An ASCII-fold that *deletes* punctuation instead of mapping it
  reproduces most slugs but silently breaks the handful containing en dashes.
  Verify a change by regenerating all slugs from titles and diffing.
- **`theme` is precedence-ordered keyword matching**, not best-match: maternal →
  stigma → training → measurement → adolescent, falling back to care-delivery.
  Order is load-bearing because titles routinely hit several buckets
  ("stigma reduction *training*"). This order reproduces 96% of the assignments
  that were hand-checked at 119 records; reordering silently reclassifies the
  corpus.
- **Dedupe is by DOI, and the stored value is a full `https://doi.org/…` URL**
  while OpenAlex returns a bare DOI. Comparing the two forms directly matches
  nothing and lets duplicates through — this happened once and added 18. Records
  with no DOI (4 of them) dedupe on a normalised title instead.
- **OpenAlex `type` is filtered, then mapped onto `kind`.** Excluded: preprints
  (published versions are already present), peer-review records, datasets,
  errata, paratext, supplementary materials, conference abstracts. Kept and
  mapped: article/conference-paper → `Article`, review → `Review`,
  book-chapter/reference-entry → `Chapter`, editorial/letter → `Editorial`,
  book → `Book`. OpenAlex venue names need cleaning (`null` for chapters,
  `"Elsevier eBooks"`); resolve the real book title via Crossref rather than
  falling back to `"Unlisted"`.

**`cover` is derived, not stored**: `PUBLICATIONS` is the literal `RECORDS`
mapped through `journalCover()` (`content/publication-covers.ts`), which matches
on `journal` — exact titles plus the BMC, Lancet, Frontiers, Cambridge Prisms
and JAMA families, following the live site's own reuse of those marks. 13 images
are the live /publications page's uploads (originals and crop notes in
`apps/web/assets/gw-site/publications/`); 27 more (2026-10-28) cover every other
venue with 2+ works, and 3 single-work venues were added 2026-11-07, from publisher cover CDNs and PMC mastheads (sources, edits
and the four venues still missing in `apps/web/assets/publication-covers/`).
**Look for a real cover before leaving a venue on the book glyph.** `PublicationCover` (exported from
blocks) renders the cover or, with none, the kit's `publication` (book) glyph on a flat tile — one stand-in for every record, not the theme glyph, which the row already shows; callers
size it with `--publication-cover-size`. A new journal image means a file in
`public/publications/` plus a mapping line, never a field on the records.

Titles never end in a period (APA venues include one), `authors` holds at most
six names with the true total in `authorCount`, and the array is sorted **date
descending** — the page relies on that order. `citations`/`openAccess` are
point-in-time and never re-fetched at runtime.

**A new work never reaches a project on its own.** A project page, and the
featured-publications picker in its dashboard room, draw only on that
project's `publications` list in `project-detail-data.ts` (or
`innovation-detail-data.ts`). After a pull, check each new work against the
portfolio and add it to the right detail record. The RECOUP-NY pilot paper
was missed this way on 2026-12-09.

**Link generously (the user's rule, 2026-12-09):** the slightest mention of a
project in a publication makes it selectable for that project. That means
its name, expanded name or grant number anywhere in the title, abstract,
body, acknowledgements or funding statement, including papers that only
used the project's tool or platform (EQUIP, MMAPP). New links go at the
end of the list, so the record's lead works, which fill the default
featured places, stay put; the rest sit behind the page's disclosure. The
first sweep (2026-12-09) added 124 links from OpenAlex abstracts, Crossref
funder records and PMC full text (reference lists excluded). **Don't trust
OpenAlex's `awards` field:** it credits grants to unrelated works (RESHAPE’s R01MH120649 on an air-pollution study
and an essay on healing). Use the publisher's Crossref
`funder` data or the paper's own text. Grant numbers: RESHAPE R01MH120649
(plus the K01MH104310 "RESHAPE-mh"), RECOUP-NY R01MH127767, StandStrong
R21MH126877, HOPE NIHR134325, IDEA MQBF/1 and R21MH124072 (BRAIN-IDEA),
SCAPE-U Wellcome 223791.

## Project and innovation detail prose: write it, never lift it

The detail records (`project-detail-data.ts`, `innovation-detail-data.ts`) are
built from published papers and from the team's Drive "Project Summary" docs.
**Every prose field (`lede`, `tagline`, `rationale`, `strategy`, `takeaway`,
notes, details) must be the Center's own wording, not text close to a published
work.**

**Where the risk is (the user's rule, 2026-12-02):** a summary doc's own prose
is the team's writing and is safe to work from. Be careful **when a summary
contains copy-pasted abstracts or manuscript text**. Anything drawn from that
material must be rewritten: take the facts and numbers, and write fresh
sentences with their own structure, not a synonym swap of the source. As of
2026-12-02 two summaries carry pasted text: RESHAPE (the trial results
abstract, below its table) and RECOUP-NY (the manuscript abstract and
introduction). UNICEF-MMAPP's and EQUIP's are the team's own writing, as
are the EQUIP-SU, HOPE, IDEA and SCAPE-U summaries (read 2026-12-02); those
four also carry "Notes for the web team" listing what must stay off the
page (internal reports, unconsented quotes, unconfirmed roles and dates),
and each record's comment says how it follows them.

- Allowed verbatim: proper names (instruments, programmes, organisations,
  project names), numbers, and short quotations shown in quotation marks with
  their source on the page.
- Check before shipping: compare each prose string against the source papers
  (abstract plus open-access full text) for runs of shared words. A shared run
  of about 7+ words that is not a name gets rewritten. First run 2026-12-02,
  over the four project pages: three sentences reworded (UNICEF-MMAPP
  rationale, the Belize takeaway, the EQUIP rationale). Full text was only
  available for the RESHAPE protocols and the Nepal paper; the other papers
  were checked against abstracts only.
- **A word-run check is not enough: compare the order of facts too.** The
  RECOUP-NY page (flagged to the team, 2026-12-02) shared only short runs with
  its source, but its lede and "why the study" followed the manuscript's
  introduction fact by fact and paragraph by paragraph. That is close
  paraphrase. Read the source passage beside ours, and give ours its own
  argument and order, not the source's sequence restated.
- Unpublished team material (the RECOUP-NY results-manuscript excerpt) follows
  the same rule: paraphrase it, since it will be published. RECOUP-NY's lede,
  rationale, PM+ description, usual-services arm, case-finding and PSYCHLOPS
  text were rewritten on 2026-12-02 for this reason.
- **Unpublished results may go on a public page when an internal doc
  acknowledges them for the page** (the user's rule, 2026-12-02). RECOUP-NY
  qualifies: its Drive doc introduces the manuscript excerpt as "other details
  that can be included". Without such a note, leave unpublished results off
  and ask. Record the doc in the record's provenance header.

## `news-data.ts` (the News section, served at `/blog`)

The 11 Wix posts, migrated 2026-12-04: Wix slugs kept, text cleaned only mechanically (its header lists what), pull quotes verbatim from the post, stats only where the post states them. Dates are Washington time. **Bylines are team members only** (see `packages/blocks/CLAUDE.md`); the four "Staff Writer" posts are the Center's. Sudhamsu Gautam is in `TEAM` with `unlisted: true` for his post. Images: `public/news/<slug>/` (≤1600px, q70); untouched originals and the shipped/skipped list are in `assets/gw-site/news/`. New stories will come from a dashboard editor after launch — until then, add a record here.

## Workspace records (`dashboard-*.ts`, `equip-training.ts`)

The member workspace's content (see "The member workspace" in the root
`CLAUDE.md`). Each header documents provenance; in short, **nearly all of it is
demo**: storefront prices (no payment is taken), the noticeboard, the EQUIP
Academy lessons, quizzes and role-play transcript (invented, modelled on the
public EQUIP platform, shown with `EQUIP_DEMO_NOTE`), and the handbook outline.
Project rooms are **derived from `PROJECTS`**, so a new project gets a room. Their
summaries are versioned PDFs from `scripts/project-summaries.mjs` (doc IDs and
versions in `project-summaries.json`; a new project's summary doc goes there);
other Drive files are admin-only until a published copy exists. Never put invented copy under a real person's name.
**Every `TEAM` person has an account** (`workspace-demo-accounts.ts`, seeded
into core's mock store by `configureMockWorkspace` in `data-providers.tsx`)
owning their public profile (`profileSlug`), so `/team` shows each person's
approved profile over their record. Tiers follow the team group (core →
staff, Brandon Kohrt → admin, affiliates with a project → partner, students
and alumni → member). The demo sign-ins are Farhana Alam, Laure Experton,
Ruta Rangel and Brandon Kohrt. Profile fields start from `TEAM`; emails are
`demo.gmhlab.org` addresses. Bump `SEED_ID` when the seed changes, or
browsers keep their stored copy.

`workspace-images.ts` lists the workspace's photographs: nine **Unsplash
stock** images (photographer, place and source page for each), shipped from
`public/workspace/` at 1600px. Same rule as the team page's stock photo: never
caption one as anyone at the Center or as a Center project. **The EQUIP
courses use the community set** (Brazil helping skills, Nepal group session,
Nagpur field discussion; the Nepal home visit behind the EQUIP hero) — the
user's choice after a clinical/training set was tried and reverted. With
learning switched off (2026-12-04) those four also back the innovations,
EQUIP and IDEA heroes (`hero-images.ts`). **Spare photos live in
`assets/photo-shelf/`** (unserved, each credited in its README): the reverted
clinical/training set, the RECOUP-NY Drive header and the old Wix
Consultation photo. Shelve a replaced photo there rather than deleting it. No
hardship or "traditional dress" imagery.
Replace them all with the lab's own consented photos when those exist.

**`photo-library.ts` (2026-12-05) lists every image for `/dashboard/photos`**:
heroes, home, news, workspace, EQUIP illustrations, team headshots and the
shelf (imported from `assets/`, not copied to `public/`), each with credit,
licence and the pages using it. It is a read-only `collection` on blocks'
`PhotoLibrary`, behind the demo uploads; its lightbox shows licence and use,
never "Consent recorded". Logos (project marks, the wide index versions,
the unshipped partner logos) and every journal cover are in it too, as
`mark` entries drawn whole on a white tile; covers are derived from
`PUBLICATIONS`. Importing an `assets/` file gives it an unlinked hashed URL
on the deployed site; partner logos still need permission before any public
use. Only the picsum placeholders are left out. A new site image goes in its
own record, then here.
