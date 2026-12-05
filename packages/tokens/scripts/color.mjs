// GMH Lab colour tokens, generated from a Material Theme Builder export.
//
//   pnpm --filter @gmhlab/tokens script:color
//
// Reads material-theme.json (this directory; the builder's "Export > JSON")
// and writes ../src/color.css. No network.
//
// The output is Material Design 3's colour system under GMH Lab's prefix:
// M3's --md-ref-palette-* and --md-sys-color-* become --gmh-ref-palette-* and
// --gmh-color-*, role names unchanged. There is no second semantic layer on
// top — components use these roles directly.
//
// Standard contrast only: the `light` and `dark` schemes. The export's
// medium/high-contrast schemes are ignored on purpose.
//
// The builder tone-maps its source colours — GW Blue #033C5A comes back as a
// #28638A primary and GW Buff #D6BF91 as an ochre tertiary. GMH Lab's brand is
// fixed, so this script keeps M3's structure but not that drift:
//
//   1. Primary- and tertiary-family roles keep the *tone* (CIELAB L*) the
//      builder chose for them, but take the colour at that tone from the
//      export's own `palettes.primary` / `palettes.tertiary`, which hold the
//      source hues faithfully.
//   2. BRAND_PINS then override a few roles with the exact GW values, named
//      from GW (below) so each role's comment says which GW colour it is.
//   3. Every other role (secondary, neutrals, error) is the scheme value as
//      exported.
//
// Two additions M3 does not ship, both in M3's own shape:
//
//   - CUSTOM colours (success, warning, info). Each gets a tonal palette from
//     its seed (the seed's hue, chroma capped to the sRGB gamut at each tone)
//     and the four roles M3 gives a custom colour — x, on-x, x-container,
//     on-x-container — at the same tones the export uses for `error`.
//   - GMH roles. gold-rule: a gold hairline that still shows on paper.
//
// Two layers M3 does not ship, for the brand's navy:
//
//   - FIXED colours (--gmh-color-fixed-*): the same in both modes, for
//     artwork, light and pigment that must not flip — the navy hero
//     gradient, the gold and sky tile grounds, the logo's gold. Never text
//     or a surface a component sits on: put those in a navy island.
//   - The NAVY island (`.navy`): the dark scheme on a GW Blue surface. A navy
//     band, hero or sidebar sets the class and every role inside it is
//     re-declared — surface GW Blue, on-surface white, containers white lifts
//     of navy, accents and statuses at their dark-scheme tones, tertiary GW
//     Buff — so components inside use the ordinary roles and need no navy
//     variants. It is the same in light and dark mode. Do not nest paper
//     inside an island: close it instead.
//
// And GW's official palette itself, as reference swatches --gmh-ref-gw-*
// (communications.gwu.edu/brand-guidelines/color-palette, read 2026-12-02).
// Roles that are a GW colour alias these; the accents are art tones only,
// never UI roles.
//
// Finally every content-on-container pairing is measured, and the script
// refuses to write the file if one falls below its WCAG minimum.

import fs from "node:fs";

const SOURCE = "material-theme.json";
const OUT = "../src/color.css";

/* GW's official palette, as published. Core: Blue and Buff. Controlled
   spectrum: plus Potomac and Navy Yard (and white). The tints are GW's own
   listed values — Potomac's are exact mixes with white, Buff's are a few
   steps off one, so they are pinned rather than computed. Expressive accents
   lead art, never UI chrome, and partner with Navy Yard. */
const GW = {
  blue: "#033C5A",
  buff: "#D6BF91",
  "buff-80": "#DAC8A3",
  "buff-50": "#E8DDC6",
  "buff-20": "#F6F1E8",
  potomac: "#0075C8",
  "potomac-80": "#3391D3",
  "potomac-50": "#7FBAE3",
  "potomac-20": "#CCE3F4",
  "navy-yard": "#00223E",
  "row-house": "#EF4343",
  blossom: "#D1A0B9",
  parchment: "#FFEFAE",
  "blue-fog": "#52C9E8",
  patina: "#ADCAB8",
};

