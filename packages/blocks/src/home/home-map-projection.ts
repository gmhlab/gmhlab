/**
 * The map's projection: Equal Earth (Šavrič, Patterson and Jenny, 2018),
 * turned 11° east so the Bering Strait is not split across the two edges.
 *
 * Equal-area on purpose. On the usual web map Africa and South Asia, where
 * most of a global-health portfolio sits, are drawn far smaller than they are
 * next to Europe and North America; here every dot is the same area of land.
 *
 * Coordinates are in globe radii, x right and **y down**, like the canvas.
 * `scripts/world-dots.mjs` samples the land through the same formula: change
 * one and the other has to follow.
 */
const A1 = 1.340264;
const A2 = -0.081106;
const A3 = 0.000893;
const A4 = 0.003796;
const M = Math.sqrt(3) / 2;
const RAD = Math.PI / 180;
const CENTRAL_MERIDIAN = 11;

/** Node and the browser can differ in a sine's last digit, and these numbers
    are in the server's HTML: round, or the page fails to hydrate. */
const round = (n: number) => Math.round(n * 1e5) / 1e5;

export type MapPoint = { x: number; y: number };

export function projectLatLng(lat: number, lng: number): MapPoint {
  const lambda = ((((lng - CENTRAL_MERIDIAN + 540) % 360) + 360) % 360 - 180) * RAD;
  const t = Math.asin(M * Math.sin(lat * RAD));
  const t2 = t * t;
  const t6 = t2 * t2 * t2;
  return {
    x: round((lambda * Math.cos(t)) / (M * (A1 + 3 * A2 * t2 + t6 * (7 * A3 + 9 * A4 * t2)))),
    y: round(-t * (A1 + A2 * t2 + t6 * (A3 + A4 * t2))),
  };
}
