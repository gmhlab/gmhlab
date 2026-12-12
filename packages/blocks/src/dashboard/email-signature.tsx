import { Button, cn } from "@gmhlab/ui";
import { Check, ClipboardCopy, Code2 } from "lucide-react";
import { useMemo, useState } from "react";
import { GMH_DASHBOARD_COPY } from "../shared/gmh-copy";
import { toHex, useTokenColors } from "./brand-studio";
import { PageHero, Panel, SectionTitle } from "./kit";

export type SignatureDetails = {
  name: string;
  pronouns: string;
  title: string;
  unit: string;
  email: string;
  phone: string;
};

/** `hex` at `weight` over white — a navy-derived grey for small print. */
function tintOverWhite(hex: string, weight: number) {
  const n = Number.parseInt(hex.slice(1), 16);
  const ch = (shift: number) => Math.round(((n >> shift) & 255) * weight + 255 * (1 - weight));
  return `#${[16, 8, 0].map((sh) => ch(sh).toString(16).padStart(2, "0")).join("").toUpperCase()}`;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** The `tel:` address for a phone number as typed, or null if it isn't one.
 *  No country code is guessed, and an extension stays in the label only. */
function telHref(phone: string) {
  const main = phone.replace(/\s*(?:;|,|#|x|ext).*$/i, "").replace("(0)", "");
  const digits = main.replace(/\D/g, "");
  return digits.length >= 7 ? `tel:${/^\D*\+/.test(main) ? "+" : ""}${digits}` : null;
}

/** How the mark and the crest sit against the person's details. */
export type SignatureLayout = "rule" | "rule-mark" | "mark" | "compact" | "lockup";

/** Hosted PNGs of the mark and the crest lockup. Mail clients drop SVG and
 *  data URLs, so a logo has to be a real file at an absolute address. Dark
 *  inboxes recolour text but never images, so each logo sits on its own
 *  white tile: unseen on a light inbox, a white card on a dark one. */
export type SignatureImages = { mark: string; crest: string };

/** The organisation's site, linked in the contact line. `label` is what the
 *  reader sees (a bare host reads best: `example.org`). */
export type SignatureWebsite = { href: string; label: string };

/** Each PNG's width over its height, so `<img>` gets exact width and height
 *  attributes (Outlook ignores CSS sizing on images). */
const MARK_RATIO = 356 / 304;
const CREST_RATIO = 635 / 184;

/**
 * Roughly what a dark inbox (Gmail's app) does to a signature, for the
 * preview: dark text and rules flip to the same hue at the opposite lightness,
 * light ones stay, and images are left alone.
 */
function darkInboxHtml(html: string) {
  return html.replace(/((?:color:|solid )\s*)(#[0-9a-f]{6})/gi, (_, before: string, hex: string) => {
    const n = Number.parseInt(hex.slice(1), 16);
    const rgb = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    const sum = Math.max(...rgb) + Math.min(...rgb);
    // Adding the same amount to each channel's mirror keeps the hue.
    const flipped = sum < 255 ? rgb.map((c) => c + 255 - sum) : rgb;
    return `${before}rgb(${flipped.join(",")})`;
  });
}

export const SIGNATURE_LAYOUTS: { id: SignatureLayout; label: string; hint: string; logo: boolean }[] = [
  { id: "rule", label: "Rule", hint: "Type only, on a Buff rule. No images to load", logo: false },
  { id: "rule-mark", label: "Rule + mark", hint: "The rule, with the mark beside your name and role", logo: true },
  { id: "mark", label: "Mark", hint: "The mark in front, a Buff hairline between", logo: true },
  { id: "lockup", label: "Lockup", hint: "Your details over the Center's crest lockup", logo: true },
  { id: "compact", label: "Compact", hint: "A small mark and three short lines, for replies", logo: true },
];

/**
 * The signature as email-safe HTML: tables, inline styles, web-safe font
 * stacks, colours as literal hex (read from the tokens, since mail clients
 * can't resolve CSS variables), and logos as hosted PNGs with explicit sizes.
 * Logo layouts fall back to `rule` when no `images` are given. A `website`
 * joins the contact line, after the email and phone.
 */
export function signatureHtml(
  d: SignatureDetails,
  colors: { navy: string; gold: string },
  lines: string[],
  layout: SignatureLayout = "rule",
  images?: SignatureImages,
  website?: SignatureWebsite,
) {
  const muted = tintOverWhite(colors.navy, 0.72);
  const sans = "'Avenir Next', Avenir, 'Segoe UI', Arial, sans-serif";
  const serif = "Baskerville, 'Libre Baskerville', Georgia, serif";
  const table = `cellpadding="0" cellspacing="0" border="0" role="presentation" style="border-collapse:collapse;font-family:${sans};color:${colors.navy};font-size:13px;line-height:1.45"`;
  // The colour sits on an inner span too, for clients that restyle the `<a>`.
  const link = (href: string, label: string) =>
    `<a href="${esc(href)}" style="color:${colors.navy};text-decoration:none"><span style="color:${colors.navy};text-decoration:none">${esc(label)}</span></a>`;
  // Gmail and phones turn a bare number into a link in their own blue, so the
  // phone is linked here first, in navy.
  const tel = telHref(d.phone);
  const contact = [d.email && link(`mailto:${d.email}`, d.email), d.phone && (tel ? link(tel, d.phone) : esc(d.phone)), website && link(website.href, website.label)]
    .filter(Boolean)
    .join(` &nbsp;<span style="color:${colors.gold}">&middot;</span>&nbsp; `);
  const contactRow = (top: number) => (contact ? `<div style="margin-top:${top}px;font-size:12px">${contact}</div>` : "");
  const name = (size: number) =>
    `<div style="font-family:${serif};font-size:${size}px;line-height:1.2;color:${colors.navy}">${esc(d.name || "Your name")}${d.pronouns ? ` <span style="font-family:${sans};font-size:12px;color:${muted}">(${esc(d.pronouns)})</span>` : ""}</div>`;
  const role = `${d.title ? `<div style="font-weight:600">${esc(d.title)}</div>` : ""}${d.unit ? `<div>${esc(d.unit)}</div>` : ""}`;
  const orgLines = `<div style="margin-top:8px;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;font-weight:700">${esc(lines[0] ?? "")}</div>
${lines.slice(1).map((l) => `<div style="font-size:12px;color:${muted}">${esc(l)}</div>`).join("")}`;
  // Phones (and the preview's own reset) cap images at `max-width:100%`; with
  // a pixel height pinned, a capped logo squashes. The small mark refuses to
  // shrink (`max-width:none`, a `min-width`, a fixed-width cell); the wide
  // crest may shrink, but its height follows (`height:auto`). Outlook reads
  // the width/height attributes, not this CSS.
  const img = (src: string, alt: string, h: number, ratio: number, fluid = false) => {
    const w = Math.round(h * ratio);
    const size = fluid
      ? `width:${w}px;max-width:100%;height:auto`
      : `width:${w}px;min-width:${w}px;max-width:none;height:${h}px`;
    return `<img src="${esc(src)}" alt="${esc(alt)}" width="${w}" height="${h}" style="display:block;border:0;outline:none;text-decoration:none;${size}">`;
  };
  /** A cell exactly as wide as its logo. The gutter is the cell's padding only:
   *  mail clients add padding to this width (content-box), though the preview's
   *  reset doesn't, so counting it here doubles the gap once pasted. */
  const logoCell = (h: number) => `width="${Math.round(h * MARK_RATIO)}" valign="middle"`;
  const orgName = [lines[0], lines[lines.length - 1]].filter(Boolean).join(", ");

  if (layout === "mark" && images) {
    return `<table ${table}><tr>
<td ${logoCell(76)} style="padding:0 12px 0 0">${img(images.mark, orgName, 76, MARK_RATIO)}</td>
<td valign="middle" style="border-left:1px solid ${colors.gold};padding:2px 0 2px 16px">
${name(18)}
${role}
${orgLines}
${contactRow(8)}
</td></tr></table>`;
  }

  if (layout === "lockup" && images) {
    // The crest already says the Center and the university; only the lines
    // between those two (the school) still need setting in type.
    const between = lines.slice(1, -1);
    return `<table ${table}>
<tr><td style="padding:0 0 12px">
${name(19)}
${role}
${contactRow(6)}
</td></tr>
<tr><td style="border-top:1px solid ${colors.gold};padding:12px 0 0">${img(images.crest, orgName, 74, CREST_RATIO, true)}</td></tr>
${between.length ? `<tr><td style="padding:6px 0 0;font-size:11px;letter-spacing:0.4px;color:${muted}">${between.map(esc).join(" &middot; ")}</td></tr>` : ""}
</table>`;
  }

  if (layout === "compact" && images) {
    // Fixed line heights so the mark can match the text block exactly.
    const rows = [22, 16, ...(contact ? [18] : [])];
    const h = rows.reduce((a, b) => a + b, 0);
    return `<table ${table}><tr>
<td ${logoCell(h)} style="padding:0 8px 0 0">${img(images.mark, orgName, h, MARK_RATIO)}</td>
<td valign="middle">
<div style="line-height:22px"><span style="font-family:${serif};font-size:16px;color:${colors.navy}">${esc(d.name || "Your name")}</span>${d.title ? `<span style="color:${colors.gold}"> &nbsp;|&nbsp; </span><span style="font-weight:600">${esc(d.title)}</span>` : ""}</div>
<div style="font-size:11px;line-height:16px;letter-spacing:0.4px;color:${muted}">${esc(orgName)}</div>
${contact ? `<div style="margin-top:2px;font-size:12px;line-height:16px">${contact}</div>` : ""}
</td></tr></table>`;
  }

  if (layout === "rule-mark" && images) {
    // Fixed line heights so the mark spans exactly the name and the role.
    const rows = [24, ...(d.title ? [19] : [])];
    const h = rows.reduce((a, b) => a + b, 0);
    return `<table ${table}>
<tr><td style="border-left:3px solid ${colors.gold};padding:2px 0 2px 14px">
<table ${table}><tr>
<td ${logoCell(h)} style="padding:0 8px 0 0">${img(images.mark, orgName, h, MARK_RATIO)}</td>
<td valign="middle">
<div style="font-family:${serif};font-size:18px;line-height:24px;color:${colors.navy}">${esc(d.name || "Your name")}${d.pronouns ? ` <span style="font-family:${sans};font-size:12px;line-height:12px;color:${muted}">(${esc(d.pronouns)})</span>` : ""}</div>
${d.title ? `<div style="font-weight:600;line-height:19px">${esc(d.title)}</div>` : ""}
</td></tr></table>
${d.unit ? `<div>${esc(d.unit)}</div>` : ""}
${orgLines}
${contactRow(8)}
</td></tr></table>`;
  }

  return `<table ${table}>
<tr><td style="border-left:3px solid ${colors.gold};padding:2px 0 2px 14px">
${name(18)}
${role}
${orgLines}
${contactRow(8)}
</td></tr></table>`;
}

export type EmailSignatureBuilderProps = {
  defaults: Partial<SignatureDetails>;
  /** The organisation lines under the person. Defaults to the Center's. */
  lines?: string[];
  title?: string;
  description?: string;
  /** Paths to the hosted mark and crest PNGs, for the preview. Without them
   *  only the type-only `rule` layout is offered. */
  images?: SignatureImages;
  /** The public origin prefixed to `images` in the copied HTML, so pasted
   *  signatures load the logos from the live site, whatever host the
   *  workspace is open on. Defaults to the page's own origin. */
  assetOrigin?: string;
  /** The organisation's site, added to every layout's contact line. No
   *  default: it is the adopting organisation's address, not GMH Lab's. */
  website?: SignatureWebsite;
  /** The layout selected first. Defaults to `mark` when there are images. */
  defaultLayout?: SignatureLayout;
};

/** Fill in the form, copy a signature that pastes into Outlook and Gmail. */
export function EmailSignatureBuilder({
  defaults,
  lines = [GMH_DASHBOARD_COPY.organisation, GMH_DASHBOARD_COPY.school, GMH_DASHBOARD_COPY.institution],
  title = "Email signature",
  description = "One consistent sign-off for everyone. Pick a layout, fill in your details, copy, and paste into your mail settings.",
  images,
  assetOrigin,
  website,
  defaultLayout,
}: EmailSignatureBuilderProps) {
  const layouts = SIGNATURE_LAYOUTS.filter((l) => images || !l.logo);
  const [layout, setLayout] = useState<SignatureLayout>(defaultLayout ?? (images ? "mark" : "rule"));
  const [d, setD] = useState<SignatureDetails>({
    name: "",
    pronouns: "",
    title: "",
    unit: "",
    email: "",
    phone: "",
    ...defaults,
  });
  const [copied, setCopied] = useState<"rich" | "html" | null>(null);
  const [dark, setDark] = useState(false);
  const tokens = useTokenColors(["--gmh-color-fixed-navy", "--gmh-color-tertiary-container"]);
  const colors = useMemo(
    () => ({
      navy: tokens["--gmh-color-fixed-navy"] ? toHex(tokens["--gmh-color-fixed-navy"]!) : "",
      gold: tokens["--gmh-color-tertiary-container"] ? toHex(tokens["--gmh-color-tertiary-container"]!) : "",
    }),
    [tokens],
  );
  const preview = (l: SignatureLayout) => (colors.navy ? signatureHtml(d, colors, lines, l, images, website) : "");
  const html = useMemo(() => {
    if (!colors.navy) return "";
    const origin = assetOrigin ?? (typeof window === "undefined" ? "" : window.location.origin);
    const abs = images && { mark: new URL(images.mark, origin).href, crest: new URL(images.crest, origin).href };
    return signatureHtml(d, colors, lines, layout, abs, website);
  }, [d, colors, lines, layout, images, assetOrigin, website]);

  const flash = (kind: "rich" | "html") => {
    setCopied(kind);
    setTimeout(() => setCopied(null), 1600);
  };

  const copyRich = async () => {
    try {
      await navigator.clipboard.write([
        new ClipboardItem({
          "text/html": new Blob([html], { type: "text/html" }),
          "text/plain": new Blob([[d.name, d.title, d.unit, ...lines, d.email, d.phone, website?.label].filter(Boolean).join("\n")], { type: "text/plain" }),
        }),
      ]);
      flash("rich");
    } catch {
      // Older browsers: fall back to the HTML source.
      await navigator.clipboard.writeText(html).catch(() => {});
      flash("html");
    }
  };

  const field = (key: keyof SignatureDetails, label: string, hint?: string) => (
    <label className="block">
      <span className="mb-1.5 flex justify-between text-sm font-semibold">
        {label}
        {hint && <span className="font-normal text-on-surface-variant">{hint}</span>}
      </span>
      <input
        value={d[key]}
        onChange={(e) => setD((v) => ({ ...v, [key]: e.target.value }))}
        className="h-11 w-full rounded-2xl border border-outline-variant bg-surface-container-lowest px-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/15"
      />
    </label>
  );

  return (
    <div className="space-y-10">
      <PageHero eyebrow="Create" title={title} description={description} art={{ kind: "shape", name: "pill" }} />
      <div className="grid gap-6 xl:grid-cols-[24rem_minmax(0,1fr)]">
        <Panel className="space-y-4 p-6">
          {field("name", "Name")}
          {field("pronouns", "Pronouns", "optional")}
          {field("title", "Role")}
          {field("unit", "Project or team", "optional")}
          {field("email", "Email")}
          {field("phone", "Phone", "optional")}
        </Panel>
        <div className="space-y-4">
          {layouts.length > 1 && (
            <div role="radiogroup" aria-label="Layout" className="grid grid-cols-2 gap-3 sm:grid-cols-5">
              {layouts.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  role="radio"
                  aria-checked={layout === l.id}
                  onClick={() => setLayout(l.id)}
                  className={cn(
                    "flex flex-col rounded-xl text-left ring-1 transition",
                    layout === l.id
                      ? "bg-surface-container-lowest shadow-level2 ring-2 ring-primary"
                      : "bg-surface-container-low ring-outline-variant hover:ring-outline",
                  )}
                >
                  <span className="flex h-full items-start gap-2 px-3 py-3">
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold">{l.label}</span>
                      <span className="block text-xs text-on-surface-variant">{l.hint}</span>
                    </span>
                    {layout === l.id && <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />}
                  </span>
                </button>
              ))}
            </div>
          )}
          <SectionTitle
            title="Preview"
            action={
              <div className="flex rounded-full bg-surface-container-high p-1 text-sm font-semibold">
                {[false, true].map((v) => (
                  <button
                    key={String(v)}
                    type="button"
                    aria-pressed={dark === v}
                    onClick={() => setDark(v)}
                    className={cn("rounded-full px-3 py-1", dark === v ? "bg-primary text-on-primary" : "text-on-surface-variant")}
                  >
                    {v ? "Dark inbox" : "Light inbox"}
                  </button>
                ))}
              </div>
            }
          />
          <div className={cn("overflow-x-auto rounded-[28px] p-4 shadow-level2 sm:p-8 ring-1 ring-outline-variant transition-colors", dark ? "bg-neutral-900" : "bg-white")}>
            <div className="w-max min-w-full" dangerouslySetInnerHTML={{ __html: dark ? darkInboxHtml(preview(layout)) : preview(layout) }} />
          </div>
          <div className="flex flex-wrap gap-3">
            <Button size="lg" className="lit-shine" onClick={copyRich} disabled={!html}>
              {copied === "rich" ? <Check aria-hidden /> : <ClipboardCopy aria-hidden />}
              {copied === "rich" ? "Copied — paste it into your mail settings" : "Copy signature"}
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={async () => {
                await navigator.clipboard.writeText(html).catch(() => {});
                flash("html");
              }}
            >
              {copied === "html" ? <Check aria-hidden /> : <Code2 aria-hidden />} Copy HTML
            </Button>
          </div>
          <Panel className="p-5 text-sm text-on-surface-variant">
            <strong className="text-on-surface">Outlook:</strong> Settings → Mail → Compose and reply → Email signature, then paste.{" "}
            <strong className="text-on-surface">Gmail:</strong> Settings → See all settings → General → Signature, then paste.
          </Panel>
        </div>
      </div>
    </div>
  );
}