const BRAND_PINS = {
  light: {
    // GW Blue, exactly. Tone ~24 rather than M3's 40 — darker, and AAA
    // with white text.
    primary: "gw:blue",
    surfaceTint: "gw:blue",
    // GW Buff as the gold fill (buttons, badges, chips, grounds), with a
    // navy-ink label — GW allows only Blue, Navy Yard or black on Buff. Buff
    // is 1.7:1 on a light surface, so it is never text there (`tertiary`
    // carries gold text) and a hairline on paper is `gold-rule`.
    tertiaryContainer: "gw:buff",
    onTertiaryContainer: "palette:primary:10",
  },
  dark: {
    // The gold fill stays GW Buff after dark.
    tertiaryContainer: "gw:buff",
    onTertiaryContainer: "palette:primary:10",
  },
};

/* Status colours. Seeds are the hues the system used before M3 (Figma's
   green-500 / yellow-400 / blue-500). */
const CUSTOM = {
  success: "#14AE5C",
  warning: "#E8B931",
  // GW Potomac, the controlled spectrum's bright blue.
  info: "gw:potomac",
};

/* Custom-colour roles pinned to an exact GW value. Potomac itself is 4.6:1
   on the light surface and 4.8:1 under white text, so it is light `info`
   as is. It fails on GW Blue (2.4:1): never Potomac on a brand band. */
const CUSTOM_PINS = {
  light: { info: "gw:potomac" },
  dark: {},
};

/* GMH roles, as [light, dark] references to scheme roles. */
const GMH_ROLES = {
  // A gold hairline (link underlines, nav underlines, card and quote rules)
  // that still shows on paper, where Buff is 1.7:1: tertiary T60, about the
  // old #AA9868. After dark, Buff itself (10:1 on the dark surface).
  goldRule: ["palette:tertiary:60", "tertiaryContainer"],
};

/* Fixed colours: one value in both modes, emitted on :root only. */
const FIXED = {
  // GW Blue: the navy island's surface, and the light end of every navy
  // gradient (heroes, bands, the sidebar, navy tiles).
  navy: "gw:blue",
  // GW Navy Yard: the deep end of those gradients, the utility bar, photo
  // washes, and the ground GW pairs its expressive accents with.
  navyDeep: "gw:navy-yard",
  // GW Buff as light and pigment: the aurora, glows, gold tiles.
  gold: "gw:buff",
  // Buff 50%, the light end of every gold gradient (Buff to Buff would be flat).
  goldPale: "gw:buff-50",
  // The logo and crest's gold. The Center's lockup was drawn in the old GW
  // gold, and stays in it until GW re-issues it in Buff: frozen artwork, not
  // a UI colour.
  markGold: "#AA9868",
};
// Sky, the third pigment, is M3's own fixed role: primary-fixed-dim (T80).

/* The navy island: the dark scheme with its surfaces moved onto GW Blue.
   Lifts are white mixed into GW Blue in sRGB, as color-mix() would. */
const NAVY_LIFT = {
  surfaceContainerLowest: "gw:navy-yard",
  surfaceDim: "gw:navy-yard",
  surface: 0,
  background: 0,
  surfaceContainerLow: 4,
  surfaceContainer: 7,
  surfaceContainerHigh: 10,
  surfaceContainerHighest: 13,
  surfaceVariant: 13,
  surfaceBright: 13,
  outlineVariant: 18,
  outline: 40,
  onSurfaceVariant: 78,
};
const NAVY_PINS = {
  onSurface: "#FFFFFF",
  onBackground: "#FFFFFF",
  // Gold text and rules on navy are GW Buff itself (6.5:1 on GW Blue). GW
  // lists Buff and its tints as readable on Navy Yard and Blue.
  tertiary: "gw:buff",
  goldRule: "gw:buff",
};

const FAMILY = (role) =>
  /^(on)?(primary|inversePrimary|surfaceTint)|Primary/.test(role)
    ? "primary"
    : /^(on)?tertiary|Tertiary/.test(role)
      ? "tertiary"
      : null;

/* -- Colour maths (sRGB <-> CIELAB D65) ----------------------------------- */

const toLinear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toGamma = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);
const hexToRgb = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => v / 255);
};
const rgbToHex = (rgb) =>
  "#" + rgb.map((v) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, "0")).join("").toUpperCase();
