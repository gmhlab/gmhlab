import type { MapLand } from "./home-map-land";
import type { MapPoint } from "./home-map-projection";

/**
 * The home map's canvas: land as a field of dots, the light that travels
 * through them, the lines between a project's sites, and the camera.
 *
 * No React and no DOM beyond its canvas. The component owns the markers and
 * labels (real elements, so they are text and buttons); `onFrame` hands it
 * the camera so they ride along.
 *
 * The loop runs only while something moves and stops by itself, so a map
 * nobody is touching costs nothing.
 */

export type MapRect = { left: number; top: number; width: number; height: number };
/** Screen = world * k + (tx, ty), in CSS pixels from the canvas's corner. */
export type MapCamera = { k: number; tx: number; ty: number };

export type MapFocus = {
  points: MapPoint[];
  /** ISO codes of the countries whose dots stay lit. */
  countries: string[];
  /** The work is everywhere: all the land glows and the camera stays back. */
  worldwide?: boolean;
  /** Join the points to each other. */
  linked?: boolean;
};

type Arc = { from: MapPoint; via: MapPoint; to: MapPoint };
type Rgb = [number, number, number];

const LEVELS = 20;
/** Furthest in the camera goes, in px per globe radius: Nepal at about a
    quarter of a desktop map's width. */
const MAX_K = 1800;
/** A level's dot spacing, in px, over which the next finer one fades in. */
const FINE_FROM = 11;
const FINE_TO = 19;
const RIPPLE_MS = 2600;
const RIPPLE_EVERY_MS = 3800;
const ARC_DELAY_MS = 350;
const ARC_MS = 1100;
const POINTER_PX = 96;

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const smooth = (v: number) => {
  const t = clamp(v, 0, 1);
  return t * t * (3 - 2 * t);
};

export class HomeMapEngine {
  private ctx: CanvasRenderingContext2D;
  private size = { width: 0, height: 0 };
  private view: MapRect = { left: 0, top: 0, width: 1, height: 1 };

  private count = 0;
  private x = new Float32Array(0);
  private y = new Float32Array(0);
  /** 0, 1 or 2: how close the camera has to be for a dot to show. */
  private level = new Uint8Array(0);
  private code: string[] = [];
  /** Steady light per dot, eased toward 0 or 1. */
  private lit = new Float32Array(0);
  /** Distance to the focus's nearest point: when the wave reaches a dot. */
  private reach = new Float32Array(0);
  private goal = new Float32Array(0);
  private step = 0;
  private world = { x0: -2.7, x1: 2.7, y0: -1.3, y1: 1.1 };

  private focus: MapFocus | null = null;
  private hovered: string | null = null;
  private arcs: Arc[] = [];
  private since = 0;

  private cam = { x: 0, y: 0, k: 0 };
  private speed = { x: 0, y: 0, k: 0 };
  private aim = { x: 0, y: 0, k: 1 };

  private pointer: { x: number; y: number } | null = null;
  private pointerGlow = 0;

  private frame = 0;
  private last = 0;
  private running = false;
  private ambient = false;

  private ramp: string[] = [];
  private gold = "";
  private spark = "";

  constructor(
    private canvas: HTMLCanvasElement,
    private reduced: boolean,
    private onFrame: (camera: MapCamera) => void,
  ) {
    this.ctx = canvas.getContext("2d")!;
    this.readColours();
  }

  /* ── Set-up ──────────────────────────────────────────────────────── */

  /** The dots' colours come from the tokens, never from this file. They are
      fixed colours, the same in light and dark mode, so one reading holds. */
  private readColours() {
    const style = getComputedStyle(this.canvas);
    const token = (name: string): Rgb => {
      const hex = style.getPropertyValue(name).trim().replace("#", "");
      const n = Number.parseInt(hex, 16);
      return hex.length === 6 && !Number.isNaN(n)
        ? [(n >> 16) & 255, (n >> 8) & 255, n & 255]
        : [255, 255, 255];
    };
    const land = token("--gmh-color-primary-fixed-dim");
    const gold = token("--gmh-color-fixed-gold");
    const pale = token("--gmh-color-fixed-gold-pale");
    const mix = (a: Rgb, b: Rgb, t: number) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
    this.ramp = Array.from({ length: LEVELS }, (_, i) => {
      const v = i / (LEVELS - 1);
      const rgb = v < 0.7 ? mix(land, gold, smooth(v / 0.45)) : mix(gold, pale, (v - 0.7) / 0.3);
      return `rgb(${rgb.join(" ")} / ${(0.27 + 0.73 * smooth(v / 0.65)).toFixed(3)})`;
    });
    this.gold = `rgb(${gold.join(" ")} / 0.75)`;
    this.spark = `rgb(${pale.join(" ")})`;
  }

