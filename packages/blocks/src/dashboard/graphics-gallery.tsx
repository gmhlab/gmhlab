import {
  BRAND_SHAPES,
  BrandShape,
  CareRings,
  ContourGlobe,
  FigureBand,
  GmhCrestLogo,
  GmhMark,
  RESEARCH_GLYPHS,
  ResearchGlyph,
  cn,
} from "@gmhlab/ui";
import { Check, Code2, Download, ImageDown } from "lucide-react";
import { motion } from "motion/react";
import { type ReactNode, useRef, useState } from "react";
import { Item, PageHero, Panel, SectionTitle, Stagger } from "./kit";

type Ground = "paper" | "navy" | "gold";

const GROUNDS: { id: Ground; label: string }[] = [
  { id: "paper", label: "Paper" },
  { id: "navy", label: "Navy" },
  { id: "gold", label: "Gold" },
];

const PAINT = ["fill", "stroke", "stop-color", "stop-opacity", "opacity", "fill-opacity", "stroke-opacity", "stroke-width"] as const;

/**
 * Serialise an on-screen graphic with its computed colours baked in, so the
 * file looks the same in PowerPoint or Illustrator as it does here — the kit
 * paints with CSS custom properties that a standalone SVG can't resolve.
 */
export function bakeSvg(svg: SVGSVGElement): string {
  const clone = svg.cloneNode(true) as SVGSVGElement;
  const source = [svg, ...svg.querySelectorAll("*")];
  const target = [clone, ...clone.querySelectorAll("*")];
  source.forEach((el, i) => {
    const cs = getComputedStyle(el);
    const out = target[i] as SVGElement;
    for (const prop of PAINT) {
      const value = cs.getPropertyValue(prop);
      if (value && value !== "none" && !(prop.endsWith("opacity") && value === "1")) out.setAttribute(prop, value);
      else if (value === "none" && (prop === "fill" || prop === "stroke")) out.setAttribute(prop, "none");
    }
    out.removeAttribute("class");
    out.removeAttribute("style");
  });
  const box = svg.getBoundingClientRect();
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  clone.setAttribute("width", String(Math.round(box.width * 4)));
  clone.setAttribute("height", String(Math.round(box.height * 4)));
  clone.removeAttribute("aria-hidden");
  return `<?xml version="1.0" encoding="UTF-8"?>\n${new XMLSerializer().serializeToString(clone)}`;
}

function download(name: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: "image/svg+xml" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Rasterise a baked SVG to a transparent PNG `width` pixels wide. */
function downloadPng(name: string, svgText: string, width = 2400) {
  const url = URL.createObjectURL(new Blob([svgText], { type: "image/svg+xml" }));
  const img = new Image();
  img.onload = () => {
    const height = Math.round((width * img.naturalHeight) / img.naturalWidth);
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    canvas.getContext("2d")?.drawImage(img, 0, 0, width, height);
    URL.revokeObjectURL(url);
    canvas.toBlob((blob) => {
      if (!blob) return;
      const png = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = png;
      a.download = name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(png), 1000);
    }, "image/png");
  };
  img.src = url;
}

type Colourway = "full" | "reversed";

/** Every version of the logo: both drawings of the mark and the crest lockup. */
const LOGOS: { id: string; label: string; note: string; wide?: boolean; art: ReactNode }[] = [
  {
    id: "crest-lockup",
    label: "Crest lockup",
    note: "The full logo. Use it at 64px tall or more; below that, use the mark.",
    wide: true,
    art: <GmhCrestLogo href={undefined} aria-label="Center for Global Mental Health logo" />,
  },
  {
    id: "mark",
    label: "Mark",
    note: "The everyday mark, for small sizes: favicons, headers, slide corners.",
    art: <GmhMark variant="simple" />,
  },
  {
    id: "mark-detailed",
    label: "Mark, detailed",
    note: "Real coastlines. For large uses only: posters, covers, banners.",
    art: <GmhMark variant="detailed" />,
  },
];

const COLOURWAYS: { id: Colourway; label: string }[] = [
  { id: "full", label: "Full colour" },
  { id: "reversed", label: "Reversed" },
];

