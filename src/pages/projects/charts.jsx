// Data-driven charts for project pages. Every chart reads real project
// results (JSON exported from the original analysis), shows exact values on
// hover, and carries a one-line "so what" caption.
import {
  ComposedChart,
  LineChart,
  Line,
  Bar,
  Scatter,
  LabelList,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
  Legend,
} from "recharts";

export const SERIES = ["var(--accent)", "#D9622B", "#7A8B99"];

const axisTick = { fill: "var(--ink-soft)", fontSize: 11 };
const tooltipStyle = {
  contentStyle: { background: "var(--bg-panel)", border: "1px solid var(--line)", borderRadius: 8, fontSize: 12 },
  labelStyle: { color: "var(--ink)", fontWeight: 600 },
};

// Figure wrapper: chart + "so what" caption + optional source note.
export function ChartFigure({ caption, note, children }) {
  return (
    <figure className="chart-figure">
      <div className="chart-card chart-card--plain">{children}</div>
      {caption && <figcaption>{caption}</figcaption>}
      {note && <p className="chart-note">{note}</p>}
    </figure>
  );
}

// Original project image + "so what" caption + optional source note.
export function ImageFigure({ src, alt, caption, note, narrow = false }) {
  return (
    <figure className={`chart-figure${narrow ? " chart-figure--narrow" : ""}`}>
      <img className="chart-figure-img" src={src} alt={alt} loading="lazy" />
      {caption && <figcaption>{caption}</figcaption>}
      {note && <p className="chart-note">{note}</p>}
    </figure>
  );
}