  load(land: MapLand) {
    this.count = land.x.length;
    this.step = land.step;
    this.x = Float32Array.from(land.x);
    this.y = Float32Array.from(land.y);
    this.level = Uint8Array.from(land.level);
    this.code = land.code;
    this.lit = new Float32Array(this.count);
    this.goal = new Float32Array(this.count);
    this.reach = new Float32Array(this.count);
    this.world = land.frame;
    this.applyFocus();
    this.land();
  }

  /** `view` is the part of the canvas the camera composes into; the land
      runs on past it to the canvas's edges. */
  resize(width: number, height: number, view: MapRect) {
    const turned = Math.abs(view.width - this.view.width) > 1;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.size = { width, height };
    this.view = view;
    this.canvas.width = Math.round(width * dpr);
    this.canvas.height = Math.round(height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.aimCamera();
    // A new width is a new layout, so cut to it. A nudge in height (the card
    // below taking another line) must not cut short a flight in progress.
    if (turned || !this.cam.k) this.land();
    this.draw(performance.now());
    this.wake();
  }

  destroy() {
    cancelAnimationFrame(this.frame);
    this.running = false;
  }

  /* ── What the component says ─────────────────────────────────────── */

  setFocus(focus: MapFocus | null) {
    this.focus = focus;
    this.applyFocus();
    this.wake();
  }

  /** Lights a country without moving the camera: the map must never slide
      out from under the pointer that is reading it. */
  setHovered(code: string | null) {
    this.hovered = code;
    this.wake();
  }

  /** Whether waves keep coming (the tour is playing) or each focus gets one. */
  setAmbient(on: boolean) {
    this.ambient = on && !this.reduced;
    this.wake();
  }

  setPointer(at: { x: number; y: number } | null) {
    if (at) this.pointer = at;
    this.pointerGlow = at ? Math.max(this.pointerGlow, 0.01) : Math.min(this.pointerGlow, 0.99);
    this.pointerOn = Boolean(at) && !this.reduced;
    this.wake();
  }
  private pointerOn = false;

  toScreen(p: MapPoint, settled = false) {
    const { k, tx, ty } = this.camera(settled ? this.aim : this.cam);
    return { x: p.x * k + tx, y: p.y * k + ty };
  }

  /* ── Focus ───────────────────────────────────────────────────────── */

  private applyFocus() {
    const { focus } = this;
    this.since = performance.now();
    this.arcs = focus?.linked ? linkPoints(focus.points) : [];
    const lit = new Set(focus?.countries);
    for (let i = 0; i < this.count; i++) {
      this.goal[i] = lit.has(this.code[i]) ? 1 : focus?.worldwide ? 0.42 : 0;
      let nearest = Infinity;
      for (const p of focus?.points ?? []) {
        nearest = Math.min(nearest, Math.hypot(this.x[i] - p.x, this.y[i] - p.y));
      }
      this.reach[i] = nearest;
    }
    this.aimCamera();
    if (this.reduced) this.land();
  }

  private aimCamera() {
    const { view, world, focus } = this;
    const fit = (x0: number, x1: number, y0: number, y1: number) =>
      Math.min(view.width / (x1 - x0), view.height / (y1 - y0));
    const whole = fit(world.x0, world.x1, world.y0, world.y1);
    // On a phone the whole world is a smudge: let the Pacific run off the sides.
    const back = whole * (view.width < 640 ? 1.22 : 1);

    if (!focus || focus.worldwide || focus.points.length === 0) {
      this.aim = {
        x: (world.x0 + world.x1) / 2,
        y: (world.y0 + world.y1) / 2,
        k: back,
      };
      return;
    }
    const xs = focus.points.map((p) => p.x);
    const ys = focus.points.map((p) => p.y);
    const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
    // Room for the labels and for enough coastline to know where you are.
    const padX = Math.max(0.17, (x1 - x0) * 0.2);
    const padY = Math.max(0.17, (y1 - y0) * 0.24);
    const k = fit(x0 - padX, x1 + padX, y0 - padY, y1 + padY);
    this.aim = {
      x: (x0 + x1) / 2,
      y: (y0 + y1) / 2,
      k: clamp(k, back, MAX_K),
    };
  }

  private land() {
    this.cam = { ...this.aim };
    this.speed = { x: 0, y: 0, k: 0 };
  }

  private camera(at: { x: number; y: number; k: number }): MapCamera {
    const { view } = this;
    return {
      k: at.k,
      tx: view.left + view.width / 2 - at.x * at.k,
      ty: view.top + view.height / 2 - at.y * at.k,
    };
  }

  /* ── The loop ────────────────────────────────────────────────────── */

  private wake() {
    if (this.running || !this.count) return;
    this.running = true;
    this.last = performance.now();
    this.frame = requestAnimationFrame(this.tick);
  }

  stop() {
    cancelAnimationFrame(this.frame);
    this.running = false;
  }
  start() {
    this.wake();
  }

  private tick = (now: number) => {
    // A long gap (a hidden tab) must not fling the springs.
    const dt = Math.min((now - this.last) / 1000, 0.05);
    this.last = now;
    const flying = this.fly(dt);
    const changing = this.light(dt, now);
    this.draw(now);
    const settling = now - this.since < RIPPLE_MS + ARC_MS;
    const glowing = this.pointerOn || this.pointerGlow > 0;
    if (flying || changing || glowing || (settling && !this.reduced) || this.ambient) {
      this.frame = requestAnimationFrame(this.tick);
    } else {
      this.running = false;
    }
  };

  /** Critically damped springs, so a new aim mid-flight bends the path
      instead of restarting it. On a long trip the zoom is held back until the
      camera is nearly there: it lifts, crosses, and comes down. */
  private fly(dt: number) {
    if (this.reduced) return false;
    const { cam, speed, aim, view } = this;
    const far = Math.hypot(aim.x - cam.x, aim.y - cam.y);
    const lift = far > 0.02 ? (view.width * 0.62) / far : Infinity;
    const goal = { x: aim.x, y: aim.y, k: Math.log(Math.max(Math.min(aim.k, lift), Math.min(aim.k, this.floor()))) };
    const spring = (value: number, velocity: number, target: number, w: number) => {
      const a = w * w * (target - value) - 2 * w * velocity;
      const v = velocity + a * dt;
      return [value + v * dt, v] as const;
    };
    [cam.x, speed.x] = spring(cam.x, speed.x, goal.x, 4.6);
    [cam.y, speed.y] = spring(cam.y, speed.y, goal.y, 4.6);
    const [k, v] = spring(Math.log(cam.k), speed.k, goal.k, 4.2);
    cam.k = Math.exp(k);
    speed.k = v;
    const still =
      far * cam.k < 0.2 &&
      Math.abs(Math.log(aim.k / cam.k)) < 0.0006 &&
      Math.hypot(speed.x, speed.y) * cam.k < 1;
    if (still) this.land();
    return !still;
  }

  private floor() {
    const { view, world } = this;
    return Math.min(view.width / (world.x1 - world.x0), view.height / (world.y1 - world.y0));
  }

  /** World distance the wave front has covered `ms` after it set out. Set by
      the width of the view, so it crosses the map at one pace at any zoom. */
  private front(ms: number) {
    const span = this.view.width / this.aim.k;
    const t = ms / RIPPLE_MS;
    return span * (0.15 * t + 0.75 * t * t ** 0.2);
  }

  private light(dt: number, now: number) {
    const front = this.reduced ? Infinity : this.front(now - this.since);
    const up = 1 - Math.exp(-dt * 7);
    const down = 1 - Math.exp(-dt * 4.5);
    let changing = false;
    for (let i = 0; i < this.count; i++) {
      let target = this.reach[i] <= front || !this.focus ? this.goal[i] : 0;
      if (this.hovered && this.code[i] === this.hovered) target = Math.max(target, 0.8);
      const gap = target - this.lit[i];
      if (Math.abs(gap) < 0.004) {
        this.lit[i] = target;
        continue;
      }
      changing = true;
      this.lit[i] += this.reduced ? gap : gap * (gap > 0 ? up : down);
    }
    this.pointerGlow = this.pointerOn
      ? Math.min(1, this.pointerGlow + dt * 5)
      : Math.max(0, this.pointerGlow - dt * 3);
    return changing;
  }

  /* ── Drawing ─────────────────────────────────────────────────────── */

  private draw(now: number) {
    const { ctx, size } = this;
    const camera = this.camera(this.cam);
    const { k, tx, ty } = camera;
    ctx.clearRect(0, 0, size.width, size.height);

    // Level of detail: each finer grid comes up as the camera goes in, and
    // the dots already there shrink to match it.
    const widest = this.step * 4 * k;
    const up1 = smooth((widest - FINE_FROM) / (FINE_TO - FINE_FROM));
    const up2 = smooth((widest / 2 - FINE_FROM) / (FINE_TO - FINE_FROM));
    const shown = [1, up1, up2];
    const radius = Math.min((widest / 2 ** (up1 + up2)) * 0.3, 4.6);

    const elapsed = now - this.since;
    const waves: { front: number; strength: number }[] = [];
    if (!this.reduced && this.focus) {
      const age = this.ambient ? elapsed % RIPPLE_EVERY_MS : elapsed;
      if (age < RIPPLE_MS) {
        const first = elapsed < RIPPLE_EVERY_MS;
        const left = 1 - age / RIPPLE_MS;
        waves.push({ front: this.front(age), strength: (first ? 0.85 : 0.45) * left ** 1.3 });
      }
    }
    const band = (this.view.width / this.aim.k) * 0.045;

    const { pointer, pointerGlow } = this;
    const paths: (Path2D | undefined)[] = new Array(LEVELS);
    const margin = radius * 2;
    for (let i = 0; i < this.count; i++) {
      const presence = shown[this.level[i]];
      if (presence <= 0.02) continue;
      const sx = this.x[i] * k + tx;
      const sy = this.y[i] * k + ty;
      if (sx < -margin || sy < -margin || sx > size.width + margin || sy > size.height + margin) continue;

      let swell = 0;
      for (const wave of waves) {
        const off = (this.reach[i] - wave.front) / band;
        if (off > -3 && off < 2) {
          // Sharp at the front, trailing behind it.
          swell += wave.strength * Math.exp(off > 0 ? -off * off * 2.4 : -off * off * 0.55);
        }
      }
      if (pointer && pointerGlow > 0) {
        const d = Math.hypot(sx - pointer.x, sy - pointer.y) / POINTER_PX;
        if (d < 1) swell += pointerGlow * 0.5 * (1 - d) ** 2;
      }
      const value = clamp(this.lit[i] * 0.72 + swell, 0, 1);
      const r = radius * (1 + this.lit[i] * 0.16 + swell * 0.55) * presence;
      const level = Math.round(value * (LEVELS - 1));
      const path = (paths[level] ??= new Path2D());
      path.moveTo(sx + r, sy);
      path.arc(sx, sy, r, 0, Math.PI * 2);
    }
    paths.forEach((path, level) => {
      if (!path) return;
      ctx.fillStyle = this.ramp[level];
      ctx.fill(path);
    });

    this.drawArcs(camera, elapsed);
    this.onFrame(camera);
  }

  private drawArcs({ k, tx, ty }: MapCamera, elapsed: number) {
    const { ctx } = this;
    const drawn = this.reduced ? 1 : smooth((elapsed - ARC_DELAY_MS) / ARC_MS);
    if (!this.arcs.length || drawn <= 0) return;
    ctx.lineCap = "round";
    this.arcs.forEach(({ from, via, to }, n) => {
      const at = (t: number) => {
        const u = 1 - t;
        return [
          (u * u * from.x + 2 * u * t * via.x + t * t * to.x) * k + tx,
          (u * u * from.y + 2 * u * t * via.y + t * t * to.y) * k + ty,
        ] as const;
      };
      ctx.beginPath();
      ctx.moveTo(...at(0));
      for (let i = 1; i <= 48; i++) ctx.lineTo(...at((i / 48) * drawn));
      ctx.strokeStyle = this.gold;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // A spark leads the line out, then keeps crossing while the tour plays.
      const cycle = (elapsed / 3000 + n * 0.37) % 1;
      const t = drawn < 1 ? drawn : this.ambient ? cycle : null;
      if (t === null || this.reduced) return;
      ctx.fillStyle = this.spark;
      ctx.beginPath();
      ctx.arc(...at(t), 2.75, 0, Math.PI * 2);
      ctx.fill();
    });
  }
}

/** The shortest set of lines that joins every point (Prim's algorithm), each
    bowed toward the pole. Sites are joined to each other: the work is between
    them, and no line runs out from a headquarters. */
export function linkPoints(points: MapPoint[]): Arc[] {
  if (points.length < 2) return [];
  const joined = [points[0]];
  const left = points.slice(1);
  const arcs: Arc[] = [];
  while (left.length) {
    let best = { from: joined[0], index: 0, d: Infinity };
    for (const from of joined) {
      left.forEach((to, index) => {
        const d = Math.hypot(from.x - to.x, from.y - to.y);
        if (d < best.d) best = { from, index, d };
      });
    }
    const [to] = left.splice(best.index, 1);
    joined.push(to);
    const { from, d } = best;
    arcs.push({
      from,
      to,
      via: { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 - d * 0.36 },
    });
  }
  return arcs;
}
