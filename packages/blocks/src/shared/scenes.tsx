import { useId, type CSSProperties, type ReactNode } from "react";

/**
 * The lit language's illustrations — module tiles, the home page's research
 * cards: flat, misty scenes of what a thing is for, drawn after the reference in `apps/web/assets/module-art/` — blues on
 * the left warming into Buff on the right, a low sun, soft hills, people as
 * simple one-colour figures. The grain comes from the cover around them.
 *
 * **Colour comes only from the tokens' fixed palette** (GW Blue, Navy Yard,
 * the Potomac ramp, the Buff ramp and the mark's gold), which never flips, so
 * a scene is the same artwork in light and dark mode. No literal colours.
 *
 * Every scene keeps its bottom third quiet: the cover sets the module's name
 * there on a navy foot.
 */

export type SceneName =
  | "conversation"
  | "rating"
  | "cohort"
  | "cut-paper"
  | "swatches"
  | "presentation"
  | "letter"
  | "posters"
  | "photographs"
  | "village"
  | "handbook"
  | "review"
  | "keys"
  /* Research lines */
  | "clinic"
  | "youth"
  | "training"
  | "measure"
  | "welcome"
  | "mother";

/* ── Palette: fixed tokens only ──────────────────────────────────────── */

const C = {
  yard: "var(--gmh-ref-gw-navy-yard)",
  blue: "var(--gmh-ref-gw-blue)",
  p80: "var(--gmh-ref-gw-potomac-80)",
  p50: "var(--gmh-ref-gw-potomac-50)",
  p20: "var(--gmh-ref-gw-potomac-20)",
  buff: "var(--gmh-ref-gw-buff)",
  b80: "var(--gmh-ref-gw-buff-80)",
  b50: "var(--gmh-ref-gw-buff-50)",
  b20: "var(--gmh-ref-gw-buff-20)",
  ochre: "var(--gmh-ref-palette-tertiary60)",
} as const;

type Paint = (typeof C)[keyof typeof C];

const fill = (c: Paint, opacity?: number): CSSProperties => ({ fill: c, fillOpacity: opacity });
const ink = (c: Paint, width: number, opacity?: number): CSSProperties => ({
  fill: "none",
  stroke: c,
  strokeWidth: width,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeOpacity: opacity,
});

/* ── Backdrop ─────────────────────────────────────────────────────────── */

function Backdrop({ id, houses = true, sun = true }: { id: string; houses?: boolean; sun?: boolean }) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="1" y2="0.35">
          <stop offset="0" style={{ stopColor: C.p50 }} />
          <stop offset="0.38" style={{ stopColor: C.p20 }} />
          <stop offset="0.62" style={{ stopColor: C.b20 }} />
          <stop offset="1" style={{ stopColor: C.b80 }} />
        </linearGradient>
        <linearGradient id={`${id}-ground`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" style={{ stopColor: C.p80, stopOpacity: 0.55 }} />
          <stop offset="0.5" style={{ stopColor: C.p20, stopOpacity: 0.5 }} />
          <stop offset="1" style={{ stopColor: C.buff, stopOpacity: 0.7 }} />
        </linearGradient>
        <filter id={`${id}-mist`} x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
      </defs>
      <rect width="320" height="200" fill={`url(#${id}-sky)`} />
      {sun && <circle cx="266" cy="40" r="17" style={fill(C.b80, 0.9)} />}
      <g filter={`url(#${id}-mist)`}>
        <path d="M0 108 C40 70 84 62 128 86 S210 92 250 70 S300 60 320 72 V200 H0Z" style={fill(C.p20, 0.55)} />
        <path d="M150 112 C190 88 240 78 320 96 V200 H150Z" style={fill(C.b50, 0.7)} />
      </g>
      {houses && (
        <g filter={`url(#${id}-mist)`}>
          <path d="M8 120 V98 L24 84 L40 98 V120Z" style={fill(C.p50, 0.45)} />
          <path d="M44 120 V104 L56 94 L68 104 V120Z" style={fill(C.p50, 0.35)} />
          <path d="M262 120 V100 L280 86 L298 100 V120Z" style={fill(C.ochre, 0.3)} />
        </g>
      )}
      <path d="M0 122 C80 112 220 112 320 120 V200 H0Z" fill={`url(#${id}-ground)`} />
    </>
  );
}

/* ── Figures ──────────────────────────────────────────────────────────── */

