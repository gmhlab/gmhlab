import { Button, Flex, Section, TextEyebrow, TextSubheading, TextTitlePage } from "@gmhlab/ui";
import { Globe, Pause, Play } from "lucide-react";
import {
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { ProjectMark } from "../shared/project-mark";
import { HomeMapEngine, type MapFocus } from "./home-map-engine";
import { mapLand, STILL_SCALE, stillMap } from "./home-map-land";
import { type MapPoint, projectLatLng } from "./home-map-projection";
import {
  type HomeMap,
  type HomeMapCountry,
  type HomeMapProject,
  mapCountries,
  mapProjectReach,
} from "./home-types";
import "./home-map.css";

/** What the map is showing. Nothing means the whole world at rest. */
type Shown = { kind: "project"; slug: string } | { kind: "country"; code: string };

const sameShown = (a: Shown | null, b: Shown | null) =>
  a?.kind === b?.kind &&
  (a?.kind === "project" ? a.slug : a?.code) === (b?.kind === "project" ? b.slug : b?.code);

/** A pointer passing over a row on its way somewhere else is not a choice. */
const HOVER_INTENT_MS = 90;
/** How near the pointer has to be to a light to have it, in px. */
const LIGHT_REACH = 28;

/** Layout effects warn during server rendering; there is no layout there. */
const useClientLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * The interactive world map: the projects down the side, and the world as a
 * field of dots. Choosing a project sends a wave of light out from its sites,
 * leaves its countries lit, joins its sites to each other and flies the
 * camera in to frame them.
 *
 * Three ways in, one state (`Shown`):
 *  - **The tour.** On first sight it walks the portfolio by itself, one
 *    project at a time, the gold line under the row keeping the time. It waits
 *    while anyone points at the list or the card, has a pause button, and
 *    never starts under reduced motion.
 *  - **The list.** Pointing at or tabbing to a row shows it; pressing it keeps
 *    it and ends the tour. Pressing it again goes back to the whole world.
 *  - **The map.** Pointing at a light names the country and marks its projects
 *    in the list, and never moves the camera. Pressing one goes there, and the
 *    card lists who works in it.
 *
 * Before the canvas runs, and wherever scripts do not, `StillMap` is the map.
 *
 * The canvas is decoration to a screen reader: the list, the lights and the
 * card are real buttons, text and links, and say everything it shows.
 */
export function HomeMapSection({ map }: { map: HomeMap }) {
  const { projects } = map;
  const bandRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const markersRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const engineRef = useRef<HomeMapEngine | null>(null);
  const intent = useRef<number | undefined>(undefined);

  const [kept, setKept] = useState<Shown | null>(null);
  const [preview, setPreview] = useState<Shown | null>(null);
  const [touring, setTouring] = useState(false);
  /** The tour waits: someone is reading the list or the card. */
  const [held, setHeld] = useState(false);
  const [inView, setInView] = useState(false);
  const [canTour, setCanTour] = useState(false);
  const [pointed, setPointed] = useState<string | null>(null);
  const [layout, setLayout] = useState(0);

  const countries = useMemo(
    () => mapCountries(projects).map((c) => ({ ...c, at: projectLatLng(c.lat, c.lng) })),
    [projects],
  );
  const shown = preview ?? kept;
  const project =
    shown?.kind === "project" ? projects.find((p) => p.slug === shown.slug) : undefined;
  const country =
    shown?.kind === "country" ? countries.find((c) => c.code === shown.code) : undefined;

  /* ── The engine ──────────────────────────────────────────────────── */

  // A layout effect, and the first one: the focus effect below needs the
  // engine to exist whenever the two run together (a remount, for one).
  useClientLayoutEffect(() => {
    const band = bandRef.current;
    const view = viewRef.current;
    const canvas = canvasRef.current;
    const markers = markersRef.current;
    if (!band || !view || !canvas || !markers) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const engine = new HomeMapEngine(canvas, reduced, ({ k, tx, ty }) => {
      markers.style.setProperty("--k", String(k));
      markers.style.setProperty("--tx", String(tx));
      markers.style.setProperty("--ty", String(ty));
    });
    engine.load(mapLand());
    engineRef.current = engine;
    setCanTour(!reduced);

    const measure = () => {
      const outer = band.getBoundingClientRect();
      const inner = view.getBoundingClientRect();
      const rect = {
        left: inner.left - outer.left,
        top: inner.top - outer.top,
        width: inner.width,
        height: inner.height,
      };
      // The land fades out under the copy and the list (home-map.css).
      for (const layer of [band, markers]) {
        layer.style.setProperty("--view-left", `${rect.left}px`);
        layer.style.setProperty("--view-top", `${rect.top}px`);
        layer.style.setProperty("--view-bottom", `${outer.height - rect.top - rect.height}px`);
      }
      engine.resize(outer.width, outer.height, rect);
      setLayout((n) => n + 1);
    };
    measure();
    // The canvas has drawn: it takes over from the still map, dot for dot.
    band.parentElement?.setAttribute("data-live", "");
    const resizes = new ResizeObserver(measure);
    resizes.observe(band);
    resizes.observe(view);

    const seen = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.3,
    });
    seen.observe(view);

    return () => {
      seen.disconnect();
      resizes.disconnect();
      band.parentElement?.removeAttribute("data-live");
      engine.destroy();
      engineRef.current = null;
    };
  }, []);

  // First sight starts the tour, once.
  const toured = useRef(false);
  useEffect(() => {
    if (!inView || !canTour || toured.current) return;
    toured.current = true;
    if (kept) return;
    setKept({ kind: "project", slug: projects[0].slug });
    setTouring(true);
  }, [inView, canTour, kept, projects]);

  useEffect(() => {
    if (inView) engineRef.current?.start();
    else engineRef.current?.stop();
  }, [inView]);

  useEffect(() => {
    engineRef.current?.setAmbient(touring && inView);
  }, [touring, inView]);

  useEffect(() => {
    engineRef.current?.setHovered(pointed);
  }, [pointed]);

  useClientLayoutEffect(() => {
    const focus: MapFocus | null = project
      ? {
          points: project.sites.map((s) => projectLatLng(s.lat, s.lng)),
          countries: project.sites.map((s) => s.countryCode),
          worldwide: project.worldwide,
          linked: !project.worldwide,
        }
      : country
        ? { points: [country.at], countries: [country.code] }
        : null;
    engineRef.current?.setFocus(focus);
  }, [project, country]);

  // Labels choose a side once the camera's destination is known.
  useClientLayoutEffect(() => {
    if (engineRef.current && markersRef.current && viewRef.current && bandRef.current) {
      placeLabels(engineRef.current, markersRef.current, viewRef.current, bandRef.current);
    }
  }, [project, country, layout]);

  // On a phone the list is a strip: keep the shown project's chip in it.
  // Scrolls the strip alone; scrollIntoView would drag the page too.
  useEffect(() => {
    const list = listRef.current;
    const row = list?.querySelector<HTMLElement>("[data-active]");
    if (!list || !row || list.scrollWidth <= list.clientWidth) return;
    const item = row.parentElement ?? row;
    list.scrollTo({
      left: item.offsetLeft - (list.clientWidth - item.offsetWidth) / 2,
      behavior: canTour ? "smooth" : "auto",
    });
  }, [shown, canTour]);

  useEffect(() => () => window.clearTimeout(intent.current), []);

  /* ── Choosing ────────────────────────────────────────────────────── */

  const keep = (next: Shown | null) => {
    window.clearTimeout(intent.current);
    toured.current = true;
    setPreview(null);
    setTouring(false);
    setKept(next);
  };
  const toggle = (next: Shown) => keep(!touring && sameShown(kept, next) ? null : next);

  const pointAt = (slug: string) => {
    const next: Shown = { kind: "project", slug };
    // On the tour the pointer moves the tour itself, so it carries on from there.
    if (touring) setKept(next);
    else setPreview(next);
  };
  const advance = () => {
    if (kept?.kind !== "project") return;
    const at = projects.findIndex((p) => p.slug === kept.slug);
    setKept({ kind: "project", slug: projects[(at + 1) % projects.length].slug });
  };
  const toggleTour = () => {
    if (touring) return setTouring(false);
    setPreview(null);
    setHeld(false);
    if (kept?.kind !== "project") setKept({ kind: "project", slug: projects[0].slug });
    setTouring(true);
  };

  const holding = {
    onPointerEnter: (e: PointerEvent) => e.pointerType === "mouse" && setHeld(true),
    onPointerLeave: () => {
      window.clearTimeout(intent.current);
      setHeld(false);
      setPreview(null);
    },
  };

  /* ── The map under the pointer ───────────────────────────────────── */

  const nearestLight = (e: PointerEvent | React.MouseEvent) => {
    const engine = engineRef.current;
    const band = bandRef.current;
    if (!engine || !band) return { at: { x: 0, y: 0 }, light: undefined };
    const outer = band.getBoundingClientRect();
    const at = { x: e.clientX - outer.left, y: e.clientY - outer.top };
    let light: HomeMapCountry | undefined;
    let best = LIGHT_REACH;
    for (const c of countries) {
      const s = engine.toScreen(c.at);
      const d = Math.hypot(s.x - at.x, s.y - at.y);
      if (d < best) {
        best = d;
        light = c;
      }
    }
    return { at, light };
  };
  const onMapMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const { at, light } = nearestLight(e);
    engineRef.current?.setPointer(at);
    setPointed(light?.code ?? null);
  };
  const onMapLeave = () => {
    engineRef.current?.setPointer(null);
    setPointed(null);
  };

  // The lights are one tab stop; the arrow keys walk them west to east.
  const [stop, setStop] = useState(0);
  const onLightKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const by = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!by) return;
    e.preventDefault();
    const next = (stop + by + countries.length) % countries.length;
    setStop(next);
    e.currentTarget.querySelectorAll<HTMLButtonElement>("button")[next]?.focus();
  };

  // On the window: after a press on the map itself nothing here has focus.
  const atRest = !touring && shown !== null;
  useEffect(() => {
    if (!atRest || !inView) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      setPreview(null);
      setKept(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [atRest, inView]);

  const pointedCountry = countries.find((c) => c.code === pointed);
  const marked = pointedCountry ?? country;

  return (
    <Section
      variant="brand"
      padding="1600"
      className="home-map-band lit-band"
      aria-labelledby="home-map-heading"
    >
      <div ref={bandRef} className="home-map-ground">
        <canvas ref={canvasRef} className="home-map-canvas" aria-hidden />
      </div>

      <Flex container>
        <div className="home-map">
          <div className="home-map-side">
            <div className="home-map-head lit-reveal">
              {map.eyebrow && <TextEyebrow>{map.eyebrow}</TextEyebrow>}
              <TextTitlePage id="home-map-heading">{map.heading}</TextTitlePage>
              {map.lede && <TextSubheading className="home-map-lede">{map.lede}</TextSubheading>}
            </div>

            <ul ref={listRef} className="home-map-list" aria-label="Projects" {...holding}>
              {projects.map((p) => {
                const active = project?.slug === p.slug;
                return (
                  <li key={p.slug}>
                    <button
                      type="button"
                      className="home-map-row"
                      aria-pressed={active}
                      data-active={active || undefined}
                      data-match={marked?.projects.includes(p.slug) || undefined}
                      data-dim={(marked && !marked.projects.includes(p.slug)) || undefined}
                      onClick={() => toggle({ kind: "project", slug: p.slug })}
                      onPointerEnter={(e) => {
                        if (e.pointerType !== "mouse") return;
                        window.clearTimeout(intent.current);
                        intent.current = window.setTimeout(() => pointAt(p.slug), HOVER_INTENT_MS);
                      }}
                      onFocus={(e) => {
                        if (!e.currentTarget.matches(":focus-visible")) return;
                        setHeld(true);
                        pointAt(p.slug);
                      }}
                      onBlur={() => {
                        setHeld(false);
                        setPreview(null);
                      }}
                    >
                      <span className="home-map-row-name">{p.name}</span>
                      <span className="home-map-row-reach">{mapProjectReach(p)}</span>
                      {active && touring && (
                        <span
                          className="home-map-row-time"
                          data-held={held || pointed !== null || !inView || undefined}
                          onAnimationEnd={advance}
                          aria-hidden
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="home-map-main">
            <div
              ref={viewRef}
              className="home-map-view"
              data-pointing={pointed ? "" : undefined}
              onPointerMove={onMapMove}
              onPointerLeave={onMapLeave}
              onClick={(e) => {
                const { light } = nearestLight(e);
                if (light) toggle({ kind: "country", code: light.code });
              }}
            >
              <StillMap countries={countries} />
            </div>
            <div className="home-map-controls">
              {atRest && (
                <button type="button" className="home-map-control" onClick={() => keep(null)}>
                  <Globe aria-hidden /> Whole world
                </button>
              )}
              {canTour && (
                <button type="button" className="home-map-control" onClick={toggleTour}>
                  {touring ? <Pause aria-hidden /> : <Play aria-hidden />}
                  {touring ? "Pause tour" : "Play tour"}
                </button>
              )}
            </div>
            <div className="home-map-card" aria-live={touring ? "off" : "polite"} {...holding}>
              {project ? (
                <ProjectCard key={project.slug} project={project} />
              ) : country ? (
                <CountryCard
                  key={country.code}
                  country={country}
                  projects={projects}
                  onChoose={(slug) => keep({ kind: "project", slug })}
                />
              ) : (
                <div className="home-map-card-in" key="world">
                  <div className="home-map-card-copy">
                    <p className="home-map-card-name">{countProjects(projects.length)}</p>
                    <p className="home-map-card-body">
                      Each light is a country where at least one of them works. The bigger the
                      light, the more projects there.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </Flex>

      {/* Over the canvas and sharing its corner, so both read one camera. */}
      <div
        ref={markersRef}
        className="home-map-markers"
        data-focused={shown ? "" : undefined}
      >
        <div
          role="group"
          aria-label="Countries on the map"
          className="home-map-lights"
          onKeyDown={onLightKey}
        >
          {countries.map((c, i) => {
            const inFocus = project
              ? project.sites.some((s) => s.countryCode === c.code)
              : c.code === country?.code;
            return (
              <button
                key={c.code}
                type="button"
                className="home-map-light"
                tabIndex={i === stop ? 0 : -1}
                aria-label={`${c.name}, ${countProjects(c.projects.length)}`}
                aria-pressed={c.code === country?.code}
                data-pointed={c.code === pointed || undefined}
                data-hidden={(project && inFocus) || undefined}
                data-focus={inFocus || undefined}
                style={
                  {
                    "--x": c.at.x,
                    "--y": c.at.y,
                    "--size": `${0.4375 + Math.sqrt(c.projects.length - 1) * 0.2}rem`,
                    "--n": i,
                  } as CSSProperties
                }
                onFocus={(e) => {
                  setStop(i);
                  if (e.currentTarget.matches(":focus-visible")) setPointed(c.code);
                }}
                onBlur={() => setPointed(null)}
                onClick={() => toggle({ kind: "country", code: c.code })}
              />
            );
          })}
        </div>

        {project?.sites.map((site, i) => {
          const at = projectLatLng(site.lat, site.lng);
          return (
            <div
              key={`${project.slug}-${site.place ?? site.country}`}
              className="home-map-site"
              data-site
              style={{ "--x": at.x, "--y": at.y, "--n": i } as CSSProperties}
              aria-hidden
            >
              <span className="home-map-label">{site.place ?? site.country}</span>
            </div>
          );
        })}

        {marked && !(project && !pointedCountry) && (
          <div
            key={marked.code}
            className="home-map-site home-map-tip"
            style={{ "--x": marked.at.x, "--y": marked.at.y } as CSSProperties}
            data-side="top"
            aria-hidden
          >
            <span className="home-map-label">
              {marked.name} <em>{countProjects(marked.projects.length)}</em>
            </span>
          </div>
        )}
      </div>
    </Section>
  );
}

/**
 * The world at rest, in the server's HTML: the same dots and lights in the
 * same places, until the canvas is running. Without it the map is the one
 * part of the section that waits for scripts, and the one part missing when
 * they are slow or never come.
 */
function StillMap({ countries }: { countries: (HomeMapCountry & { at: MapPoint })[] }) {
  const { path, viewBox, dash, width } = useMemo(stillMap, []);
  return (
    <svg className="home-map-still" viewBox={viewBox} aria-hidden>
      <path d={path} strokeDasharray={dash} strokeWidth={width} />
      {countries.map((c) => (
        <circle
          key={c.code}
          cx={Math.round(c.at.x * STILL_SCALE)}
          cy={Math.round(c.at.y * STILL_SCALE)}
          r={14 + Math.round(Math.sqrt(c.projects.length - 1) * 6)}
        />
      ))}
    </svg>
  );
}

const countProjects = (n: number) => `${n} ${n === 1 ? "project" : "projects"}`;

function ProjectCard({ project }: { project: HomeMapProject }) {
  // "Pokhara, Chitwan and Dhulikhel, Nepal": each country named once.
  const byCountry = new Map<string, string[]>();
  for (const { country, place } of project.sites) {
    byCountry.set(country, [...(byCountry.get(country) ?? []), ...(place ? [place] : [])]);
  }
  const where = [...byCountry].map(([country, places]) =>
    places.length
      ? `${[places.slice(0, -1).join(", "), places.at(-1)].filter(Boolean).join(" and ")}, ${country}`
      : country,
  );
  return (
    <div className="home-map-card-in">
      {project.logo && <ProjectMark src={project.logo} size="medium" />}
      <div className="home-map-card-copy">
        <p className="home-map-card-name">
          {project.name}
          {project.status && <span className="home-map-card-status">{project.status}</span>}
        </p>
        <p className="home-map-card-body">{project.tagline}</p>
        <p className="home-map-card-where">
          <span>{project.sitesLabel ?? "Sites"}</span> {where.join(" · ")}
        </p>
      </div>
      <Button
        size="lg"
        variant="accent"
        nativeButton={false}
        className="home-map-card-link lit-cta-button"
        render={<a href={project.href} aria-label={`View project: ${project.name}`} />}
      >
        View project <span aria-hidden>→</span>
      </Button>
    </div>
  );
}

function CountryCard({
  country,
  projects,
  onChoose,
}: {
  country: HomeMapCountry;
  projects: HomeMapProject[];
  onChoose: (slug: string) => void;
}) {
  return (
    <div className="home-map-card-in">
      <div className="home-map-card-copy">
        <p className="home-map-card-name">
          {country.name}
          <span className="home-map-card-status">{countProjects(country.projects.length)}</span>
        </p>
        <div className="home-map-card-chips">
          {projects
            .filter((p) => country.projects.includes(p.slug))
            .map((p) => (
              <button key={p.slug} type="button" onClick={() => onChoose(p.slug)}>
                {p.name}
              </button>
            ))}
        </div>
      </div>
    </div>
  );
}

const SIDES = ["right", "left", "top", "bottom"] as const;

/**
 * Gives each site's label the first side of its marker where it hits no other
 * label or marker and stays inside the view, measured where the camera will
 * come to rest. Two towns an hour apart still get two readable names.
 */
function placeLabels(
  engine: HomeMapEngine,
  markers: HTMLElement,
  view: HTMLElement,
  band: HTMLElement,
) {
  const outer = band.getBoundingClientRect();
  const inner = view.getBoundingClientRect();
  const box = {
    left: inner.left - outer.left,
    top: inner.top - outer.top,
    right: inner.right - outer.left,
    bottom: inner.bottom - outer.top,
  };
  type Box = typeof box;
  const overlap = (a: Box, b: Box) =>
    Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) *
    Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));

  const sites = Array.from(markers.querySelectorAll<HTMLElement>("[data-site]")).map((el) => {
    const at = engine.toScreen(
      {
        x: Number(el.style.getPropertyValue("--x")),
        y: Number(el.style.getPropertyValue("--y")),
      },
      true,
    );
    const label = el.firstElementChild as HTMLElement;
    return { el, at, w: label.offsetWidth, h: label.offsetHeight };
  });
  const taken: Box[] = sites.map(({ at }) => ({
    left: at.x - 7,
    top: at.y - 7,
    right: at.x + 7,
    bottom: at.y + 7,
  }));
  for (const { el, at, w, h } of sites) {
    const gap = 12;
    const boxes = {
      right: { left: at.x + gap, top: at.y - h / 2, right: at.x + gap + w, bottom: at.y + h / 2 },
      left: { left: at.x - gap - w, top: at.y - h / 2, right: at.x - gap, bottom: at.y + h / 2 },
      top: { left: at.x - w / 2, top: at.y - gap - h, right: at.x + w / 2, bottom: at.y - gap },
      bottom: { left: at.x - w / 2, top: at.y + gap, right: at.x + w / 2, bottom: at.y + gap + h },
    };
    const cost = (b: Box) =>
      taken.reduce((sum, t) => sum + overlap(b, t), 0) + (w * h - overlap(b, box));
    const side = SIDES.reduce((best, s) => (cost(boxes[s]) < cost(boxes[best]) - 1 ? s : best), SIDES[0]);
    el.dataset.side = side;
    taken.push(boxes[side]);
  }
}