const WHITE = [0.95047, 1, 1.08883];
const f = (t) => (t > 216 / 24389 ? Math.cbrt(t) : (24389 / 27 * t + 16) / 116);
const fInv = (t) => (t ** 3 > 216 / 24389 ? t ** 3 : (116 * t - 16) / (24389 / 27));
function hexToLab(hex) {
  const [r, g, b] = hexToRgb(hex).map(toLinear);
  const xyz = [
    0.4124564 * r + 0.3575761 * g + 0.1804375 * b,
    0.2126729 * r + 0.7151522 * g + 0.072175 * b,
    0.0193339 * r + 0.119192 * g + 0.9503041 * b,
  ].map((v, i) => f(v / WHITE[i]));
  return [116 * xyz[1] - 16, 500 * (xyz[0] - xyz[1]), 200 * (xyz[1] - xyz[2])];
}
function labToHex([L, a, b]) {
  const fy = (L + 16) / 116;
  const [x, y, z] = [fInv(fy + a / 500), fInv(fy), fInv(fy - b / 200)].map((v, i) => v * WHITE[i]);
  return rgbToHex(
    [
      3.2404542 * x - 1.5371385 * y - 0.4985314 * z,
      -0.969266 * x + 1.8760108 * y + 0.041556 * z,
      0.0556434 * x - 0.2040259 * y + 1.0572252 * z,
    ].map(toGamma),
  );
}
const luminance = (hex) => {
  const [r, g, b] = hexToRgb(hex).map(toLinear);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (x, y) => {
  const [hi, lo] = [luminance(x), luminance(y)].sort((p, q) => q - p);
  return (hi + 0.05) / (lo + 0.05);
};

/** The palette's colour at `tone` (L*), interpolating in Lab between stops. */
function paletteAt(palette, tone) {
  const stops = Object.keys(palette).map(Number).sort((a, b) => a - b);
  if (palette[tone]) return palette[tone].toUpperCase();
  const hi = stops.find((t) => t > tone);
  const lo = [...stops].reverse().find((t) => t < tone);
  const k = (tone - lo) / (hi - lo);
  const [A, B] = [hexToLab(palette[lo]), hexToLab(palette[hi])];
  return labToHex(A.map((v, i) => v + (B[i] - v) * k));
}

/* -- Build ---------------------------------------------------------------- */

const theme = JSON.parse(fs.readFileSync(SOURCE, "utf8"));
const kebab = (s) => s.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase());
const TONES = Object.keys(theme.palettes.primary).map(Number);

const inGamut = (lab) => {
  const fy = (lab[0] + 16) / 116;
  const [x, y, z] = [fInv(fy + lab[1] / 500), fInv(fy), fInv(fy - lab[2] / 200)].map((v, i) => v * WHITE[i]);
  return [
    3.2404542 * x - 1.5371385 * y - 0.4985314 * z,
    -0.969266 * x + 1.8760108 * y + 0.041556 * z,
    0.0556434 * x - 0.2040259 * y + 1.0572252 * z,
  ].every((v) => v >= -0.0005 && v <= 1.0005);
};

/* M3 palettes hold one chroma at every tone and let the gamut clip it; the
   export's brand palettes sit at ~23-29 (Lab). Status colours run a little
   more vivid than the brand, but not at their seeds' full chroma, which
   makes neon containers at T90. */
const CUSTOM_CHROMA = 36;

/** A tonal palette from a seed: the seed's Lab hue at each tone, at
    CUSTOM_CHROMA or the most the sRGB gamut allows there. */
function tonalPalette(seed) {
  const [, a, b] = hexToLab(seed);
  const chroma = Math.min(CUSTOM_CHROMA, Math.hypot(a, b));
  const [ua, ub] = [a / Math.hypot(a, b), b / Math.hypot(a, b)];
  const palette = {};
  for (const tone of TONES) {
    let lo = 0;
    let hi = chroma;
    for (let i = 0; i < 30; i++) {
      const mid = (lo + hi) / 2;
      if (inGamut([tone, ua * mid, ub * mid])) lo = mid;
      else hi = mid;
    }
    palette[tone] = labToHex([tone, ua * lo, ub * lo]);
  }
  return palette;
}

const palettes = { ...theme.palettes };
const gw = (value) => (value.startsWith("gw:") ? GW[value.slice(3)] : value);
for (const [name, seed] of Object.entries(CUSTOM)) palettes[name] = tonalPalette(gw(seed));

function resolve(value) {
  if (value.startsWith("gw:")) return GW[value.slice(3)].toUpperCase();
  if (!value.startsWith("palette:")) return value.toUpperCase();
  const [, name, tone] = value.split(":");
  return paletteAt(palettes[name], Number(tone));
}