type Pose = "talk" | "raise" | "down" | "point";

const ARM: Record<Pose, string> = {
  talk: "M5 -44 C12 -32 20 -27 33 -30",
  raise: "M5 -44 C15 -50 22 -58 28 -68",
  down: "M3 -44 C7 -32 9 -22 10 -12",
  point: "M5 -44 C16 -46 28 -50 40 -56",
};

/**
 * A person as one flat shape, facing right in local units (seat or feet at
 * y = 0, head near y = -64). `flip` turns them to face left.
 */
function Figure({
  x,
  y,
  s = 1,
  flip = false,
  body,
  shade,
  hair,
  long = false,
  pose = "talk",
  seated = false,
  chair = seated,
  children,
}: {
  x: number;
  y: number;
  s?: number;
  flip?: boolean;
  body: Paint;
  shade: Paint;
  hair: Paint;
  long?: boolean;
  pose?: Pose;
  seated?: boolean;
  chair?: boolean;
  /** Drawn in the figure's own frame, after the arm: something held. */
  children?: ReactNode;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {chair && (
        <g style={ink(C.yard, 3)}>
          <path d="M-22 6 H22 M-20 6 L-24 44 M20 6 L24 44 M-21 6 L-25 -30" />
        </g>
      )}
      {seated ? (
        <path d="M-15 -6 H24 Q32 -6 32 4 V42 H21 V8 H-15Z" style={fill(C.yard)} />
      ) : (
        <path d="M-12 -2 L-13 44 H-3 L1 6 L5 44 H15 L12 -2Z" style={fill(C.yard)} />
      )}
      <path d="M-16 0 C-21 -24 -17 -46 -6 -52 L8 -52 C17 -46 19 -24 14 0Z" style={fill(body)} />
      <path d="M-1 -56 H6 V-50 H-1Z" style={fill(body)} />
      <circle cx="2" cy="-64" r="10" style={fill(body)} />
      <path d="M10 -67 L14 -62 L10 -60Z" style={fill(body)} />
      {long ? (
        <path d="M-8 -50 C-17 -64 -9 -80 5 -76 C11 -75 13 -71 12 -68 C3 -70 -2 -63 -1 -48Z" style={fill(hair)} />
      ) : (
        <path d="M-8 -60 C-12 -75 3 -80 12 -70 C6 -71 1 -68 0 -61Z" style={fill(hair)} />
      )}
      <path d={ARM[pose]} style={ink(shade, 6.5)} />
      {children}
    </g>
  );
}

const BLUE = { body: C.blue, shade: C.yard, hair: C.yard } as const;
const GOLD = { body: C.buff, shade: C.ochre, hair: C.yard } as const;
const SKY = { body: C.p80, shade: C.blue, hair: C.yard } as const;
const OCHRE = { body: C.ochre, shade: C.yard, hair: C.yard } as const;

/** A rounded card with blank lines of "text" — never letters. */
function Lines({ x, y, w, rows, gap = 7, c = C.ochre, width = 2.4 }: { x: number; y: number; w: number; rows: number; gap?: number; c?: Paint; width?: number }) {
  return (
    <g style={ink(c, width, 0.85)}>
      {Array.from({ length: rows }, (_, i) => (
        <path key={i} d={`M${x} ${y + i * gap} H${x + (i === rows - 1 ? w * 0.6 : w)}`} />
      ))}
    </g>
  );
}

/* ── Scenes ───────────────────────────────────────────────────────────── */

