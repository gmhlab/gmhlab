import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { InnovationChart } from "./innovation-detail-types";

/**
 * The Recharts half of an innovation chart, in its own chunk: nothing but
 * `innovation-chart.tsx`'s lazy import may reference this file, or Recharts
 * lands in every page that uses any block.
 *
 * Colour comes from the page's navy island: Buff leads, GW Potomac 80% is the second
 * series, and all text wears the ordinary text roles.
 */

const SERIES_FILLS = [
  "var(--gmh-color-tertiary-container)",
  "var(--gmh-ref-gw-potomac-80)",
];
const AXIS = {
  fill: "var(--gmh-color-on-surface-variant)",
  fontSize: 13,
} as const;

const full = new Intl.NumberFormat("en-US");
const compact = new Intl.NumberFormat("en-US", { notation: "compact" });

/** Axis ticks from zero past `max`, in steps of 1, 2 or 5 × a power of ten. */
function roundTicks(max: number) {
  const raw = Math.max(max, 1) / 4;
  const power = 10 ** Math.floor(Math.log10(raw));
  const step = power * ([1, 2, 5].find((n) => n * power >= raw) ?? 10);
  return Array.from({ length: Math.ceil(max / step) + 1 }, (_, i) => i * step);
}

/** The plot's rows: the point's own values, plus its change on the last. */
function toRows(chart: InnovationChart) {
  return chart.points.map((point, index) => ({
    label: point.label,
    change:
      index > 0
        ? point.values[0]! - chart.points[index - 1]!.values[0]!
        : undefined,
    ...Object.fromEntries(point.values.map((value, i) => [`v${i}`, value])),
  }));
}

type TooltipContentProps = {
  active?: boolean;
  label?: string | number;
  payload?: readonly {
    value?: unknown;
    color?: string;
    payload?: { change?: number };
  }[];
};

function ChartTooltip({
  active,
  label,
  payload,
  chart,
}: TooltipContentProps & { chart: InnovationChart }) {
  if (!active || !payload?.length) return null;
  const change = payload[0]?.payload?.change;
  return (
    <div className="innovation-chart-tooltip">
      <span>{label}</span>
      {payload.map((entry, index) => (
        <span key={chart.series[index]}>
          <i style={{ background: SERIES_FILLS[index] }} />
          <strong>{full.format(Number(entry.value))}</strong>{" "}
          {chart.series[index]?.toLowerCase()}
        </span>
      ))}
      {chart.changeLabel && change !== undefined ? (
        <span>
          +{full.format(change)} {chart.changeLabel}
        </span>
      ) : null}
    </div>
  );
}

export default function InnovationChartPlot({
  chart,
  gradientId,
}: {
  chart: InnovationChart;
  gradientId: string;
}) {
  const rows = toRows(chart);
  const ticks = new Map(
    chart.points.flatMap((point) =>
      point.tick ? [[point.label, point.tick] as const] : [],
    ),
  );

  if (chart.kind === "area") {
    const yTicks = roundTicks(
      Math.max(...chart.points.map((point) => point.values[0]!)),
    );
    return (
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={rows}
          margin={{ top: 12, right: 12, bottom: 0, left: 0 }}
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={SERIES_FILLS[0]} stopOpacity={0.55} />
              <stop offset="100%" stopColor={SERIES_FILLS[0]} stopOpacity={0.04} />
            </linearGradient>
          </defs>
          <CartesianGrid
            vertical={false}
            stroke="var(--gmh-color-outline-variant)"
          />
          <XAxis
            dataKey="label"
            ticks={[...ticks.keys()]}
            tickFormatter={(label: string) => ticks.get(label) ?? ""}
            interval={0}
            tick={AXIS}
            tickLine={false}
            tickMargin={10}
            axisLine={{ stroke: "var(--gmh-color-outline)" }}
          />
          <YAxis
            tick={AXIS}
            tickFormatter={(value: number) => compact.format(value)}
            tickLine={false}
            axisLine={false}
            ticks={yTicks}
            domain={[0, yTicks.at(-1)!]}
            width={44}
          />
          <Tooltip
            content={<ChartTooltip chart={chart} />}
            cursor={{ stroke: "var(--gmh-color-on-surface-variant)" }}
          />
          <Area
            type="monotone"
            dataKey="v0"
            stroke={SERIES_FILLS[0]}
            strokeWidth={2.5}
            fill={`url(#${gradientId})`}
            activeDot={{
              r: 6,
              fill: SERIES_FILLS[0],
              stroke: "var(--gmh-color-fixed-navy-deep)",
              strokeWidth: 2,
            }}
            animationDuration={1400}
          />
        </AreaChart>
      </ResponsiveContainer>
    );
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      {/* Every column prints its value, so the y axis would only repeat it. */}
      <BarChart
        data={rows}
        margin={{ top: 28, right: 0, bottom: 0, left: 0 }}
        barGap={4}
      >
        <XAxis
          dataKey="label"
          interval={0}
          tick={AXIS}
          tickLine={false}
          tickMargin={10}
          axisLine={{ stroke: "var(--gmh-color-outline)" }}
        />
        <YAxis hide domain={[0, "dataMax"]} />
        <Tooltip
          content={<ChartTooltip chart={chart} />}
          cursor={{
            fill: "var(--gmh-color-on-surface)",
            fillOpacity: 0.06,
            stroke: "none",
          }}
          // Above the plot, so it never covers the neighbours' values.
          position={{ y: -64 }}
          allowEscapeViewBox={{ y: true }}
        />
        {chart.series.map((name, index) => (
          <Bar
            key={name}
            dataKey={`v${index}`}
            fill={SERIES_FILLS[index]}
            maxBarSize={44}
            minPointSize={2}
            radius={[4, 4, 0, 0]}
            animationDuration={900}
            animationBegin={index * 150}
          >
            <LabelList
              dataKey={`v${index}`}
              position="top"
              offset={8}
              formatter={(value: unknown) => full.format(Number(value))}
              fill="var(--gmh-color-on-surface)"
              fontSize={14}
            />
          </Bar>
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
}
