import { cn } from "@gmhlab/ui";
import { Check, Copy, ThumbsDown, ThumbsUp } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import { EASE, Item, PageHero, Panel, SectionTitle, Stagger } from "./kit";

/* ── colour maths ─────────────────────────────────────────────────────── */

type Rgb = [number, number, number];

/**
 * Resolve any CSS colour (a token, a color-mix) to sRGB via the browser,
 * optionally inside a scope class — `navy` reads a role as the navy island
 * defines it.
 */
function resolve(cssColor: string, scope?: string): Rgb | null {
  const host = document.createElement("span");
  if (scope) host.className = scope;
  host.style.display = "none";
  const probe = document.createElement("span");
  probe.style.color = cssColor;
  host.appendChild(probe);
  document.body.appendChild(host);
  const value = getComputedStyle(probe).color;
  host.remove();
  const m = value.match(/[\d.]+/g);
  if (!m || m.length < 3) return null;
  // color(srgb r g b) reports 0–1; rgb() reports 0–255.
  const nums = m.slice(0, 3).map(Number);
  const scale = value.startsWith("color(") ? 255 : 1;
  return nums.map((n) => Math.round(n * scale)) as Rgb;
}

export const toHex = ([r, g, b]: Rgb) => `#${[r, g, b].map((n) => n.toString(16).padStart(2, "0")).join("").toUpperCase()}`;

function luminance([r, g, b]: Rgb) {
  const lin = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

/** WCAG 2 contrast ratio. */
export function contrast(a: Rgb, b: Rgb) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

/**
 * The tokens' current values in this theme, read from the page — so the
 * studio can never disagree with the CSS. Re-reads when the theme flips.
 * Pass `scope` (e.g. `"navy"`) to read them as a scope class defines them.
 */
export function useTokenColors(tokens: string[], scope?: string): Record<string, Rgb | null> {
  const [values, setValues] = useState<Record<string, Rgb | null>>({});
  const key = tokens.join("|");
  useEffect(() => {
    const read = () =>
      setValues(Object.fromEntries(tokens.map((t) => [t, resolve(`var(${t})`, scope)])));
    read();
    const observer = new MutationObserver(read);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, scope]);
  return values;
}

function useCopy() {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(text);
      setTimeout(() => setCopied((c) => (c === text ? null : c)), 1400);
    } catch {
      // Clipboard blocked: nothing to do.
    }
  };
  return { copied, copy };
}

/* ── records ──────────────────────────────────────────────────────────── */

type Swatch = { token: string; name: string; role: string; ink: string };

const WHITE = "--gmh-ref-palette-primary100";
const NAVY_YARD = "--gmh-ref-gw-navy-yard";

/** GW's core and supporting colours, as fixed pigment (the same in both modes). */
const CORE: Swatch[] = [
  { token: "--gmh-color-fixed-navy", name: "GW Blue", role: "The brand. Navy bands, heroes and the sidebar are navy islands of it.", ink: WHITE },
  { token: "--gmh-color-fixed-gold", name: "GW Buff", role: "Fills, grounds and gold on navy. Navy or black text only, never text on paper.", ink: NAVY_YARD },
  { token: "--gmh-ref-gw-potomac", name: "Potomac", role: "The bright blue: info, on white or light grounds. White text only; never on GW Blue.", ink: WHITE },
  { token: "--gmh-color-fixed-navy-deep", name: "Navy Yard", role: "The deep end of every lit gradient, and the partner for the art accents.", ink: "--gmh-ref-gw-buff" },
];

/** GW's published tints of Buff and Potomac. */
const TINTS: Swatch[] = [
  { token: "--gmh-ref-gw-buff", name: "Buff", role: "", ink: NAVY_YARD },
  { token: "--gmh-ref-gw-buff-80", name: "Buff 80", role: "", ink: NAVY_YARD },
  { token: "--gmh-ref-gw-buff-50", name: "Buff 50", role: "", ink: NAVY_YARD },
  { token: "--gmh-ref-gw-buff-20", name: "Buff 20", role: "", ink: NAVY_YARD },
  { token: "--gmh-ref-gw-potomac", name: "Potomac", role: "", ink: WHITE },
  { token: "--gmh-ref-gw-potomac-80", name: "Potomac 80", role: "", ink: WHITE },
  { token: "--gmh-ref-gw-potomac-50", name: "Potomac 50", role: "", ink: NAVY_YARD },
  { token: "--gmh-ref-gw-potomac-20", name: "Potomac 20", role: "", ink: NAVY_YARD },
];