const SCENES: Record<SceneName, (id: string) => ReactNode> = {
  /** Two people in conversation, a speech bubble between them. */
  conversation: (id) => (
    <>
      <Backdrop id={id} />
      <path d="M-10 120 C20 40 70 16 120 22" style={ink(C.p80, 9, 0.5)} />
      <g>
        <rect x="124" y="18" width="74" height="38" rx="10" style={fill(C.buff)} />
        <path d="M148 56 L144 70 L160 56Z" style={fill(C.buff)} />
        <Lines x={136} y={31} w={50} rows={2} gap={11} width={3.2} />
      </g>
      <Figure x={100} y={150} s={1.3} {...BLUE} long seated />
      <Figure x={222} y={150} s={1.3} {...GOLD} seated flip />
    </>
  ),

  /** A rating form up front, a role play behind it. */
  rating: (id) => (
    <>
      <Backdrop id={id} />
      <g opacity="0.85">
        <Figure x={70} y={128} s={0.78} {...SKY} long seated />
        <Figure x={148} y={128} s={0.78} {...GOLD} seated flip />
      </g>
      <g transform="rotate(-6 248 92)">
        <rect x="200" y="30" width="96" height="128" rx="8" style={fill(C.blue)} />
        <rect x="208" y="40" width="80" height="112" rx="4" style={fill(C.b20)} />
        <rect x="232" y="24" width="32" height="12" rx="4" style={fill(C.ochre)} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x="216" y={52 + i * 20} width="10" height="10" rx="2" style={ink(C.blue, 1.8)} />
            <path d={`M232 ${57 + i * 20} H278`} style={ink(C.b80, 3)} />
            {i < 3 && <path d={`M218 ${57 + i * 20} l3 3 l5 -6`} style={ink(C.ochre, 2.2)} />}
          </g>
        ))}
      </g>
    </>
  ),

  /** A group climbing a hillside of steps, a line of light tracing it. */
  cohort: (id) => (
    <>
      <Backdrop id={id} houses={false} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={40 + i * 62} y={128 - i * 18} width="64" height={80 + i * 18} rx="3" style={fill(i % 2 ? C.b80 : C.p50, 0.75)} />
      ))}
      <path d="M50 118 C110 108 170 82 290 46" style={ink(C.b20, 3, 0.9)} strokeDasharray="2 7" />
      <Figure x={70} y={128} s={0.62} {...SKY} pose="down" />
      <Figure x={132} y={110} s={0.62} {...BLUE} long pose="down" />
      <Figure x={194} y={92} s={0.62} {...OCHRE} pose="raise" />
      <Figure x={256} y={74} s={0.62} {...GOLD} long pose="raise" />
    </>
  ),

  /** A board of graphics being pinned up: the kit, piece by piece. */
  "cut-paper": (id) => (
    <>
      <Backdrop id={id} houses={false} />
      <rect x="22" y="14" width="196" height="112" rx="6" style={fill(C.blue)} />
      <rect x="28" y="20" width="184" height="100" rx="3" style={fill(C.b20)} />
      <path d="M38 46 C56 30 74 62 92 46 S128 30 146 46" style={ink(C.blue, 6)} />
      <circle cx="178" cy="50" r="22" style={ink(C.p80, 5)} />
      <circle cx="178" cy="50" r="12" style={ink(C.p50, 5)} />
      <circle cx="178" cy="50" r="4" style={fill(C.ochre)} />
      <path d="M44 112 V90 A16 16 0 0 1 76 90 V112Z" style={fill(C.p80)} />
      <g style={fill(C.ochre, 0.85)}>
        {[0, 1, 2, 3].map((r) =>
          [0, 1, 2, 3, 4].map((c) => <circle key={`${r}${c}`} cx={92 + c * 9} cy={86 + r * 8} r="2.2" />),
        )}
      </g>
      <rect x="150" y="84" width="48" height="26" rx="13" style={fill(C.p50)} />
      {[[60, 28], [178, 25], [60, 84], [174, 84]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="2.6" style={fill(C.yard)} />
      ))}
      <path d="M120 104 C118 94 122 90 124 88" style={ink(C.ochre, 1.6, 0.6)} strokeDasharray="2 4" />
      <Figure x={262} y={164} s={1.05} {...GOLD} long flip pose="raise">
        <path d="M14 -70 A15 15 0 0 1 44 -70Z" style={fill(C.ochre)} />
        <circle cx="29" cy="-73" r="2.4" style={fill(C.yard)} />
      </Figure>
    </>
  ),

  /** Two great swatches, navy and Buff, and someone judging the balance. */
  swatches: (id) => (
    <>
      <Backdrop id={id} houses={false} />
      <path d="M40 10 H290" style={ink(C.yard, 3)} />
      <path d="M70 10 H160 V128 L115 116 L70 128Z" style={fill(C.blue)} />
      <path d="M140 10 H236 V136 L188 122 L140 136Z" style={fill(C.buff, 0.95)} />
      <path d="M140 10 H160 V128 L150 125 L140 128Z" style={fill(C.yard, 0.35)} />
      <Figure x={272} y={150} s={0.95} {...OCHRE} flip pose="raise">
        <path d="M28 -68 L38 -88" style={ink(C.yard, 3)} />
        <path d="M37 -86 L43 -98 L40 -86Z" style={fill(C.blue)} />
      </Figure>
    </>
  ),

  /** A presenter at a screen of simple charts, an audience below. */
  presentation: (id) => (
    <>
      <Backdrop id={id} houses={false} />
      <rect x="60" y="16" width="176" height="104" rx="6" style={fill(C.b20)} />
      <path d="M148 120 V136" style={ink(C.yard, 3)} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={80 + i * 22} y={96 - (i + 1) * 14} width="14" height={(i + 1) * 14} rx="2" style={fill(i === 3 ? C.ochre : C.p50)} />
      ))}
      <path d="M176 92 C190 80 200 70 222 38" style={ink(C.blue, 3.4)} />
      <circle cx="222" cy="38" r="4.5" style={fill(C.blue)} />
      <circle cx="200" cy="96" r="12" style={fill(C.buff)} />
      <path d="M200 96 V84 A12 12 0 0 1 212 96Z" style={fill(C.blue)} />
      <Figure x={278} y={150} s={0.95} {...GOLD} long flip pose="point" />
      {[40, 84, 128, 172].map((x, i) => (
        <circle key={x} cx={x} cy={176 - (i % 2) * 4} r="13" style={fill(C.yard, 0.85)} />
      ))}
    </>
  ),

  /** A letter rising from an open envelope, a pen, its path home. */
  letter: (id) => (
    <>
      <Backdrop id={id} />
      <path d="M150 74 C190 30 240 40 270 70" style={ink(C.blue, 2.4, 0.6)} strokeDasharray="3 7" />
      <rect x="106" y="34" width="84" height="74" rx="4" style={fill(C.b20)} transform="rotate(-4 148 70)" />
      <Lines x={118} y={50} w={56} rows={4} gap={10} c={C.p50} width={3} />
      <path d="M86 84 H210 V150 H86Z" style={fill(C.buff)} />
      <path d="M86 84 L148 124 L210 84" style={fill(C.ochre, 0.8)} />
      <path d="M86 150 L136 114 M210 150 L160 114" style={ink(C.ochre, 2.4, 0.7)} />
      <g transform="rotate(-34 230 112)">
        <rect x="200" y="106" width="70" height="10" rx="5" style={fill(C.blue)} />
        <path d="M270 106 L286 111 L270 116Z" style={fill(C.yard)} />
        <rect x="204" y="106" width="12" height="10" style={fill(C.ochre)} />
      </g>
    </>
  ),

  /** Posters at a conference and two people reading them. */
  posters: (id) => (
    <>
      <Backdrop id={id} houses={false} />
      {[
        { x: 30, c: C.p80 },
        { x: 120, c: C.blue },
        { x: 210, c: C.ochre },
      ].map(({ x, c }, i) => (
        <g key={x}>
          <path d={`M${x + 10} 122 L${x + 20} 160 M${x + 70} 122 L${x + 60} 160`} style={ink(C.yard, 2.6)} />
          <rect x={x} y="14" width="80" height="108" rx="4" style={fill(C.b20)} />
          <rect x={x + 8} y="22" width="64" height="26" rx="2" style={fill(c)} />
          {i === 1 ? (
            <circle cx={x + 40} cy="80" r="18" style={fill(C.buff)} />
          ) : (
            <path d={`M${x + 10} 96 L${x + 30} 74 L${x + 46} 88 L${x + 70} 62 V108 H${x + 10}Z`} style={fill(C.p50, 0.8)} />
          )}
          <Lines x={x + 10} y={56} w={56} rows={1} c={C.b80} width={3} />
        </g>
      ))}
      <Figure x={110} y={168} s={0.8} {...SKY} long pose="down" />
      <Figure x={228} y={168} s={0.8} {...GOLD} flip pose="raise" />
    </>
  ),

  /** Prints spread on a table, one lifted into the light. */
  photographs: (id) => {
    const Print = ({ x, y, r, sky = C.p20, land = C.p50, sun = C.b80 }: { x: number; y: number; r: number; sky?: Paint; land?: Paint; sun?: Paint }) => (
      <g transform={`rotate(${r} ${x + 34} ${y + 26})`}>
        <rect x={x} y={y} width="68" height="52" rx="2" style={fill(C.b20)} />
        <rect x={x + 5} y={y + 5} width="58" height="36" style={fill(sky)} />
        <path d={`M${x + 5} ${y + 41} V${y + 30} C${x + 22} ${y + 18} ${x + 38} ${y + 32} ${x + 63} ${y + 22} V${y + 41}Z`} style={fill(land)} />
        <circle cx={x + 48} cy={y + 14} r="5" style={fill(sun)} />
      </g>
    );
    return (
      <>
        <Backdrop id={id} houses={false} />
        <path d="M-10 104 L330 92 V200 H-10Z" style={fill(C.b50, 0.85)} />
        <Print x={20} y={110} r={-10} />
        <Print x={92} y={120} r={6} sky={C.b50} land={C.ochre} />
        <Print x={210} y={112} r={-4} sky={C.p20} land={C.blue} sun={C.buff} />
        <g style={{ filter: `drop-shadow(0 10px 10px color-mix(in srgb, ${C.yard} 35%, transparent))` }}>
          <g transform="rotate(-6 160 60)">
            <rect x="110" y="22" width="104" height="80" rx="3" style={fill(C.b20)} />
            <rect x="118" y="30" width="88" height="56" style={fill(C.p20)} />
            <path d="M118 86 V68 C140 52 164 70 206 54 V86Z" style={fill(C.p80)} />
            <path d="M150 86 V74 L162 64 L174 74 V86Z" style={fill(C.blue)} />
            <circle cx="188" cy="44" r="8" style={fill(C.buff)} />
          </g>
        </g>
      </>
    );
  },

  /** A building opened up: a lit room for each project, its partners inside. */
  village: (id) => {
    const rooms = [
      { x: 72, y: 38, wall: C.p20, a: GOLD, b: BLUE },
      { x: 162, y: 38, wall: C.b50, a: SKY, b: OCHRE },
      { x: 72, y: 84, wall: C.b50, a: BLUE, b: GOLD },
      { x: 162, y: 84, wall: C.p20, a: OCHRE, b: SKY },
    ];
    return (
      <>
        <Backdrop id={id} />
        <path d="M58 40 L160 4 L262 40Z" style={fill(C.yard)} />
        <rect x="62" y="34" width="196" height="100" style={fill(C.blue)} />
        {rooms.map(({ x, y, wall, a, b }) => (
          <g key={`${x}${y}`}>
            <rect x={x} y={y} width="86" height="42" rx="2" style={fill(wall)} />
            <rect x={x + 30} y={y + 6} width="26" height="12" rx="1.5" style={fill(C.b20)} />
            <Lines x={x + 34} y={y + 10} w={18} rows={2} gap={4} c={C.ochre} width={1.4} />
            <rect x={x + 32} y={y + 30} width="22" height="4" rx="1" style={fill(C.yard)} />
            <Figure x={x + 18} y={y + 28} s={0.3} {...a} seated chair={false} />
            <Figure x={x + 68} y={y + 28} s={0.3} {...b} long seated chair={false} flip />
          </g>
        ))}
        <path d="M160 34 V134" style={ink(C.yard, 4)} />
      </>
    );
  },

  /** An open book standing like a doorway, a path through it to the sun. */
  handbook: (id) => (
    <>
      <Backdrop id={id} houses={false} />
      <path d="M160 40 C130 26 96 26 70 34 V132 C96 124 130 124 160 138Z" style={fill(C.b20)} />
      <path d="M160 40 C190 26 224 26 250 34 V132 C224 124 190 124 160 138Z" style={fill(C.b50)} />
      <path d="M160 40 V138" style={ink(C.ochre, 2)} />
      <Lines x={84} y={52} w={56} rows={3} gap={10} c={C.p50} width={2.6} />
      <Lines x={176} y={52} w={56} rows={3} gap={10} c={C.ochre} width={2.6} />
      <path d="M140 200 C150 170 158 150 160 128 C162 150 170 170 180 200Z" style={fill(C.b80, 0.9)} />
      <Figure x={150} y={134} s={0.55} {...BLUE} pose="down" />
    </>
  ),

  /** A profile card held up to the light, the next ones waiting. */
  review: (id) => (
    <>
      <Backdrop id={id} houses={false} />
      <rect x="16" y="128" width="190" height="10" rx="3" style={fill(C.yard)} />
      <Figure x={84} y={150} s={1.1} {...SKY} long seated chair={false} pose="raise" />
      <g transform="rotate(8 150 60)">
        <rect x="112" y="22" width="78" height="96" rx="6" style={fill(C.b20)} />
        <circle cx="151" cy="54" r="16" style={fill(C.p50)} />
        <path d="M128 92 C134 76 168 76 174 92Z" style={fill(C.p50)} />
        <Lines x={128} y={100} w={46} rows={2} gap={7} c={C.b80} width={2.6} />
      </g>
      <g transform="rotate(-4 250 100)">
        <rect x="220" y="68" width="58" height="72" rx="5" style={fill(C.b50)} />
        <rect x="226" y="62" width="58" height="72" rx="5" style={fill(C.b20)} />
        <circle cx="255" cy="88" r="11" style={fill(C.b80)} />
      </g>
      <circle cx="282" cy="54" r="15" style={fill(C.ochre)} />
      <path d="M275 54 l5 5 l9 -11" style={ink(C.b20, 3)} />
    </>
  ),

  /** A key handed over at a doorway. */
  keys: (id) => (
    <>
      <Backdrop id={id} houses={false} />
      <path d="M200 140 V62 L254 22 L308 62 V140Z" style={fill(C.blue)} />
      <rect x="236" y="84" width="34" height="56" rx="2" style={fill(C.b50)} />
      <rect x="246" y="94" width="14" height="40" style={fill(C.buff)} />
      <Figure x={112} y={160} {...GOLD} pose="point" />
      <Figure x={196} y={160} {...SKY} long flip pose="point" />
      <g transform="rotate(-18 154 100)">
        <circle cx="146" cy="100" r="8" style={ink(C.ochre, 4)} />
        <path d="M154 100 H172 M166 100 V106 M171 100 V105" style={ink(C.ochre, 4)} />
      </g>
    </>
  ),

  /* ── Research lines (the home page's focus cards) ── */

  /** A health post: a worker at the door, someone arriving. */
  clinic: (id) => (
    <>
      <Backdrop id={id} />
      <path d="M150 128 V58 L204 24 L258 58 V128Z" style={fill(C.blue)} />
      <path d="M138 62 L204 20 L270 62" style={ink(C.yard, 6)} />
      <rect x="186" y="76" width="36" height="52" rx="2" style={fill(C.b50)} />
      <rect x="164" y="66" width="14" height="14" rx="2" style={fill(C.b20)} />
      <rect x="232" y="66" width="14" height="14" rx="2" style={fill(C.b20)} />
      <circle cx="204" cy="46" r="10" style={fill(C.b20)} />
      <path d="M204 40 V52 M198 46 H210" style={ink(C.ochre, 3)} />
      <path d="M30 200 C60 160 120 140 186 128" style={ink(C.b20, 10, 0.7)} />
      <Figure x={204} y={150} s={0.9} {...GOLD} long flip pose="talk" />
      <Figure x={120} y={156} s={0.9} {...SKY} pose="talk" />
      <Figure x={88} y={160} s={0.6} {...BLUE} pose="down" />
    </>
  ),

  /** Young people in a circle under a tree, one hand up. */
  youth: (id) => (
    <>
      <Backdrop id={id} houses={false} />
      <path d="M262 130 V64" style={ink(C.yard, 8)} />
      <circle cx="262" cy="46" r="34" style={fill(C.p80, 0.9)} />
      <circle cx="240" cy="62" r="20" style={fill(C.blue, 0.9)} />
      <circle cx="286" cy="36" r="18" style={fill(C.p50, 0.9)} />
      <rect x="58" y="22" width="70" height="44" rx="4" style={fill(C.yard)} />
      <path d="M68 52 L84 36 L96 46 L118 30" style={ink(C.b20, 2.6)} />
      <Figure x={52} y={138} s={0.72} {...SKY} seated chair={false} pose="raise" />
      <Figure x={106} y={140} s={0.72} {...GOLD} long seated chair={false} pose="down" />
      <Figure x={170} y={140} s={0.72} {...OCHRE} seated chair={false} flip pose="talk" />
      <Figure x={218} y={138} s={0.72} {...BLUE} long seated chair={false} flip pose="down" />
      <rect x="128" y="134" width="22" height="6" rx="1" style={fill(C.b20)} />
    </>
  ),

  /** A trainer at a flip chart, two helpers learning. */
  training: (id) => (
    <>
      <Backdrop id={id} houses={false} />
      <path d="M196 128 L204 26 L212 128 M204 26 L240 128 M204 26 L168 128" style={ink(C.yard, 3)} />
      <rect x="160" y="18" width="88" height="78" rx="3" style={fill(C.b20)} />
      <circle cx="184" cy="44" r="10" style={ink(C.blue, 3)} />
      <circle cx="224" cy="44" r="10" style={ink(C.ochre, 3)} />
      <path d="M194 44 H214" style={ink(C.p50, 3)} strokeDasharray="3 4" />
      <Lines x={172} y={68} w={64} rows={2} gap={9} c={C.p50} width={3} />
      <Figure x={282} y={150} s={0.95} {...OCHRE} flip pose="point" />
      <Figure x={58} y={150} s={0.95} {...SKY} long seated pose="down" />
      <Figure x={118} y={150} s={0.95} {...GOLD} seated pose="raise" />
    </>
  ),

  /** A balance holding two different forms level: the same measure everywhere. */
  measure: (id) => (
    <>
      <Backdrop id={id} />
      <path d="M150 138 H190 M170 138 V30" style={ink(C.yard, 5)} />
      <path d="M96 36 H244" style={ink(C.yard, 4)} />
      <circle cx="170" cy="30" r="6" style={fill(C.ochre)} />
      <path d="M96 36 L78 80 M96 36 L114 80 M244 36 L226 80 M244 36 L262 80" style={ink(C.yard, 1.6)} />
      <path d="M72 80 H120 Q96 96 72 80Z" style={fill(C.blue)} />
      <path d="M220 80 H268 Q244 96 220 80Z" style={fill(C.blue)} />
      <g transform="rotate(-4 96 62)">
        <rect x="80" y="44" width="32" height="36" rx="2" style={fill(C.b20)} />
        <Lines x={86} y={52} w={20} rows={3} gap={7} c={C.p80} width={2.2} />
      </g>
      <g transform="rotate(4 244 62)">
        <rect x="228" y="44" width="32" height="36" rx="2" style={fill(C.b20)} />
        <g style={fill(C.ochre)}>
          {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <circle key={`${r}${c}`} cx={236 + c * 8} cy={52 + r * 9} r="2.2" />))}
        </g>
      </g>
      <Figure x={40} y={160} s={0.85} {...GOLD} long pose="talk" />
    </>
  ),

  /** A circle of people opening to let someone in. */
  welcome: (id) => (
    <>
      <Backdrop id={id} />
      <path d="M40 120 A90 34 0 0 1 220 120" style={ink(C.b20, 3, 0.9)} strokeDasharray="4 6" />
      <Figure x={60} y={156} s={0.85} {...BLUE} pose="down" />
      <Figure x={112} y={150} s={0.85} {...OCHRE} long pose="talk" />
      <Figure x={164} y={150} s={0.85} {...SKY} pose="point" />
      <Figure x={262} y={156} s={0.9} {...GOLD} long flip pose="point" />
      <path d="M210 70 C218 62 226 62 230 70 C234 62 242 62 248 70 C250 80 230 92 230 92 C230 92 208 80 210 70Z" style={fill(C.ochre, 0.9)} />
    </>
  ),

  /** A mother with her baby, a health worker visiting at home. */
  mother: (id) => (
    <>
      <Backdrop id={id} houses={false} />
      <rect x="130" y="20" width="60" height="62" rx="30" style={fill(C.b20)} />
      <path d="M160 20 V82 M130 52 H190" style={ink(C.b80, 3)} />
      <circle cx="176" cy="38" r="7" style={fill(C.buff)} />
      <Figure x={96} y={150} s={1.15} {...BLUE} long seated pose="talk">
        <ellipse cx="22" cy="-36" rx="21" ry="12" style={fill(C.b20)} />
        <circle cx="40" cy="-44" r="9.5" style={fill(C.buff)} />
        <path d="M33 -50 C36 -56 44 -56 48 -50" style={ink(C.ochre, 3)} />
        <path d="M5 -44 C10 -28 24 -22 38 -30" style={ink(C.yard, 7)} />
      </Figure>
      <Figure x={236} y={150} s={1.05} {...GOLD} seated flip pose="talk" />
    </>
  ),
};

/**
 * One illustration, 16:10, cropping to fill its box. Decorative: the
 * cover's caption carries the name.
 */
export function Scene({ name, className }: { name: SceneName; className?: string }) {
  const id = `ms${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg
      className={className}
      viewBox="0 0 320 200"
      preserveAspectRatio="xMidYMid slice"
      role="presentation"
      aria-hidden
      focusable="false"
    >
      {SCENES[name](id)}
    </svg>
  );
}

export const SCENE_NAMES = Object.keys(SCENES) as SceneName[];