function LogoTile({ logo, colourway }: { logo: (typeof LOGOS)[number]; colourway: Colourway }) {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState<"svg" | "png" | null>(null);
  const label = `${logo.label}, ${colourway === "full" ? "full colour" : "reversed"}`;
  const file = `gmh-${logo.id}-${colourway === "full" ? "full-colour" : "reversed"}`;
  const baked = () => {
    const svg = ref.current?.querySelector("svg");
    return svg ? bakeSvg(svg) : null;
  };
  const flash = (kind: "svg" | "png") => {
    setDone(kind);
    setTimeout(() => setDone(null), 1400);
  };
  return (
    <Item>
      <Panel className="group overflow-hidden p-0">
        <div
          className={cn("lit-art grid place-items-center !rounded-none", logo.wide ? "aspect-[2/1] p-8" : "aspect-[4/3] px-10 pb-[3.25rem] pt-9")}
          data-tone={colourway === "reversed" ? "navy" : undefined}
          /* Full colour is shown on white in both themes: it is the light-background artwork. */
          style={colourway === "full" ? { background: "var(--lit-on-navy)" } : undefined}
        >
          {/* `inert`: the crest renders as a button, which must not be a focus stop here. */}
          {/* The marks sit smaller and high in the tile, with room beneath them. */}
          <div ref={ref} className={cn("dash-logo-art", logo.wide ? "w-full" : "w-[86%]")} data-colourway={colourway} inert>
            {logo.art}
          </div>
        </div>
        <div className="flex items-center justify-between gap-2 border-t border-outline-variant/60 px-4 py-3">
          <span className="min-w-0 text-sm font-semibold leading-tight">{label}</span>
          <span className="flex shrink-0 gap-1">
            <button
              type="button"
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-semibold text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
              aria-label={`Download ${label} as SVG`}
              onClick={() => {
                const svg = baked();
                if (!svg) return;
                download(`${file}.svg`, svg);
                flash("svg");
              }}
            >
              {done === "svg" ? <Check className="size-4 text-success" /> : <Download className="size-4" />}
              SVG
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-semibold text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
              aria-label={`Download ${label} as PNG`}
              onClick={() => {
                const svg = baked();
                if (!svg) return;
                downloadPng(`${file}.png`, svg);
                flash("png");
              }}
            >
              {done === "png" ? <Check className="size-4 text-success" /> : <ImageDown className="size-4" />}
              PNG
            </button>
          </span>
        </div>
      </Panel>
    </Item>
  );
}

function Tile({
  name,
  code,
  ground,
  children,
  wide = false,
}: {
  name: string;
  code: string;
  ground: Ground;
  children: ReactNode;
  wide?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState<"svg" | "code" | null>(null);
  const flash = (kind: "svg" | "code") => {
    setDone(kind);
    setTimeout(() => setDone(null), 1400);
  };
  return (
    <Item className={cn(wide && "sm:col-span-2")}>
      <Panel className="group overflow-hidden p-0">
        <div
          ref={ref}
          className={cn(
            "lit-art grid place-items-center !rounded-none p-6 transition-[transform,background] duration-500 group-hover:scale-[1.02]",
            wide ? "aspect-[2/1]" : "aspect-square",
          )}
          data-tone={ground === "paper" ? undefined : ground === "navy" ? "navy" : "gold"}
          style={ground === "paper" ? { background: "var(--gmh-color-surface)" } : undefined}
        >
          {children}
        </div>
        <div className="flex items-center justify-between gap-2 border-t border-outline-variant/60 px-4 py-3">
          <span className="truncate font-mono text-xs">{name}</span>
          <span className="flex gap-1">
            <button
              type="button"
              className="rounded-full p-2 text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
              aria-label={`Copy JSX for ${name}`}
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(code);
                  flash("code");
                } catch {}
              }}
            >
              {done === "code" ? <Check className="size-4 text-success" /> : <Code2 className="size-4" />}
            </button>
            <button
              type="button"
              className="rounded-full p-2 text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
              aria-label={`Download ${name} as SVG`}
              onClick={() => {
                const svg = ref.current?.querySelector("svg");
                if (!svg) return;
                download(`gmh-${name}-${ground}.svg`, bakeSvg(svg));
                flash("svg");
              }}
            >
              {done === "svg" ? <Check className="size-4 text-success" /> : <Download className="size-4" />}
            </button>
          </span>
        </div>
      </Panel>
    </Item>
  );
}

/**
 * The ground switcher for the kit pieces. Sticky under the shell's top bar,
 * a glass strip; each option shows a swatch of its ground, and the live one
 * is spelled out so it is clear what the downloads will look like.
 */