/** GW's expressive accents: art tones only, never UI roles. */
const ACCENTS: Swatch[] = [
  { token: "--gmh-ref-gw-row-house", name: "Row House", role: "", ink: NAVY_YARD },
  { token: "--gmh-ref-gw-blossom", name: "Blossom", role: "", ink: NAVY_YARD },
  { token: "--gmh-ref-gw-parchment", name: "Parchment", role: "", ink: NAVY_YARD },
  { token: "--gmh-ref-gw-blue-fog", name: "Blue Fog", role: "", ink: NAVY_YARD },
  { token: "--gmh-ref-gw-patina", name: "Patina", role: "", ink: NAVY_YARD },
];

/** The fixed colours: artwork and light only, never text or a component's surface. */
const FIXED: Swatch[] = [
  { token: "--gmh-color-fixed-navy", name: "fixed-navy", role: "GW Blue", ink: WHITE },
  { token: "--gmh-color-fixed-navy-deep", name: "fixed-navy-deep", role: "Navy Yard", ink: WHITE },
  { token: "--gmh-color-fixed-gold", name: "fixed-gold", role: "GW Buff", ink: NAVY_YARD },
  { token: "--gmh-color-fixed-gold-pale", name: "fixed-gold-pale", role: "Buff 50", ink: NAVY_YARD },
  { token: "--gmh-color-fixed-mark-gold", name: "fixed-mark-gold", role: "The logo and crest only", ink: NAVY_YARD },
];

const ROLES: Swatch[] = [
  { token: "--gmh-color-surface", name: "Surface", role: "The page, or the island.", ink: "--gmh-color-on-surface" },
  { token: "--gmh-color-surface-container", name: "Surface container", role: "Cards and wells.", ink: "--gmh-color-on-surface" },
  { token: "--gmh-color-primary", name: "Primary", role: "Filled buttons, links, focus.", ink: "--gmh-color-on-primary" },
  { token: "--gmh-color-primary-container", name: "Primary container", role: "Tinted panels.", ink: "--gmh-color-on-primary-container" },
  { token: "--gmh-color-secondary-container", name: "Secondary container", role: "Tonal buttons, selected rows.", ink: "--gmh-color-on-secondary-container" },
  { token: "--gmh-color-tertiary", name: "Tertiary", role: "Gold as text: dark gold on paper, Buff on navy.", ink: "--gmh-color-on-tertiary" },
  { token: "--gmh-color-tertiary-container", name: "Tertiary container", role: "GW Buff as a fill, navy ink on top.", ink: "--gmh-color-on-tertiary-container" },
  { token: "--gmh-color-gold-rule", name: "Gold rule", role: "A gold hairline that shows on its ground (3:1 or better).", ink: "--gmh-color-surface" },
  { token: "--gmh-color-info-container", name: "Info", role: "For your information.", ink: "--gmh-color-on-info-container" },
  { token: "--gmh-color-success-container", name: "Success", role: "Done, approved.", ink: "--gmh-color-on-success-container" },
  { token: "--gmh-color-warning-container", name: "Warning", role: "Check this.", ink: "--gmh-color-on-warning-container" },
  { token: "--gmh-color-error-container", name: "Error", role: "Something failed.", ink: "--gmh-color-on-error-container" },
];

