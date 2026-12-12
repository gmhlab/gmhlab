import { lazy, Suspense, useEffect, useId, useRef, useState } from "react";
import type { InnovationChart } from "./innovation-detail-types";

const InnovationChartPlot = lazy(() => import("./innovation-chart-plot"));

const full = new Intl.NumberFormat("en-US");

/**
 * A chart on an innovation page: the plot, its legend, and the same numbers
 * as a table.
 *
 * Recharts is loaded only when a chart is about to scroll into view, which
 * also means its draw-on animation plays where it can be seen. Until then
 * (and in the server HTML, and without JS) the plot's space is held empty and
 * the table is already there to open. Recharts itself honours reduced motion
 * and gives the plot arrow-key navigation.
 */
export function InnovationResultChart({ chart }: { chart: InnovationChart }) {
  const plot = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const gradientId = `innovation-chart-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  useEffect(() => {
    const element = plot.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { threshold: 0.2 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <figure className="innovation-chart" aria-label={chart.title}>
      {chart.series.length > 1 ? (
        <ul className="innovation-chart-legend">
          {chart.series.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      ) : null}
      <div className="innovation-chart-plot" ref={plot}>
        {near ? (
          <Suspense fallback={null}>
            <InnovationChartPlot chart={chart} gradientId={gradientId} />
          </Suspense>
        ) : null}
      </div>
      <details className="innovation-chart-table">
        <summary>See the numbers</summary>
        <div>
          <table>
            <caption>{chart.title}</caption>
            <thead>
              <tr>
                <th scope="col">
                  {chart.kind === "area" ? "Period" : "Group"}
                </th>
                {chart.series.map((name) => (
                  <th scope="col" key={name}>
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {chart.points.map((point) => (
                <tr key={point.label}>
                  <th scope="row">{point.label}</th>
                  {point.values.map((value, index) => (
                    <td key={chart.series[index]}>{full.format(value)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}
