# The GMH Figma files

Read this before any Figma work in this repo.

There is no automated Figma → code token pipeline. The MonoFly ingestion
(`script:tokens`, its plugin, `tokens.json`/`styles.json`, the `theme.css`
drift report) was deleted on 2026-10-24 with the `--mfy-*` layer it emitted.
Neither side is automatically authoritative: the Foundations file was first
built *from* the tokens, but a change can start in either place.

To get a file's tokens out by hand, two read-only development plugins
(Plugins → Development → Import plugin from manifest…) show copy-and-paste
text in JSON (lossless) or CSS:

- **`packages/tokens/scripts/figma-copy-variables/`** — every local
  collection, every mode, aliases by name. CSS names come from each
  variable's WEB code syntax, so the output lines up with `--gmh-*`.
- **`packages/tokens/scripts/figma-copy-styles/`** — paint, text, effect and
  grid styles, with bound variables written as `var(--…)`.

`ui.html` is the same file in both; edit both. Each folder also holds its
Figma listing art (`icon.png` 128×128, `thumbnail.png` 1920×1080), rendered
by `packages/tokens/scripts/figma-plugin-art/render.sh` from `art.html` with
headless Chrome. It needs a built `@gmhlab/tokens`, because the colours come
from the tokens CSS. Re-render the art; don't edit the PNGs.

**`packages/tokens/plugin-export/`** holds the plugins' output from GMH -
Foundations (`variables.{json,css}`, `styles.{json,css}`), pasted by hand as
a snapshot so a diff shows what changed in Figma between exports. Nothing
builds from them. To update, re-run the plugins and overwrite the files;
don't edit them.