/** What the contrast checker offers, as text or ground. */
const CHECKABLE: { token: string; name: string }[] = [
  { token: "--gmh-color-on-surface", name: "Ink (on-surface)" },
  { token: "--gmh-color-on-surface-variant", name: "Muted ink (on-surface-variant)" },
  { token: "--gmh-color-outline", name: "Outline" },
  { token: "--gmh-color-primary", name: "Primary" },
  { token: "--gmh-color-tertiary", name: "Tertiary (gold text)" },
  { token: "--gmh-color-gold-rule", name: "Gold rule" },
  { token: "--gmh-color-tertiary-container", name: "Tertiary container (Buff fill)" },
  { token: "--gmh-color-info", name: "Info" },
  { token: "--gmh-color-error", name: "Error" },
  { token: "--gmh-color-surface", name: "Surface" },
  { token: "--gmh-color-surface-container", name: "Surface container" },
  { token: "--gmh-color-surface-container-highest", name: "Surface container highest" },
  { token: "--gmh-color-inverse-surface", name: "Inverse surface" },
  { token: "--gmh-color-fixed-navy", name: "GW Blue (fixed)" },
  { token: "--gmh-color-fixed-navy-deep", name: "Navy Yard (fixed)" },
  { token: "--gmh-color-fixed-gold", name: "GW Buff (fixed)" },
  { token: "--gmh-ref-gw-potomac", name: "Potomac" },
  { token: WHITE, name: "White" },
];

const SWATCH_TOKENS = [...new Set([...CORE, ...TINTS, ...ACCENTS, ...FIXED, ...ROLES].map((s) => s.token))];
const CHECK_TOKENS = CHECKABLE.map((s) => s.token);

const RULES = [
  {
    good: true,
    title: "Buff as a fill",
    body: "Buttons, chips, grounds and graphic accents in GW Buff (tertiary-container), with navy on top: 9.5:1.",
    sample: (
      <span className="rounded-full bg-tertiary-container px-4 py-2 text-sm font-bold text-on-tertiary-container">Register</span>
    ),
  },
  {
    good: false,
    title: "Buff text on paper",
    body: "GW Buff on white is 1.7:1, far below the 4.5:1 body text needs. Gold text is tertiary.",
    sample: <span className="text-lg font-semibold" style={{ color: "var(--gmh-color-fixed-gold)" }}>Read our report</span>,
  },
  {
    good: true,
    title: "Gold on navy, through the island",
    body: "Inside .navy, text-tertiary is Buff (6.5:1 on GW Blue). Same class as on paper; the island does the rest.",
    sample: (
      <span className="navy rounded-xl bg-surface px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-tertiary">Our work</span>
    ),
  },
  {
    good: true,
    title: "A gold hairline on paper",
    body: "gold-rule is a gold that still shows on white (3:1), and Buff after dark and on navy.",
    sample: <span className="border-b-2 border-gold-rule pb-1 font-serif text-lg">Publications</span>,
  },
  {
    good: false,
    title: "Potomac on GW Blue",
    body: "The two blues fight: 2.4:1. Potomac sits on white or light grounds, with white text on it.",
    sample: (
      <span className="rounded-xl bg-fixed-navy px-4 py-2 text-sm font-bold" style={{ color: "var(--gmh-ref-gw-potomac)" }}>
        Learn more
      </span>
    ),
  },
  {
    good: false,
    title: "Retinting the brand",
    body: "No new blues or golds. Tint from a token instead: navy at 9% over paper.",
    sample: (
      <span
        className="rounded-xl px-4 py-2 text-sm font-semibold text-white"
        style={{ background: "color-mix(in srgb, var(--gmh-color-fixed-navy) 55%, var(--gmh-color-error))" }}
      >
        Off-brand
      </span>
    ),
  },
];

const TYPE = [
  { role: "display-large", className: "type-display-large", sample: "Supporting wellbeing worldwide." },
  { role: "headline-small", className: "type-headline-small", sample: "Training helpers to a safe standard" },
  { role: "title-large", className: "type-title-large", sample: "Competency-based assessment" },
  { role: "title-medium", className: "type-title-medium", sample: "Strong body and card titles" },
  { role: "body-large", className: "type-body-large", sample: "Helpers are trained non-specialists, and what makes them effective is mostly skill, not credentials." },
  { role: "body-medium", className: "type-body-medium", sample: "Secondary copy, captions and helper text." },
  { role: "label-large", className: "type-label-large", sample: "Buttons and strong labels" },
  { role: "label-medium", className: "type-label-medium uppercase tracking-[0.18em]", sample: "Eyebrow · chip" },
];