const schemes = {};
const provenance = {};
for (const [index, mode] of ["light", "dark"].entries()) {
  schemes[mode] = {};
  provenance[mode] = {};
  const scheme = theme.schemes[mode];
  for (const [role, exported] of Object.entries(scheme)) {
    const family = FAMILY(role);
    let value = exported.toUpperCase();
    let note = "export";
    if (family) {
      const tone = Math.round(hexToLab(exported)[0]);
      value = paletteAt(palettes[family], tone);
      note = `${family} T${tone}`;
    }
    const pin = BRAND_PINS[mode][role];
    if (pin) {
      value = resolve(pin);
      note = pin.startsWith("gw:") ? `gw ${pin.slice(3)}` : pin.startsWith("palette:") ? pin.split(":").slice(1).join(" T") : "GW pin";
    }
    schemes[mode][role] = value;
    provenance[mode][role] = note;
  }

  // Custom colours sit at the tones the export uses for the error family.
  const errorTone = (role) => Math.round(hexToLab(scheme[role])[0] / 5) * 5;
  for (const name of Object.keys(CUSTOM)) {
    const Name = name[0].toUpperCase() + name.slice(1);
    for (const [role, errorRole] of [
      [name, "error"],
      [`on${Name}`, "onError"],
      [`${name}Container`, "errorContainer"],
      [`on${Name}Container`, "onErrorContainer"],
    ]) {
      const tone = errorTone(errorRole);
      schemes[mode][role] = paletteAt(palettes[name], tone);
      provenance[mode][role] = `${name} T${tone}`;
    }
    const pin = CUSTOM_PINS[mode][name];
    if (pin) {
      schemes[mode][name] = resolve(pin);
      provenance[mode][name] = `gw ${pin.slice(3)}`;
    }
  }

  for (const [role, refs] of Object.entries(GMH_ROLES)) {
    const ref = refs[index];
    const literal = ref.startsWith("#");
    const fromGw = ref.startsWith("gw:");
    schemes[mode][role] = ref.startsWith("palette:") || literal || fromGw ? resolve(ref) : schemes[mode][ref];
    provenance[mode][role] = literal
      ? "GW pin"
      : fromGw
        ? `gw ${ref.slice(3)}`
        : ref.startsWith("palette:")
          ? ref.split(":").slice(1).join(" T")
          : `= ${kebab(ref)}`;
  }
}

const mix = (a, b, pct) => {
  const [x, y] = [hexToRgb(a), hexToRgb(b)];
  return rgbToHex(x.map((v, i) => v * (1 - pct / 100) + y[i] * (pct / 100)));
};
schemes.navy = { ...schemes.dark };
provenance.navy = Object.fromEntries(Object.keys(schemes.dark).map((r) => [r, `= dark`]));
for (const [role, lift] of Object.entries(NAVY_LIFT)) {
  schemes.navy[role] = typeof lift === "string" ? resolve(lift) : mix(GW.blue, "#FFFFFF", lift);
  provenance.navy[role] = typeof lift === "string" ? `gw ${lift.slice(3)}` : lift ? `gw blue + white ${lift}%` : "gw blue";
}
for (const [role, pin] of Object.entries(NAVY_PINS)) {
  schemes.navy[role] = resolve(pin);
  provenance.navy[role] = pin.startsWith("gw:") ? `gw ${pin.slice(3)}` : "pin";
}
const fixed = Object.fromEntries(Object.entries(FIXED).map(([k, v]) => [k, resolve(v)]));

/* [foreground, background, minimum] — M3's content/container pairings, plus
   the accent text and outline uses the design system relies on. */