function GroundBar({ ground, onChange }: { ground: Ground; onChange: (g: Ground) => void }) {
  const current = GROUNDS.find((g) => g.id === ground)?.label ?? "";
  return (
    <div className="dash-ground-bar sticky top-[4.75rem] z-30 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-[1.75rem] border border-outline-variant/60 bg-surface/80 py-2 pl-5 pr-2 shadow-level2 backdrop-blur-xl">
      <p className="min-w-0 text-sm text-on-surface-variant">
        <span className="font-semibold text-on-surface">Ground</span>
        <span aria-hidden> · </span>
        <span>
          The glyphs, shapes and backdrops below show and download on{" "}
          <span className="font-semibold text-on-surface" aria-live="polite">
            {current.toLowerCase()}
          </span>
          .
        </span>
      </p>
      <div className="inline-flex rounded-full bg-surface-container-high/80 p-1" role="group" aria-label="Ground">
        {GROUNDS.map((g) => {
          const on = ground === g.id;
          return (
            <button
              key={g.id}
              type="button"
              aria-pressed={on}
              onClick={() => onChange(g.id)}
              className={cn(
                "relative isolate inline-flex items-center gap-2 rounded-full py-1.5 pl-2 pr-3.5 text-sm font-semibold transition-colors",
                on ? "text-on-primary" : "text-on-surface-variant hover:text-on-surface",
              )}
            >
              {on && <motion.span layoutId="dash-ground-pill" className="absolute inset-0 -z-10 rounded-full bg-primary shadow-level1" />}
              <span className="dash-ground-swatch" data-ground={g.id} aria-hidden />
              {g.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export type GraphicsGalleryProps = {
  title?: string;
  description?: string;
};

/**
 * Every graphic in the kit on the ground of your choice, each downloadable
 * as an SVG with that ground's colours baked in, or copyable as JSX.
 */
export function GraphicsGallery({
  title = "Graphics kit",
  description = "The logo, research glyphs, brand shapes and backdrops. Download the logo in either colourway; for the rest, pick a ground, then download any piece as an SVG in exactly those colours, or copy it as code.",
}: GraphicsGalleryProps) {
  const [ground, setGround] = useState<Ground>("paper");
  return (
    <div className="space-y-10">
      <PageHero eyebrow="Create" title={title} description={description} art={{ kind: "shape", name: "rising-rings" }} />

      <section>
        <SectionTitle
          title="Logo"
          description="Every version, in the designer's two colourways. Full colour goes on white or light backgrounds, reversed on navy or photos. Both download with a transparent background: SVG for print and design tools, PNG for Word, PowerPoint and the web."
        />
        {/* The crest across the row; the two marks side by side beneath it. */}
        <div className="grid gap-x-4 gap-y-8 lg:grid-cols-2">
          {LOGOS.map((logo) => (
            <div key={logo.id} className={cn(logo.wide && "lg:col-span-2")}>
              <p className="mb-3 text-sm text-on-surface-variant">
                <span className="font-semibold text-on-surface">{logo.label}.</span> {logo.note}
              </p>
              <Stagger className="grid gap-4 sm:grid-cols-2">
                {COLOURWAYS.map((c) => (
                  <LogoTile key={c.id} logo={logo} colourway={c.id} />
                ))}
              </Stagger>
            </div>
          ))}
        </div>
      </section>

      {/* The ground only paints the kit pieces, never the logo (whose two
          colourways are fixed), so its control heads them and stays pinned
          over them while they scroll, then leaves with the last one. */}
      <div className="space-y-10">
        <GroundBar ground={ground} onChange={setGround} />
        <section>
          <SectionTitle title="Research glyphs" description="One per research theme. 48-unit grid, 1.75 stroke, one gold accent." />
          <Stagger className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-6">
            {RESEARCH_GLYPHS.map((name) => (
              <Tile key={name} name={name} ground={ground} code={`<ResearchGlyph name="${name}" size={48} />`}>
                <ResearchGlyph name={name} size={88} />
              </Tile>
            ))}
          </Stagger>
        </section>

        <section>
          <SectionTitle title="Brand shapes" description="Duotone spot shapes for covers, slides and empty states." />
          <Stagger className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {BRAND_SHAPES.map((name) => (
              <Tile key={name} name={name} ground={ground} code={`<BrandShape name="${name}" size={96} />`}>
                <BrandShape name={name} size={120} />
              </Tile>
            ))}
          </Stagger>
        </section>

        <section>
          <SectionTitle title="Backdrops and bands" description="Large pieces for heroes and section breaks." />
          <Stagger className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Tile name="contour-globe" ground={ground} code={`<ContourGlobe centerpiece="mark" />`} wide>
              <div className="w-full max-w-md">
                <ContourGlobe centerpiece="mark" />
              </div>
            </Tile>
            <Tile name="care-rings" ground={ground} code={`<CareRings />`}>
              <div className="w-full max-w-[16rem]">
                <CareRings />
              </div>
            </Tile>
            <Tile name="figure-band" ground={ground} code={`<FigureBand />`}>
              <div className="w-full">
                <FigureBand />
              </div>
            </Tile>
          </Stagger>
        </section>
      </div>
    </div>
  );
}