const SHAPES = [
  { name: "extra-small", px: 4 },
  { name: "small", px: 8 },
  { name: "medium", px: 12 },
  { name: "large", px: 16 },
  { name: "large-increased", px: 20 },
  { name: "extra-large", px: 28 },
  { name: "extra-large-increased", px: 32 },
  { name: "extra-extra-large", px: 48 },
  { name: "full", px: null },
];

/* Literal class names, so the consumer's Tailwind finds them in dist. */
const ELEVATIONS = [
  { level: 0, className: "shadow-none", use: "Flat: the page, filled cards." },
  { level: 1, className: "shadow-level1", use: "Resting cards, the header on scroll." },
  { level: 2, className: "shadow-level2", use: "Hovered cards, menus." },
  { level: 3, className: "shadow-level3", use: "Popovers, the docked sidebar." },
  { level: 4, className: "shadow-level4", use: "Lifted, being dragged." },
  { level: 5, className: "shadow-level5", use: "Dialogs." },
];

type Scope = "page" | "navy";

/* ── parts ────────────────────────────────────────────────────────────── */

function ScopeToggle({ value, onChange }: { value: Scope; onChange: (s: Scope) => void }) {
  return (
    <div className="inline-flex rounded-full bg-surface-container p-1 text-sm font-semibold" role="group" aria-label="Ground">
      {(
        [
          ["page", "On the page"],
          ["navy", "In a navy island"],
        ] as const
      ).map(([id, label]) => (
        <button
          key={id}
          type="button"
          aria-pressed={value === id}
          onClick={() => onChange(id)}
          className={cn(
            "rounded-full px-3.5 py-1.5 transition",
            value === id ? "bg-primary text-on-primary" : "text-on-surface-variant hover:text-on-surface",
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

/** The same markup, to show that one set of role classes works on every ground. */
function Specimen() {
  return (
    <div className="rounded-2xl bg-surface p-5 text-on-surface ring-1 ring-outline-variant">
      <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-tertiary">Eyebrow</div>
      <div className="mt-1 font-serif text-xl">A heading on surface</div>
      <p className="mt-1 text-sm text-on-surface-variant">Muted copy in on-surface-variant.</p>
      <div className="my-4 h-0.5 w-12 bg-gold-rule" />
      <div className="flex flex-wrap gap-2">
        <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-on-primary">Primary</span>
        <span className="rounded-full bg-tertiary-container px-3 py-1 text-xs font-semibold text-on-tertiary-container">Buff</span>
        <span className="rounded-full bg-surface-container-high px-3 py-1 text-xs font-semibold">Container</span>
      </div>
    </div>
  );
}

const LAYERS = [
  {
    n: "1",
    title: "The roles",
    code: "<div>",
    body: "Material 3's roles, flipping with dark mode. Write bg-surface, text-on-surface, text-tertiary and nothing else.",
    demo: <Specimen />,
  },
  {
    n: "2",
    title: "The navy island",
    code: '<section className="navy">',
    body: "A navy band, hero, card or sidebar sets the class. Inside, the same roles resolve to the dark scheme on GW Blue, in both modes.",
    demo: (
      <div className="navy rounded-3xl bg-surface p-3">
        <Specimen />
      </div>
    ),
  },
  {
    n: "3",
    title: "Paper inside navy",
    code: '<div className="paper">',
    body: "A light card on a navy band turns back to the page's own scheme. ui's Card does this for you.",
    demo: (
      <div className="navy rounded-3xl bg-surface p-3">
        <div className="paper">
          <Specimen />
        </div>
      </div>
    ),
  },
];

/* ── page ─────────────────────────────────────────────────────────────── */

export type BrandStudioProps = {
  title?: string;
  description?: string;
};

/**
 * The brand guide, live: GW's palette and the fixed colours, the three colour
 * layers (roles, the navy island, paper), the gold and blue rules as do/don't
 * pairs, a WCAG contrast checker on the page or in a navy island, the type
 * scale, the corner scale and elevation. Every value is read from the tokens
 * in the current theme; click to copy a hex or a token.
 */
export function BrandStudio({
  title = "Brand studio",
  description = "Navy and gold, used well. GW's palette, the navy island, type, shape and elevation: every value here is read live from the design tokens, so it is always the real one, in light and dark.",
}: BrandStudioProps) {
  const pageValues = useTokenColors(useMemo(() => [...new Set([...SWATCH_TOKENS, ...CHECK_TOKENS])], []));
  const navyValues = useTokenColors(useMemo(() => [...new Set([...ROLES.map((s) => s.token), ...CHECK_TOKENS])], []), "navy");
  const { copied, copy } = useCopy();
  const [roleScope, setRoleScope] = useState<Scope>("page");
  const [checkScope, setCheckScope] = useState<Scope>("page");
  const [fg, setFg] = useState("--gmh-color-on-surface");
  const [bg, setBg] = useState("--gmh-color-surface");
  const checkValues = checkScope === "navy" ? navyValues : pageValues;
  const ratio = checkValues[fg] && checkValues[bg] ? contrast(checkValues[fg]!, checkValues[bg]!) : null;

  const tokenLabel = (token: string) => token.replace("--gmh-color-", "").replace("--gmh-ref-", "ref-");

  const swatch = (s: Swatch, { big = false, scope = "page" as Scope } = {}) => {
    const rgb = (scope === "navy" ? navyValues : pageValues)[s.token];
    const hex = rgb ? toHex(rgb) : "…";
    return (
      <Item key={s.token + s.name}>
        <Panel className="overflow-hidden p-0">
          <button
            type="button"
            onClick={() => copy(hex)}
            className={cn("group relative block w-full text-left", big ? "h-40" : "h-24", scope === "navy" && "navy")}
            style={{ background: `var(${s.token})`, color: `var(${s.ink})` }}
            aria-label={`Copy ${s.name} ${hex}`}
          >
            <span className="absolute left-4 top-4 font-serif text-lg">{big && s.name}</span>
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/15 px-2.5 py-1 text-xs font-semibold opacity-0 backdrop-blur transition group-hover:opacity-100 group-focus-visible:opacity-100">
              {copied === hex ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
              {copied === hex ? "Copied" : "Copy hex"}
            </span>
          </button>
          <div className="p-4">
            {!big && <div className="font-semibold">{s.name}</div>}
            <div className="mt-0.5 flex items-center justify-between gap-2 font-mono text-xs text-on-surface-variant">
              <span>{hex}</span>
              <button type="button" onClick={() => copy(`var(${s.token})`)} className="truncate hover:text-primary" title="Copy token">
                {copied === `var(${s.token})` ? "copied" : tokenLabel(s.token)}
              </button>
            </div>
            {s.role && <p className="mt-2 text-sm text-on-surface-variant">{s.role}</p>}
          </div>
        </Panel>
      </Item>
    );
  };

  /** A compact chip: colour, name, hex; click copies the hex. */
  const chip = (s: Swatch) => {
    const rgb = pageValues[s.token];
    const hex = rgb ? toHex(rgb) : "…";
    return (
      <Item key={s.token}>
        <button
          type="button"
          onClick={() => copy(hex)}
          className="group flex h-24 w-full flex-col justify-between rounded-2xl p-3 text-left ring-1 ring-outline-variant/60"
          style={{ background: `var(${s.token})`, color: `var(${s.ink})` }}
          aria-label={`Copy ${s.name} ${hex}`}
          title={`var(${s.token})`}
        >
          <span className="text-sm font-semibold">{s.name}</span>
          <span className="flex items-center justify-between font-mono text-xs">
            {copied === hex ? "copied" : hex}
            <Copy className="size-3.5 opacity-0 transition group-hover:opacity-70 group-focus-visible:opacity-70" />
          </span>
        </button>
      </Item>
    );
  };

  const verdict = ratio === null ? null : ratio >= 7 ? "AAA" : ratio >= 4.5 ? "AA" : ratio >= 3 ? "AA large" : "Fail";

  return (
    <div className="space-y-12">
      <PageHero eyebrow="Create" title={title} description={description} art={{ kind: "shape", name: "quarter-sun" }} />

      <section>
        <SectionTitle
          title="The core four"
          description="GW Blue and Buff are the core; Potomac and Navy Yard support; white is a brand colour too. Click a swatch to copy its hex, the token name to copy the CSS variable."
        />
        <Stagger className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">{CORE.map((s) => swatch(s, { big: true }))}</Stagger>
      </section>

      <section className="grid gap-8 xl:grid-cols-[1.6fr_1fr]">
        <div>
          <SectionTitle title="Tints" description="GW's published steps of Buff and Potomac, for grounds and art." />
          <Stagger className="grid grid-cols-2 gap-3 sm:grid-cols-4">{TINTS.map(chip)}</Stagger>
        </div>
        <div>
          <SectionTitle title="Expressive accents" description="Art tones only: they lead an illustration, partnered with Navy Yard. Never a button, link or status." />
          <Stagger className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-2">{ACCENTS.map(chip)}</Stagger>
        </div>
      </section>

      <section>
        <SectionTitle
          title="Navy is a scope"
          description="Three layers, and only three. There are no navy colour roles: a navy surface sets .navy and uses the ordinary ones."
        />
        <Stagger className="grid gap-5 lg:grid-cols-3">
          {LAYERS.map((l) => (
            <Item key={l.n}>
              <Panel className="flex h-full flex-col gap-4 p-5">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-serif text-2xl text-tertiary">{l.n}</span>
                    <span className="font-semibold">{l.title}</span>
                  </div>
                  <code className="mt-1 block font-mono text-xs text-on-surface-variant">{l.code}</code>
                  <p className="mt-2 text-sm text-on-surface-variant">{l.body}</p>
                </div>
                <div className="mt-auto">{l.demo}</div>
              </Panel>
            </Item>
          ))}
        </Stagger>
        <div className="mt-6">
          <SectionTitle
            title="Fixed colours"
            description="The same in both modes, for artwork and light only: gradients, glows, illustration. Never text, never a component's surface."
          />
          <Stagger className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {FIXED.map((s) => chip({ ...s, name: `${s.name} · ${s.role}` }))}
          </Stagger>
        </div>
      </section>

      <section>
        <SectionTitle title="Gold and blue, the rules" description="GW Buff is #D6BF91: beautiful, and far too light to be text on paper." />
        <Stagger className="grid gap-5 md:grid-cols-2">
          {RULES.map((r) => (
            <Item key={r.title}>
              <Panel className="flex h-full gap-5 p-5">
                <div className="grid h-28 w-40 shrink-0 place-items-center rounded-2xl bg-surface dash-dots">{r.sample}</div>
                <div>
                  <div className={cn("mb-1 inline-flex items-center gap-1.5 text-sm font-bold", r.good ? "text-success" : "text-error")}>
                    {r.good ? <ThumbsUp className="size-4" /> : <ThumbsDown className="size-4" />}
                    {r.good ? "Do" : "Don't"}
                  </div>
                  <div className="font-semibold">{r.title}</div>
                  <p className="mt-1 text-sm text-on-surface-variant">{r.body}</p>
                </div>
              </Panel>
            </Item>
          ))}
        </Stagger>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_1.1fr]">
        <div>
          <SectionTitle
            title="Contrast checker"
            description="Any brand colour on any other, scored against WCAG 2, on the page or inside a navy island."
            action={<ScopeToggle value={checkScope} onChange={setCheckScope} />}
          />
          <Panel className="space-y-5 p-6">
            {(
              [
                ["Text", fg, setFg],
                ["Background", bg, setBg],
              ] as const
            ).map(([label, value, set]) => (
              <label key={label} className="block">
                <span className="mb-1.5 block text-sm font-semibold">{label}</span>
                <select
                  value={value}
                  onChange={(e) => set(e.target.value)}
                  className="h-11 w-full rounded-2xl border border-outline-variant bg-surface-container-lowest px-3"
                >
                  {CHECKABLE.map((s) => (
                    <option key={s.token} value={s.token}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </label>
            ))}
            <motion.div
              key={`${fg}${bg}${checkScope}`}
              initial={{ opacity: 0.4, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, ease: EASE }}
              className={cn("grid h-40 place-items-center rounded-3xl text-center ring-1 ring-outline-variant", checkScope === "navy" && "navy")}
              style={{ background: `var(${bg})`, color: `var(${fg})` }}
            >
              <div>
                <div className="font-serif text-3xl">Aa — wellbeing</div>
                <div className="mt-1 text-sm">The quick brown fox, at body size.</div>
              </div>
            </motion.div>
            <div className="flex items-center justify-between">
              <div className="font-serif text-4xl tabular-nums">{ratio ? `${ratio.toFixed(2)}:1` : "…"}</div>
              {verdict && (
                <span
                  className={cn(
                    "rounded-full px-3 py-1 text-sm font-bold",
                    verdict === "Fail" ? "bg-error-container text-on-error-container" : verdict === "AA large" ? "bg-warning-container text-on-warning-container" : "bg-success-container text-on-success-container",
                  )}
                >
                  {verdict}
                </span>
              )}
            </div>
          </Panel>
        </div>
        <div>
          <SectionTitle title="Type" description="Baskerville for display and headlines, Avenir Next (Nunito Sans on the web) for everything else. Material 3's roles, as type-* utilities." />
          <Panel className="divide-y divide-outline-variant/60 p-0">
            {TYPE.map((t) => (
              <div key={t.role} className="grid gap-2 p-5 sm:grid-cols-[8.5rem_1fr] sm:items-baseline">
                <button
                  type="button"
                  onClick={() => copy(t.className.split(" ")[0]!)}
                  className="text-left font-mono text-xs text-on-surface-variant hover:text-primary"
                  title="Copy utility"
                >
                  {copied === t.className.split(" ")[0] ? "copied" : t.role}
                </button>
                <div className={cn("min-w-0 break-words", t.className)}>{t.sample}</div>
              </div>
            ))}
          </Panel>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <div>
          <SectionTitle title="Shape" description="Material 3's corner scale. Click to copy the token." />
          <Panel className="p-6">
            <Stagger className="grid grid-cols-3 gap-4 sm:grid-cols-5">
              {SHAPES.map((sh) => {
                const token = `--gmh-shape-corner-${sh.name}`;
                return (
                  <Item key={sh.name}>
                    <button type="button" onClick={() => copy(`var(${token})`)} className="group w-full text-left" title={`var(${token})`}>
                      <div
                        className="aspect-square w-full bg-primary-container ring-1 ring-outline-variant transition group-hover:bg-secondary-container"
                        style={{ borderRadius: `var(${token})` }}
                      />
                      <div className="mt-2 truncate text-xs font-semibold">{copied === `var(${token})` ? "copied" : sh.name}</div>
                      <div className="font-mono text-xs text-on-surface-variant">{sh.px === null ? "pill" : `${sh.px}px`}</div>
                    </button>
                  </Item>
                );
              })}
            </Stagger>
          </Panel>
        </div>
        <div>
          <SectionTitle title="Elevation" description="Five levels of shadow, as shadow-level1 … shadow-level5." />
          <Panel className="p-6">
            <Stagger className="grid grid-cols-2 gap-5 sm:grid-cols-3">
              {ELEVATIONS.map((e) => (
                <Item key={e.level}>
                  <button
                    type="button"
                    onClick={() => copy(e.className)}
                    className={cn("flex h-28 w-full flex-col justify-between rounded-2xl bg-surface-container-low p-4 text-left", e.className)}
                    title={`Copy ${e.className}`}
                  >
                    <span className="font-serif text-2xl">{e.level}</span>
                    <span className="text-xs text-on-surface-variant">{copied === e.className ? "copied" : e.use}</span>
                  </button>
                </Item>
              ))}
            </Stagger>
          </Panel>
        </div>
      </section>

      <section>
        <SectionTitle
          title="All roles"
          description="The Material 3 roles every component uses. Pair each with its on- colour. Switch the ground to see what the same role is inside a navy island."
          action={<ScopeToggle value={roleScope} onChange={setRoleScope} />}
        />
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{ROLES.map((s) => swatch(s, { scope: roleScope }))}</Stagger>
      </section>
    </div>
  );
}