// Observed rate per level with 95% interval whiskers and a base-rate line.
// levels: [{ level, n, rate, lo, hi }] in percent.
export function RateDotChart({ title, levels, baseRate, yMax = 50, height = 230, minN = 30 }) {
  // The interval is drawn as a thin floating bar [lo, hi]; the dot sits on top.
  const data = levels.map((d) => ({ ...d, range: [d.lo, d.hi], small: d.n < minN }));
  function Dot({ cx, cy, payload }) {
    const fill = payload.small ? "var(--ink-soft)" : "var(--accent)";
    return (
      <g>
        <circle cx={cx} cy={cy} r={6} fill={fill} stroke="var(--bg)" strokeWidth={2} />
        <text x={cx + 10} y={cy + 4} fill="var(--ink)" fontSize={11} fontWeight={600} stroke="var(--bg)" strokeWidth={4} style={{ paintOrder: "stroke" }}>{payload.rate}%</text>
      </g>
    );
  }
  return (
    <div className="rate-chart">
      <p className="rate-chart-title">{title}</p>
      <ResponsiveContainer width="100%" height={height}>
        <ComposedChart data={data} margin={{ top: 16, right: 8, left: -18, bottom: 4 }}>
          <CartesianGrid stroke="var(--line)" vertical={false} />
          <XAxis dataKey="level" tick={{ ...axisTick, fontSize: 10.5 }} interval={0} padding={{ left: 18, right: 30 }} />
          <YAxis domain={[0, yMax]} tickFormatter={(v) => `${v}%`} tick={axisTick} />
          <ReferenceLine y={baseRate} stroke="var(--ink-soft)" strokeDasharray="3 3" />
          <Tooltip
            {...tooltipStyle}
            formatter={(_v, name, p) =>
              name === "range" ? null : [`${p.payload.rate}% (95% CI ${p.payload.lo}–${p.payload.hi}%), n = ${p.payload.n.toLocaleString()}`, "Recovered"]
            }
          />
          <Bar dataKey="range" barSize={3} fill="var(--ink-soft)" isAnimationActive={false} />
          <Scatter dataKey="rate" shape={Dot} isAnimationActive={false} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

// One value per step with ±SD whiskers; used for feature ablations.
// steps: [{ short, f1, sd, columns }]
export function StepChart({ steps, valueKey = "f1", sdKey = "sd", yDomain, yTicks, label = "F1", height = 300 }) {
  const data = steps.map((s) => ({ ...s, range: [s[valueKey] - s[sdKey], s[valueKey] + s[sdKey]] }));
  return (
    <ResponsiveContainer width="100%" height={height}>
      <ComposedChart data={data} margin={{ top: 24, right: 20, left: -8, bottom: 4 }}>
        <CartesianGrid stroke="var(--line)" vertical={false} />
        <XAxis dataKey="short" tick={axisTick} interval={0} padding={{ left: 40, right: 40 }} />
        <YAxis domain={yDomain} ticks={yTicks} tick={axisTick} tickFormatter={(v) => v.toFixed(2)} />
        <Tooltip
          {...tooltipStyle}
          labelFormatter={(_l, p) => (p && p[0] ? p[0].payload.step : "")}
          formatter={(_v, name, p) =>
            name === "range" ? null : [`${p.payload[valueKey].toFixed(3)} ± ${p.payload[sdKey].toFixed(3)} (${p.payload.columns} columns)`, label]
          }
        />
        <Bar dataKey="range" barSize={3} fill="var(--ink-soft)" isAnimationActive={false} />
        <Line dataKey={valueKey} stroke="var(--accent)" strokeWidth={2.5} dot={{ r: 5, fill: "var(--accent)" }} isAnimationActive={false}>
          <LabelList dataKey={valueKey} position="left" offset={10} formatter={(v) => v.toFixed(3)} fill="var(--ink)" fontSize={11} fontWeight={600}
            stroke="var(--bg)" strokeWidth={4} style={{ paintOrder: "stroke" }} />
        </Line>
      </ComposedChart>
    </ResponsiveContainer>
  );
}

// Several series over a numeric x; optional vertical/horizontal reference lines.
// series: [{ key, label, color }]; refX/refY: [{ value, label, dashed }]
export function LinePlot({ data, x, series, xLabel, xType = "number", xInterval, yDomain = [0, 1], yTicks, yFormat = (v) => v, refX = [], refY = [], dots = false, height = 300 }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 16, right: 20, left: -8, bottom: 18 }}>
        <CartesianGrid stroke="var(--line)" vertical={false} />
        <XAxis
          dataKey={x}
          type={xType}
          domain={xType === "number" ? ["dataMin", "dataMax"] : undefined}
          interval={xInterval}
          padding={xType === "number" ? undefined : { left: 20, right: 20 }}
          tick={axisTick}
          label={{ value: xLabel, position: "insideBottom", offset: -10, fill: "var(--ink-soft)", fontSize: 12 }}
        />
        <YAxis domain={yDomain} ticks={yTicks} tick={axisTick} tickFormatter={yFormat} />
        <Tooltip {...tooltipStyle} labelFormatter={(v) => `${xLabel} ${v}`} formatter={(v, name) => [yFormat(v), name]} />
        <Legend verticalAlign="top" height={26} iconType="plainline" wrapperStyle={{ fontSize: 12 }} />
        {refX.map((r) => (
          <ReferenceLine key={`x${r.value}`} x={r.value} stroke={r.color || "var(--ink-soft)"} strokeDasharray={r.dashed ? "4 4" : undefined}
            label={{ value: r.label, position: "insideTopRight", fill: r.color || "var(--ink-soft)", fontSize: 11 }} />
        ))}
        {refY.map((r) => (
          <ReferenceLine key={`y${r.value}`} y={r.value} stroke="var(--ink-soft)" strokeDasharray="3 3"
            label={{ value: r.label, position: r.position || "insideBottomLeft", fill: "var(--ink-soft)", fontSize: 11 }} />
        ))}
        {series.map((s) => (
          <Line key={s.key} dataKey={s.key} name={s.label} stroke={s.color} strokeWidth={2.5} isAnimationActive={false}
            dot={dots ? { r: 4, fill: s.color } : false} />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}

// Bars with value labels. Vertical (categories on x) or horizontal (categories on y).
// data rows: { [x]: label, [y]: value, highlight?: bool }
export function BarPlot({ data, x, y, label, horizontal = false, valueFormat = (v) => v, domain, refValue, refLabel, categoryWidth = 150, height }) {
  const h = height || (horizontal ? Math.max(180, data.length * 30 + 40) : 260);
  const fill = (d) => (d.highlight === false ? "var(--ink-soft)" : "var(--accent)");
  const valueAxis = <XAxis type="number" domain={domain} tick={axisTick} tickFormatter={valueFormat} />;
  return (
    <ResponsiveContainer width="100%" height={h}>
      <ComposedChart data={data} layout={horizontal ? "vertical" : "horizontal"}
        margin={{ top: 20, right: horizontal ? 56 : 12, left: horizontal ? 4 : -8, bottom: 4 }}>
        <CartesianGrid stroke="var(--line)" horizontal={!horizontal} vertical={horizontal} />
        {horizontal ? valueAxis : <XAxis dataKey={x} tick={axisTick} interval={0} />}
        {horizontal
          ? <YAxis type="category" dataKey={x} width={categoryWidth} tick={axisTick} interval={0} />
          : <YAxis domain={domain} tick={axisTick} tickFormatter={valueFormat} />}
        {refValue !== undefined && (
          horizontal
            ? <ReferenceLine x={refValue} stroke="var(--ink-soft)" strokeDasharray="3 3" label={{ value: refLabel, position: "top", fill: "var(--ink-soft)", fontSize: 11 }} />
            : <ReferenceLine y={refValue} stroke="var(--ink-soft)" strokeDasharray="3 3" label={{ value: refLabel, position: "insideTopRight", fill: "var(--ink-soft)", fontSize: 11 }} />
        )}
        <Tooltip {...tooltipStyle} cursor={{ fill: "var(--accent-soft)" }} formatter={(v) => [valueFormat(v), label]} />
        <Bar dataKey={y} isAnimationActive={false} barSize={horizontal ? 16 : undefined}
          shape={(p) => <rect x={p.x} y={p.y} width={p.width} height={p.height} rx={3} fill={fill(p.payload)} />}>
          <LabelList dataKey={y} position={horizontal ? "right" : "top"} formatter={valueFormat} fill="var(--ink)" fontSize={11} fontWeight={600} />
        </Bar>
      </ComposedChart>
    </ResponsiveContainer>
  );
}