const PAIRS = [
  ["onPrimary", "primary", 4.5],
  ["onPrimaryContainer", "primaryContainer", 4.5],
  ["onSecondary", "secondary", 4.5],
  ["onSecondaryContainer", "secondaryContainer", 4.5],
  ["onTertiary", "tertiary", 4.5],
  ["onTertiaryContainer", "tertiaryContainer", 4.5],
  ["onError", "error", 4.5],
  ["onErrorContainer", "errorContainer", 4.5],
  ["onSurface", "surface", 4.5],
  ["onSurfaceVariant", "surface", 4.5],
  ["onSurfaceVariant", "surfaceContainerHighest", 4.5],
  ["inverseOnSurface", "inverseSurface", 4.5],
  ["primary", "surface", 4.5],
  ["primary", "surfaceContainerHighest", 4.5],
  ["tertiary", "surface", 4.5],
  ["error", "surface", 4.5],
  ["inversePrimary", "inverseSurface", 4.5],
  ["onPrimaryFixed", "primaryFixed", 4.5],
  ["onTertiaryFixed", "tertiaryFixed", 4.5],
  ["outline", "surface", 3],
  ...Object.keys(CUSTOM).flatMap((name) => {
    const Name = name[0].toUpperCase() + name.slice(1);
    return [
      [`on${Name}Container`, `${name}Container`, 4.5],
      [name, "surface", 3],
    ];
  }),
  ["onInfo", "info", 4.5],
  // A rule is non-text: WCAG's 3:1 for a meaningful graphic.
  ["goldRule", "surface", 3],
];

let failed = 0;
const report = [];
for (const mode of ["light", "dark", "navy"]) {
  for (const [fg, bg, min] of PAIRS) {
    const ratio = contrast(schemes[mode][fg], schemes[mode][bg]);
    const ok = ratio >= min;
    if (!ok) failed++;
    report.push(`${ok ? "ok  " : "FAIL"} ${mode.padEnd(5)} ${ratio.toFixed(2).padStart(6)}:1 (min ${min})  ${fg} on ${bg}`);
  }
}
console.log(report.join("\n"));
if (failed) {
  console.error(`\n${failed} pairing(s) below minimum — ${OUT} not written.`);
  process.exit(1);
}

/* -- Emit ----------------------------------------------------------------- */

const lines = [];
lines.push(
  "/* GMH Lab colour — GENERATED by scripts/color.mjs from",
  " * scripts/material-theme.json. Do not edit by hand; re-run",
  " * `pnpm --filter @gmhlab/tokens script:color`.",
  " *",
  " * Material Design 3's colour system under the --gmh- prefix:",
  " *   --gmh-ref-gw-*       GW's official palette, as published.",
  " *   --gmh-ref-palette-*  tonal palettes (the export's, plus success,",
  " *                        warning and info generated from their seeds).",
  " *   --gmh-color-*        the standard-contrast light (:root) and dark",
  " *                        (.dark) schemes, M3 role names unchanged, plus the",
  " *                        custom status roles and gold-rule.",
  " *   --gmh-color-fixed-*  the same in both modes: pigment for artwork and",
  " *                        light, never text or a component's surface.",
  " *   .navy                the navy island: the dark scheme on GW Blue, the",
  " *                        same in both modes. Set it on a navy band.",
  " *   .paper               back to the page's own scheme inside an island",
  " *                        (a light card on a navy band).",
  " * The comment on each role says where its value came from. */",
  "",
  ":root {",
);
for (const [name, hex] of Object.entries(GW)) lines.push(`  --gmh-ref-gw-${name}: ${hex.toUpperCase()};`);
lines.push("");
for (const [name, palette] of Object.entries(palettes)) {
  for (const tone of TONES) lines.push(`  --gmh-ref-palette-${name}${tone}: ${palette[tone].toUpperCase()};`);
  lines.push("");
}
lines.push("  /* fixed: both modes */");
for (const [name, value] of Object.entries(fixed)) lines.push(`  --gmh-color-fixed-${kebab(name)}: ${value};`);
lines.push("}", "", "/* light; .paper turns a card back to paper inside a navy island */", ":root,", ".paper {");
for (const [role, value] of Object.entries(schemes.light)) {
  lines.push(`  --gmh-color-${kebab(role)}: ${value}; /* ${provenance.light[role]} */`);
}
lines.push("}", "", ".dark,", ".dark .paper {");
for (const [role, value] of Object.entries(schemes.dark)) {
  lines.push(`  --gmh-color-${kebab(role)}: ${value}; /* ${provenance.dark[role]} */`);
}
lines.push("}", "", ".navy {", "  color-scheme: dark;", "  color: var(--gmh-color-on-surface);");
for (const [role, value] of Object.entries(schemes.navy)) {
  lines.push(`  --gmh-color-${kebab(role)}: ${value}; /* ${provenance.navy[role]} */`);
}
lines.push("}", "");
fs.writeFileSync(OUT, lines.join("\n"));
console.log(`\nwrote ${OUT}`);
