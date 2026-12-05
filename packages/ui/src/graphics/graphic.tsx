import { useId, type SVGProps } from "react";

/**
 * Props every kit graphic takes. Graphics are decoration by default — they are
 * `aria-hidden` unless given a `label`, in which case they become a labelled
 * `role="img"`. Give one a label only when the picture says something the
 * text beside it does not.
 */
export type GraphicProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  label?: string;
};

export function graphicA11y(label?: string) {
  return label
    ? ({ role: "img", "aria-label": label } as const)
    : ({ "aria-hidden": true } as const);
}

/**
 * A document-unique id for an SVG gradient, clip path or pattern. React's
 * `useId` output contains characters (`:`, `«`) that are awkward inside
 * `url(#…)`, so they are stripped. Unique ids matter here: two graphics on one
 * page sharing a gradient id would both paint the first one's.
 */
export function useSvgId(prefix: string): string {
  return `${prefix}-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
}

/**
 * The kit's person figure — head and shoulders on a 14x20 grid, drawn to the
 * logo's proportions: the gap between head and body is 0.3 of the head's
 * diameter (the mark's people: 39.5 units under a 130-unit head), and the
 * body's top is rounded to echo the head rather than a flat dome. The home
 * page's care-gap field draws the same figure as an outline, inset by half
 * its stroke so the silhouettes match — change both together. A nested <svg>
 * rather than a <symbol> + <use>, so it needs no id and inherits fill/stroke
 * from its parent group.
 */
export function Figure(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 14 20" overflow="visible" {...props}>
      <circle cx="7" cy="6" r="3.5" />
      <path d="M1.4 19 C1.4 14.4 3.2 11.6 7 11.6 C10.8 11.6 12.6 14.4 12.6 19 Z" />
    </svg>
  );
}