Their playground file is **`VxtQb7XJJUrasKqRtmnjqy` ("GMH Copy Plugins —
Playground")**, built 2026-11-17 for the Figma listing. It is a small
stand-in, not a library: 46 variables in six collections (Palette, Color
Light/Dark with alias-of-alias chains, Typography, Shape, Size, State), with
GMH values and Web code syntax, plus 14 styles (5 paint, 4 text, 3 effect, 2
grid) bound to them, and one page with run instructions and a sample card in
Light and Dark. Binding a variable to a paint resets that paint's opacity, so
set opacity *after* `setBoundVariableForPaint`; `Scrim/Navy 40` needed exactly
that fix.

## Foundations & UI, combined (2026-12-20)

**`ttXInpexyfzTaZoI4VmCzP` ("Foundations and UI")** ([open](https://www.figma.com/design/ttXInpexyfzTaZoI4VmCzP/Foundations-and-UI))
is the token layer and the `@gmhlab/ui` library in one file, rebuilt from
the code as it stands. It covers everything GMH - Foundations and GMH - UI
held, but on the **navy-island model** the standalone GMH Dashboard
introduced. Blocks is its own file (next section). On 2026-12-20 it was checked
item by item against both old files: every component, variant axis, state,
variable and text style they held is here. The exceptions are axes that
modes replace (`Ground=Paper/Brand`, the logo's `Colorway=Navy/White`) and
the retired `brand-band*` and `navy*` colours. GMH - Foundations and GMH - UI
can be deleted once Blocks, Apps and Dashboard no longer subscribe to them.

- **Variables, 398 in eight collections**: Palette (159, M3 tonal palettes
  plus `gw/*`), Color (87 roles, modes **Light / Dark / Navy**), Typography,
  Shape, Size, State, Motion and Responsive (Mobile / Tablet / Desktop).
  Every variable's WEB code syntax is its `--gmh-*` name. The `fixed/*`
  group is for artwork only. The 17 shadcn aliases from `tailwind.css`
  are under `shadcn/*`, and `utility/text-heading` stands for
  `--text-heading-color`: primary in Light and Dark, on-surface in Navy.
  `utility/focus-ring` is `--global-focus-ring-color` (tertiary), and
  `layout/{container,dialog,tooltip}-max-width` are the `--global-*` widths.
  `brand-band*`, `navy`, `navy-deep` and `mark-gold` do not exist here.
  There are 29 text styles and 5 `Elevation/Level` effect styles:
  - the 15 M3 roles
  - `Code/Medium`
  - 13 `Component/*` styles for the component-specific type: Button (XS/LG),
    Badge, Label, Eyebrow, Blockquote, Emphasis, Stat, Overline, Wordmark,
    Utility, Nav link.
- **Pages**: Cover (the same layout as Blocks': navy, the detailed white
  mark, the Baskerville title, the Wave divider under the mark, a meta line
  ending "Library 1 of 2"), Getting started (the eight rules, the contrast
  traps and a map of the file), then:
  - FOUNDATIONS: Color, Typography, Shape & elevation, Spacing & size,
    State & motion, Brand marks (`GMH Logo`, `GMH Crest`), Icons.
  - UI: Buttons, Badges & labels, Form controls, Menus & overlays (`Sheet`,
    Side = Right/Left/Top/Bottom, and `Sheet overlay` added 2026-12-24),
    Navigation & disclosure, Calendar, Text, Images (`Aspect ratio`, `Duotone`),
    Section & layout, Cards,
    Site chrome (Utility bar, Header Desktop/Mobile, Newsletter signup,
    Footer), Heroes & panels (Hero Default/Brand/Image, Panel, Card grid),
    Graphics kit.

  The variant matrices follow the code's states. Button is Variant ×
  Size (XS/SM/Default/LG) × State (Default/Hover/Focus/Disabled), 112
  variants. Header has five layouts, including the mobile sheet and the
  signed-in row.

  Each page ends with its component in Light, Dark and Navy, as instances
  with the frame's Color mode switched. There are no duplicate Dark frames
  and no navy variants.
- **Copy is the site's own**: taglines from `projects-data.ts`, the footer
  columns and newsletter text from `site-footer.tsx`, and the counts 11
  projects, 17 countries and 395 publications. No invented copy sits under
  a real person's name; the dropdown says "My account". The one photo
  (Images, Panel, the image hero) is the Unsplash `circle-hingoli.jpg` and
  carries no caption.
- **Translucency is never a bound paint's own opacity.** A wash, ring or
  surface mix is a separate layer with layer opacity. Every fading gradient
  in the graphics kit (the brand shapes' ink falloff, the care rings' and
  globe's Buff glows, and the mark's clearing) is a bound solid under a
  black alpha-gradient mask. The clearing was a gradient whose first stop
  alone was bound, and it rendered white on navy until this was fixed.
  Audit for gradients with unbound stops after any import.
- Three traps found while building it. First, cloning a variant drops
  `componentPropertyReferences`, so re-set them on every variant after
  cloning. The other two: calling `resize()` after
  `primaryAxisSizingMode = 'AUTO'` resets the axis to FIXED. That left 15
  type-scale label columns 10px tall and clipped. TEXT nodes also have no
  padding properties: pad their wrapper instead.

## Blocks (2026-12-21)

**`mu8nnK0dzy9m90C5skh3ec` ("Blocks")** ([open](https://www.figma.com/design/mu8nnK0dzy9m90C5skh3ec/Blocks))
is `@gmhlab/blocks` rebuilt from the code as it stands, on the same
navy-island model. It subscribes to Foundations and UI and is built from
that library's instances (Button, Badge, Input, GMH Logo, Research glyph,
Contour globe, Care rings…), with every colour, radius and gap bound to its
variables. It replaces GMH - Blocks and also covers what GMH - Blocks never
held: News and the whole member workspace.

- **Pages**: Cover (GMH - Blocks' cover layout — navy, the detailed white
  mark, Baskerville title — with the kit's Wave divider running under the
  mark), Getting started (what is here, how a page reads, navy
  as a scope, the invented content, using a block, keeping it faithful),
  then:
  - SHARED: Lit (ground, aurora, grain, glass panel and stat, lit action,
    lit gold text, art tile), Ornaments & scenes (Cover, Scene with the
    module scenes, photo frames, rules, ornaments, Lesson path), Page hero &
    CTA (with Breadcrumb and Project mark).
  - PAGE BLOCKS: Home (including the world map), Projects, Project detail,
    Publications, Innovations, Innovation detail, Team, Contact, News (the
    index and the typed article blocks).
  - SLIDES: Slide header, Slide footer, Brand slide.
  - DASHBOARD: Shell (sidebar, top bar, command palette, account menu,
    toasts, skeleton, and the 57 lucide icons the dashboard uses as local
    `Icon/*` components), Kit & home, Workspace (project rooms, photo
    library, handbook), Learning, Studios (email signature, slide studio,
    brand studio, graphics kit), Store & account (plans, cart, locked
    module, profile, reviews, project admins), Sign in.
- **Each page** has a doc header naming the source files, then sections of
  components, each with a description, then Light / Dark / Navy schemes by
  Color mode. There are no Dark copies. **Blocks only**: page bands and
  dashboard modules are drawn, whole pages and screens are not — those
  belong to the apps (the Apps file), so the dashboard pages have no
  composed module views and Innovation detail keeps only its hero.
- **The content is invented**: the `apps/docs` corpus (the Halden Centre:
  HARBOUR, LANTERN, COMPASS, ATLAS, QUARRY, Meridian, Karsa, Vantu…), the
  core mock seed's four accounts, and invented names. There are no GW
  records and no real people. Stock photos are captioned as places. The
  courses are a synthetic "Halden Academy"; learning is off in the app
  (`EQUIP_ENABLED`), and Learning's doc header says so. The storefront and
  cart say no payment is taken.
- **Checked against GMH - Blocks on 2026-12-21**, component by component.
  Everything it held is here, some of it under the current code name: Topic
  card is now Route card, Route chip is Topic chip, Featured project is
  Projects spotlight, Partner tile is Partner name, Gap figure person is Gap
  figure, People strip and Partner strip are now the partners sections.
  The project card's Meta rows are its `.project-meta` list (Show method /
  where / funder / publications). A few components are gone because the
  code no longer has them: Deployment row, Evidence base row (now Site card
  and Key publication), and the standalone Section heading (contact's own
  heading now sits in its bands). Two were retired by the model change:
  `Brand band ground` (now `Lit ground` with the Navy mode) and `Hero stat`
  (now `Glass stat`). The check turned up gaps, filled the same day: Page
  hero's children slot (Show stats → Page hero stats, Show note / Note, as
  Publications uses it; the card now grows with its content), Team avatar
  Content = Photo / Monogram, Person card Show role / location / bio,
  Objective row Rank = None, the Evidence row's citation count, Home hero
  Show eyebrow / secondary action, Home quote's eyebrow toggle and exposed
  quote, the innovation intro aside (`Intro aside`: photos, or the gold
  Cover with a caption, then figures), the `Lit/Card` and `Lit/Card on band`
  effect styles and the `Component/Team name|tag|toggle` text styles, and
  text properties on Breadcrumb, Projects toolbar, Track legend, the home
  bands and CTA, and the contact form and aside.
  GMH - Blocks can be deleted once Apps and Dashboard stop subscribing to
  it.
- **Traps found while building it**:
  - A variable-bound paint drops its opacity. Set the opacity after
    binding, then copy the main component's paint opacities onto its
    instances. Each page was swept that way; the server render (`get_screenshot`)
    often shows stale solid fills where the plugin's own screenshot is right.
  - Gradient stops bound to variables ignore alpha. Every fade (photo washes,
    the article hero, the feature card) is a bound solid under an alpha mask.
  - A child inside an instance can't be resized, so a block that must vary
    in height (the photo tile) is fixed-height with its image set to FILL,
    and the instance is resized instead.
  - Variant sets share one default per text property, so set each
    instance's text explicitly.
  - Instances take the set's name, not the variant's: find a nested
    instance through `mainComponent.parent.name`.
  - A helper that throws after creating a node leaves it on the page. Check
    every page for stray top-level nodes.
  - `setFileThumbnailNodeAsync` isn't available through the MCP, so the
    Cover has to be set as the thumbnail by hand (right-click the Cover
    frame → Set as thumbnail).

## The libraries and the app

All five files live in the GMH Lab team's **GMH Library** folder:
<https://www.figma.com/files/folder/692578747>. New GMH Figma files go there too.

Publish order matters: a change reaches a consumer only after each library above it is republished (Foundations → UI → Blocks → Apps / Dashboard), and existing instances may still point at an old version after "accepting" an update — verify a bound variable inside the instance rather than trusting the update.

- **`T2yNPFTsBIX0iiOjDUdWe2` ("GMH - Foundations")** ([open](https://www.figma.com/design/T2yNPFTsBIX0iiOjDUdWe2/GMH---Foundations)), built 2026-10-28 from `packages/tokens` in the GMH Lab Figma account (globalmh@gwu.edu), is **the** foundations library, the first of three libraries (Foundations → UI → Blocks), which GMH - Apps and GMH - Dashboard consume. It is the single `--gmh-*` layer: 384 variables in eight collections — `Palette` (the 8 M3 tonal palettes, no scopes, plus GW's official palette as `gw/*`, scoped to fills and strokes for art), `Color` (Light/Dark: the 49 M3 roles, success/warning/info, the brand-band roles, `navy`, plus `utility/focus-ring` and `utility/heading` from `globals.css`, and `utility/logo-ink` from ui's `logo.css` — primary in Light, on-surface in Dark — which the logo's and crest's Navy colourway ink is bound to, so the marks turn white in dark mode as on the site; `brand/navy` there was a bug fixed 2026-10-29), `Typography`, `Shape`, `Size` (space, stroke, icon, blur, layout widths), `State`, `Motion` and `Responsive` (Mobile/Tablet/Desktop). Colour variables are grouped by family for the picker (`primary/on-primary-container`); the CSS name is always the WEB code syntax. A role aliases a palette tone only where `color.css` says it is one; export values and GW pins stay literal. It has 16 text styles bound to the Typography variables (web faces only — Libre Baskerville / Nunito Sans / Roboto Mono, since the MCP has no Baskerville or Avenir Next), 5 `Elevation/Level` effect styles, the `GMH Logo` (Drawing × Colorway) and `GMH Crest` (Colorway) component sets (`GMH Logo` stands for both ui's `GmhLogo` and its decorative `GmhMark` — same artwork, different behaviour in code, so there is no separate GMH Mark component anywhere; its description says which to use) with role-named layers bound to variables, and a documentation page per foundation. State opacities are 0–100 in Figma (0–1 in CSS). **Reconciled with code on 2026-12-02**: the Title Large/Medium/Small and Body Large weights had drifted in Figma (bold titles, medium body; Title/Medium was bound to `headline/small/weight`) and were set back to `system.css` (400 / 500 / 500 / 400); everything else matched. **Reconciled with GW's official palette the same day** (communications.gwu.edu/brand-guidelines/color-palette; the new Material export seeded with Buff): the tertiary and info palettes took the new tones; `gw/*` (Blue, Buff and its tints, Potomac and its tints, Navy Yard, the five accents) was added; `primary`, `surface-tint` and `navy` alias `gw/blue`, `tertiary-container` and `brand-band-accent` alias `gw/buff`, light `info` aliases `gw/potomac`; new Color roles `brand/navy-deep` (→ `gw/navy-yard`), `brand/gold-rule` (tertiary/60 light, tertiary-container dark) and `brand/mark-gold` (literal `#AA9868`, the logo's frozen gold — **retired 2026-12-05**, see below). The Color page gained a GW palette section and tiles for the three new roles. **Downstream, after Foundations was published**: UI rebinds the eyebrow and quote rules, the card hover edges, the paper stats-card rule and the nav underline to `brand/gold-rule`, and the utility bar to `brand/navy-deep`; Blocks rebinds the projects spotlight edge, the contact panel edge and bullet rules, the home approach dashes, the innovation step rings and the team link underlines to `gold-rule`, and every `primary/15` fill and gradient stop (lit navy-deep, page hero, CTA grounds, the Navy art tone) to `navy-deep`; the lit gold gradients' light stop moved from `brand-band-accent` to `gw/buff-50` (code's `--lit-gold-pale`, since gold and gold-light are both Buff now). Literal old gold (graphics-kit gradient stops, the gold glows on the done mark and lit actions, including instance overrides) is Buff, and tints of it were re-derived at the same mix. Buttons, badges, the graphics kit, duotones and the doc-page header accents stay on `tertiary-container`. Apps and Dashboard had nothing local to change; they follow through their instances. The sweep's matcher solves each literal as a mix of `#AA9868` with a known ground and re-mixes Buff at the same ratio.
- **`yg44sVQDqQwypKkrBIATMx` ("GMH - UI")** ([open](https://www.figma.com/design/yg44sVQDqQwypKkrBIATMx/GMH---UI)) is the `@gmhlab/ui` component library, subscribed to Foundations (every colour, radius and gap is a Foundations variable). Phase 1 (2026-10-28) covers the icon set, Button, Icon Button, Badge, Input, Textarea, Checkbox, Radio, Switch, Avatar, Label, Separator, Kbd and Field, each with a docs panel. Phase 2 (also 2026-10-28) adds Select, Dropdown menu + Menubar (one shared `Menu item`), Popover, Dialog, Navigation menu, Accordion, Slider, Calendar, Button group and Input group, plus `Icon/ChevronLeft` (lucide, for Calendar — `@gmhlab/ui` has no such icon). Overlay surfaces are popover + a 10% on-surface `Ring` layer, with Elevation/Level 1–3 standing in for Tailwind's stock `shadow`/`shadow-md`/`shadow-lg`. A component-set TEXT property shares one default across variants, so a set whose variants need different copy (Dialog's Default/Destructive) has no text property. Phase 3 (also 2026-10-28) adds Text (one variant per role), Eyebrow, Blockquote, Text content heading/title, Image (incl. duotone, on a GW campus photo), Section (all six variants) and Flex & grid, plus local `Component/Eyebrow`, `Component/Blockquote` and `Component/Emphasis` text styles. Binding a gradient stop to a variable forces its alpha to 1, so the brand band's gold bloom and navy fall are bound solid fills under neutral gradient masks. Phase 4 (also 2026-10-28) adds the graphics kit, Card + StatsCard, Header + UtilityBar, Footer + NewsletterSignup, and Hero / Panel / CardGrid; the logo and crest are instances from Foundations. The kit's artwork was **rendered from `src/graphics` with `react-dom/server`, not redrawn**: each `var(--graphic-*)` role became a unique placeholder hex, `<pattern>`s and nested `<svg>`s were expanded (Figma's SVG import drops the first and turns the second into white-filled frames), and after `upload_assets` every placeholder was re-bound to its Foundations variable, in a Paper and a Brand variant. Derived tints in gradients stay literal. PathwayRule and PhotoBackdrop are CSS, so they were drawn by hand. The Pricing/Product/Review/Testimonial cards and FormBox are not drawn (MonoFly leftovers only the docs gallery uses). The UI library is complete. Translucent fills are separate layers with layer opacity, because Figma drops a paint's own opacity once its colour is bound to a variable.
- **`Ah2skPvpirQ74jeM03VuMR` ("GMH - Blocks")** ([open](https://www.figma.com/design/Ah2skPvpirQ74jeM03VuMR/GMH---Blocks)), built 2026-10-29, is the `@gmhlab/blocks` library and the third of the three, subscribed to Foundations and UI. It is assembled from UI instances (Button, Badge, Input, Stats card, Research glyph, Contour globe, Care rings, Figure band, Wave divider, Photo backdrop, GMH Logo) and binds every colour, radius and gap to a Foundations variable. Pages: Cover, Getting started, `Page hero & CTA` (the shared PageHero with Globe/Contours/Rings motifs, PageCtaSection with Paper/Neutral/Brand grounds, Breadcrumb, Section heading), then Home, Projects, Project detail, Publications, Innovations, Innovation detail, Team, Contact and Slides. Each page has the 480px docs panel at x=-560, the block's section components, and **one composed example page at x=1760, built only from instances and fed the `apps/docs` synthetic corpus** (the Halden Centre, HARBOUR, ATLAS). It holds no GW content. The duotone is a desaturated image under two layers, `tertiary-container` set to MULTIPLY and `navy` set to LIGHTEN, because a variable-bound paint also drops its own blend mode. Home's photos are the docs fixture's picsum seeds. Home also has `Home approach item` / `Home approach band` (HomePage's optional `approach` section), which the docs demo does not exercise. **The `Lit` page** (2026-11-19, under SHARED, page `128:439`) holds the lit language as components, built from `shared/lit.css`: `Aurora` (Strength = Hero 0.85 / Photo 0.45 / Band 0.32), `Lit ground` (Kind = Hero / Hero on stage / Band — the lit navy, first absolute child like `Brand band ground`), `Glass panel` (Default / Tilt hover), `Glass stat` (replaces `Hero stat`), `Lit action` (Primary = Accent Button + glow + shine, Glass = Outline Button made glass), `Art ground` / `Art tile` / `Cover` (Tone = Navy / Gold / Sky; Cover Kind = Shape / Glyph / Photo), seven local `Lit/*` effect styles (hero, stage, panel, card, card on band, card hover, CTA glow), a docs panel and a `Lit · review` frame. Every colour is bound: the lit tokens alias existing ones (navy-deep is palette `primary/15`, on-navy palette `neutral/100`), so gradient stops bind too, being opaque. Three things to know: **blurs are twice the CSS value** (Figma's blur is a radius, CSS's a standard deviation — the aurora's `blur(60px)` is 120); **the grain is a NOISE effect on a 50% grey OVERLAY layer** (a NOISE effect takes no `blendMode` key, and on an empty fill it renders nothing); and on Gold and Sky art the kit's gold accent is overridden to the literal `#E6E0D2` (`--graphic-gold`, 70% white + gold). The effect styles' colours are resolved literals of the CSS `color-mix` values. The Dashboard file's `/dashboard/graphics` lit hero predates this page (60 blur, a literal black fall); swap it for `Lit ground` + `Aurora` instances once Blocks is republished. **`Page hero` and `Page CTA` were rebuilt from the Lit parts on 2026-11-20, in place** (same sets, `8:782` and `8:1682`, so instances keep their Title/Subtitle/Heading/Body text). Each variant *is* the stage, with a `.lit-hero` card inside: Lit ground, the media, an Aurora, then the copy. Page hero is Motif (Photo / Globe / Mark / Contours / Rings) × Ground (Neutral / Paper). `Show photo` is gone; Motif=Photo replaces it, and every docs index example uses it except Contact, which is Rings on Paper, as in code. Page CTA's Ground is Paper / Neutral / Tint / Brand. Its actions are `Lit action` instances. Only a default-variant action is the gold Primary, so the Publications example's lone "Browse projects" is a Glass instance. `Hero stat` is replaced by `Glass stat` and kept only so stray instances resolve. A bound paint's placeholder colour matters: a stage fill bound with a black placeholder rendered black until it was re-applied with the resolved colour.
- **`ndCMczjpuWxI9h2AsmwfG3` ("GMH - Apps", formerly "GMH - App")** ([open](https://www.figma.com/design/ndCMczjpuWxI9h2AsmwfG3/GMH---Apps)), started 2026-10-29, is `apps/web` drawn route by route. It subscribes to all three libraries and is **the only file that carries the GW Center's real content**. It has a Cover and a Getting started page in the libraries' template, then a Site map (the route tree with a status badge per route), then `Site shell` (layout.tsx: desktop shell, the header's active-route states, mobile chrome), then one page per route named by URL path (`/ · Home` … `/contact · Contact`). Each route page has the docs panel at x=-560 and a 1440 Desktop frame: real UI chrome (Utility bar, Header · lockup, Footer) around `main.site-main`, whose sections are **placeholders at the heights measured from the running app**, each naming the GMH - Blocks component it becomes. The plan is to build one route at a time by replacing placeholders with Blocks instances fed from `apps/web/src/content`, then flipping its Site map badge. Things to know: the UI Header and Utility bar are drawn at 1264, so at 1440 they get a 120px side inset; the UI Footer is 528px against the live 502px, so frames run 26px tall. `/` is built (2026-10-29): every section is a Blocks instance fed `HOME_CONTENT`'s real values, with Professors Gate under the hero and the `/about` photos in the approach band. That band needed a new Blocks component (`Home approach item` + `Home approach band`) — a Blocks change reaches this file only after the library is republished.
- **`dM9NoNkyajv1Ornncvycq8` ("GMH - Dashboard")** ([open](https://www.figma.com/design/dM9NoNkyajv1Ornncvycq8/GMH---Dashboard)), added to the folder by 2026-11-17, is the `/dashboard` member workspace drawn route by route, GMH - Apps' sibling for the `(auth)` and `(dashboard)` route groups. It was empty until 2026-11-17, when it got the Apps template: a Cover, Getting started (the how-to cards, the demo rules — localStorage backend, no payment, invented EQUIP content, the seeded accounts are real people — and frame conventions), a Route map (each route's block and records, sidebar group, `canAccess` rule and a UI `Badge` status), then `Dashboard shell` and one page per route named by URL path (`/login · Sign in`, `/dashboard · Home` … `/dashboard/account · Account`, 14 routes, grouped as the sidebar groups them). Each route page has the docs panel at x=-560 and a 1440 × 900 Desktop frame. **Everything is at the placeholder stage**: the sidebar, top bar and every section are dashed placeholders naming the block section they become, and heights are not yet measured. The reason is that **none of the libraries holds the dashboard blocks** — GMH - Blocks stops at Slides — so the shell, `LockedModule` and the lit language have to be added to Blocks and published first. The graphics-kit route is the exception, since its artwork is already in GMH - UI: **`/dashboard/graphics` is content-built** (2026-11-17). Its frame is 1440 × 2709 inside the placeholder shell, and holds the `.lit-hero` (bound navy, a literal black fall for navy-deep, the three aurora blobs at layer opacity with SCREEN and a 60 blur, and `rising-rings` Ground=Brand at 55%; no grain) and the three sections, with every graphic a GMH - UI instance at Ground=Paper. At 1440 the content box is 1080, so every grid is 4 columns. The Navy and Gold grounds are not drawn, because GMH - UI has only Paper and Brand. Code2 and Download are lucide, drawn as local components on that page. The tile is plain frames; promote it to a Blocks `Graphic tile` when the dashboard blocks go in. The Route map has a third status, Content built (the route's content is real, the shell is not). Gated routes also need a second, locked frame. It was built by the GMH Lab account. The `claude_ai_Figma` connector is signed in as a guest with view-only access to this file and fails with "read-only mode"; use the `figma` connector (globalmh@gwu.edu) for writes.
- **`qntXCghV5Cs8tew2cZMaAB` ("GMH Dashboard", standalone)**, built 2026-12-04/05, is the member workspace as a self-contained design system: its own variables, text and effect styles and components, drawn from `packages/blocks/src/dashboard`, `shared/lit.css` and `packages/tokens`, with no library subscriptions. **It is the first file on the navy-island model (2026-12-05)**: the `Color` collection has a third mode, `Navy` (the generated `.navy` block in `color.css`), set on every lit hero, the sidebar, the sign-in panel, navy chips, stat tiles and date discs, so the text and gold inside bind to the ordinary roles (`surface/on-surface`, `tertiary/tertiary`). `brand/*` and `lit/*` are deleted; artwork and light bind to `fixed/*` (`navy`, `navy-deep`, `gold`, `gold-pale`, and until 2026-12-05 `mark-gold`; see below), sky to `primary/primary-fixed-dim`, white light (glass tints, aurora, glyph strokes on navy) is plain white, `lit/radius` became `corner/extra-large` and `lit/art-radius` the new `corner/large-increased`. A paper card inside a navy frame sets its Color mode back to the page's (code's `.paper`). Figma has no "inherit the outer mode", so that card must be told Light or Dark. The Color page draws the roles three times (Light, Dark, Navy island) with a `fixed` group. The prototype page "Prototype · Navy island" records how the model was chosen. **`/dashboard · Home`** (page `5:71`, under COMPOSITIONS) draws Home at 390 / 768 / 1024 / 1440 / 1536 in Light only (dark mode is the frame's Color mode switch, not a second frame; nothing inside pins Light), with a caption per frame and a docs panel at x=-560 giving the reflow rules from `dashboard-shell.tsx` and `dashboard-home.tsx`; the 1024 frame (sidebar docked, 3 columns in a 664 box) is the tightest. These frames were built on a separate `Responsive · /dashboard · Home` page and merged into the route page on 2026-12-05. That replaced the route page's original 1440 Light frame and its duplicate Dark frame, whose hero copy hugged its content instead of filling the width as code does. The dashboard uses Tailwind grid, not ui's `<Flex>`/`<Section>`, so its frames are plain auto-layout. Building it made the `Announcement`, `Event row` and `Section title` texts fill-and-wrap, as in code; they used to hug and overflow narrow. **Module illustrations (2026-12-05, after `5623d9b`)**: Brand art has a `Scene` set, the 13 module scenes from `shared/scenes.tsx`. They were rendered with `react-dom/server`, sent in with `upload_assets` (SVG files POSTed from disk, so the markup never passes through a script), and every paint was re-bound from placeholder colours to `gw/*` / `fixed/mark-gold` (now `tertiary/60`, see below). That needed five new Palette tints: `gw/potomac-80`, `-50`, `-20`, `gw/buff-80`, `-20`. Gradient stops stay literal. `Cover` gained `Kind=Illustration` (Scene swap, a `Grain` `Surface=Illustration` at 28%, a navy-deep foot under an alpha mask, a `Caption` in a bottom-anchored box so two lines grow upward, and a `Grayscale` toggle for tiles that aren't open). Shape, Glyph and Photo stay as the original concepts. Module tiles expose their cover; each Home tile sets its Scene, Caption (its title, sized per width from the code's `clamp()`) and badge icon. Changing a nested instance's variant drops overrides on its own nested instances, so the badge icons had to be set again. A nested layer can't be moved inside an instance, so the two covers that aren't 16:10 (Locked module's 21:9, the Add-on card's square) are detached in their components to crop the scene as SVG `slice` does. Detaching kept the variant's aspect-ratio lock, which squeezed the 21:9 cover until it was unlocked. Graphics kit now comes before Brand studio in the sidebar, the command palette and the Home grid (`9b59e5a`). **Foundations, UI and Blocks still carry `brand-band`, `on-brand-band`, `brand-band-accent`, `navy` and `navy-deep`**; they need the same sync before code and libraries agree again.

## The old logo gold is retired (2026-12-05)

Code moved the logo, crest and favicons from `#AA9868` to GW Buff and deleted `fixed-mark-gold`; both Figma files followed the same day. **Foundations**: the 27 gold layers in `GMH Logo` / `GMH Crest` (Brand marks page) rebind to Palette `gw/buff` (Foundations has no `fixed/*`), the Roles table says so, the two `mark-gold` tiles left the Color page, and `brand/mark-gold` is deleted. **It must be republished** before UI, Blocks and Apps see Buff; until then their logo instances still show the old gold from the last published version. **GMH Dashboard (standalone)**: `logo/mark-gold` and `logo/crest-gold` (the `Logo colourway` collection) alias `fixed/gold`; the 79 `Scene` paints that were the darker shade went to a new Palette `tertiary/60` (`#A38E64`, code's `--gmh-ref-palette-tertiary60`, scenes.tsx's `ochre`); the two Color-page tiles are gone and `fixed/mark-gold` is deleted. Don't reintroduce either variable.

## Dark mode is where Figma drifts from code

Check Dark, not just Light — render a frame with the Color collection set to Dark beside the live site in dark mode. Three causes were found on GMH - Apps' home page (2026-10-29), all invisible in light mode because light `primary` is pinned to GW navy:
1. *CSS remaps a role by context; a Figma binding can't.* `logo.css` and `graphics.css` switch ink after `.dark` (logo → `on-surface`, graphics → `on-surface-variant`) and inside brand bands (→ `on-brand-band`). Foundations carries each paper-side role as a mode-switching variable — `utility/logo-ink`, `utility/graphic-ink` — and the kit's Paper variants bind to those, never to `primary` (M3's dark `primary` is a light blue for controls). Brand variants bind `on-brand-band` directly. A literal colour in a graphic (the hero's clearing was `#F7F9FF`) is the same bug: it must be a bound ground colour under an alpha mask.
2. *A brand band is three layers, not a fill.* `section.css` paints `brand-band` + a 30% gold bloom from the top-left + a fall into `palette-primary10`; the home CTA is `palette-primary15` with its bloom from the bottom-right; the focus-card art has its own 28% bloom. GMH - Blocks' **`Brand band ground`** (Kind = Band / Closing / Panel, optional contours) reproduces them with bound fills at layer opacity under alpha-gradient masks — make it the first, absolute child of every brand section rather than filling the frame.
3. *Graphics and stats cards are transparent in code.* The kit's `Ground=Brand` variants and `Stats card` used to paint a `brand-band` box, which only disappears on a flat band of the exact same colour.

## Superseded files

Nothing reads these any more; they are listed so their keys are recognisable.

- **`xoEDlF54N0QE84TMGlSYvw` ("GMH Lab - Foundations")** is the superseded first attempt, built 2026-10-19 from `packages/tokens`. It had 540 variables in eight collections: `Palette` (M3 tonal palettes plus the GW ramps, no scopes), `Scheme` (the 49 M3 colour roles, Light/Dark), `Color` (the 157 old semantic tokens, Light/Dark), `Shape`, `Size`, `Typography`, `State` and `Motion`. It also has 19 text styles bound to the Typography variables, 5 `Elevation/Level` effect styles, and the `GMH Crest` / `GMH Logo` component sets (Colorway=Navy/White). Every variable's WEB code syntax is its CSS name **as of 2026-10-19 — `--md-*`/`--mfy-*`, which no longer exist.** The file predates the 2026-10-24 single-layer `--gmh-*` change: `Scheme`'s code syntax needs `--md-sys-color-` → `--gmh-color-`, the custom/brand-band roles need adding, and the `Color` collection is obsolete. Where code computes a colour (`color-mix` hovers, disabled alphas), Figma stores the resolved value and the formula sits in the variable description, so **re-resolve those when the tokens change**; nothing syncs them.
- **`a8t0tmguLdEKoVMc3wVoL7` ("GMH Lab DSP")** was the component library before GMH - UI replaced it; read GMH - UI instead. It holds the `Header` component set (`platform` Desktop/Mobile × `state` Default/Open, node `2287:22651`), the `Badge` page (`3241:2`), the GMH brand mark (`5007:49`), and the variable collections: `Color Primitives` (1 mode), `Color` (MonoFly Light / MonoFly Dark), `Typography Primitives`, `Typography`, `Size`, `Responsive` (Desktop/Mobile/Tablet).
- **`jdTRzc3vWF5pEOUna8rrkR` ("MonoFly DSP")** was the old token source; nothing reads it now.

**`get_metadata` with no `nodeId` is misleading here**: it returns only `Cover` and `Logo` for *either* key, because it reports the currently-open desktop file rather than the key you passed. Query a concrete node id, or use `search_design_system` to locate a component.

Component descriptions in the GMH Lab DSP still say **`@monofly/ui`**, not `@gmhlab/ui` — file-wide, not a one-off. Don't "fix" a single one and create an inconsistency.

## Figma write gotcha: `clone()` drops `componentPropertyReferences`

Cloning a variant to add a new one to a component set silently loses the children's property wiring, so the set's TEXT/BOOLEAN properties accept values that never render. After `clone()` + `appendChild`, re-set them explicitly on the children (`txt.componentPropertyReferences = { characters: "Text#…" }`). Verify by reading them back, not by looking at `componentProperties` on an instance — that reports the value correctly either way.
