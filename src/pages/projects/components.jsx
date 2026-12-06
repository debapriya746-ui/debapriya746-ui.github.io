import { useState } from "react";
import { Link } from "react-router-dom";
import {
  BarChart,
  Bar,
  ErrorBar,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
  Legend,
} from "recharts";

/* ---------------- Hero ---------------- */
export function Hero({ title, subtitle, stack, repoUrl, liveUrl, liveLabel = "Live demo ↗", status, backTo = "/projects", backLabel = "← All projects", ctaLabel = "View on GitHub", ctaDownload = false }) {
  return (
    <div className="case-hero">
      {backTo && <Link className="back-link" to={backTo}>{backLabel}</Link>}
      <h1 className="case-hero-title">{title}</h1>
      <p className="case-hero-subtitle">{subtitle}</p>
      <div className="case-hero-row">
        <div className="tag-row">
          {status && <span className="status-badge">{status}</span>}
          {stack.map((s) => (
            <span className="tag" key={s}>{s}</span>
          ))}
        </div>
        {(liveUrl || repoUrl) && (
          <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
            {liveUrl && (
              <a
                className="case-hero-btn case-hero-btn--primary"
                href={liveUrl}
                target="_blank"
                rel="noreferrer"
              >
                {liveLabel}
              </a>
            )}
            {repoUrl && (
              <a
                className="case-hero-btn"
                href={repoUrl}
                target="_blank"
                rel="noreferrer"
                {...(ctaDownload ? { download: true } : {})}
              >
                {ctaLabel}
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* Kept for pages not yet migrated to the case-study Hero */
export function ProjectHeader({ title, date, stack, repoUrl, status, summary }) {
  return (
    <>
      <Link className="back-link" to="/projects">← All projects</Link>
      <div className="entry-head">
        <h1 className="section-title" style={{ marginBottom: 0 }}>{title}</h1>
        <p className="entry-date">{date}</p>
      </div>
      <div className="tag-row" style={{ margin: "0.75rem 0 1.1rem" }}>
        {status && <span className="status-badge">{status}</span>}
        {stack.map((s) => (
          <span className="tag" key={s}>{s}</span>
        ))}
      </div>
      <p className="lede">{summary}</p>
      {repoUrl && (
        <a className="repo-link" href={repoUrl} target="_blank" rel="noreferrer">
          View repository on GitHub →
        </a>
      )}
    </>
  );
}

/* ---------------- Metrics ---------------- */
// Big-number stat cards -- the core scannable "results at a glance" row
export function StatGrid({ stats }) {
  return (
    <div className="stat-grid">
      {stats.map((s) => (
        <div className="stat-card" key={s.label}>
          <p className="stat-value">{s.value}</p>
          <p className="stat-label">{s.label}</p>
        </div>
      ))}
    </div>
  );
}

// Larger hero-adjacent metric cards for a case-study top section
export function MetricGrid({ metrics }) {
  return (
    <div className="metric-grid">
      {metrics.map((m) => (
        <div className="metric-card" key={m.label}>
          <p className="metric-value">{m.value}</p>
          <p className="metric-label">{m.label}</p>
        </div>
      ))}
    </div>
  );
}

/* ---------------- Layout blocks ---------------- */
export function Block({ title, children }) {
  return (
    <div className="project-block">
      <p className="skill-group-title">{title}</p>
      {children}
    </div>
  );
}

// Wraps a project sub-section with its own anchor id and heading
export function Section({ id, title, eyebrow, children }) {
  return (
    <div className="project-section" id={id}>
      {eyebrow && <p className="project-section-eyebrow">{eyebrow}</p>}
      <p className="project-section-title">{title}</p>
      {children}
    </div>
  );
}

export function BulletList({ items }) {
  return (
    <ul className="detail-list">
      {items.map((item, i) => <li key={i}>{item}</li>)}
    </ul>
  );
}

export function DataTable({ columns, rows }) {
  return (
    <div className="data-table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((c) => <th key={c}>{c}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => <td key={j}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------------- Case-study specific ---------------- */

// Two-column "why this is hard" comparison card
export function ChallengeGrid({ items }) {
  return (
    <div className="challenge-grid">
      {items.map((item) => (
        <div className="challenge-card" key={item.title}>
          <p className="challenge-card-title">{item.title}</p>
          <p className="challenge-card-text">{item.text}</p>
          {item.tags && (
            <div className="tag-row" style={{ marginTop: "0.75rem" }}>
              {item.tags.map((t) => <span className="tag tag--muted" key={t}>{t}</span>)}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// Horizontal visual pipeline of steps, replacing a long numbered list
export function PipelineFlow({ steps }) {
  return (
    <div className="pipeline-flow">
      {steps.map((step, i) => (
        <div className="pipeline-flow-step" key={step.title}>
          <div className="pipeline-flow-node">
            <span className="pipeline-flow-index">{i + 1}</span>
            <p className="pipeline-flow-title">{step.title}</p>
            <p className="pipeline-flow-text">{step.text}</p>
          </div>
          {i < steps.length - 1 && <span className="pipeline-flow-arrow">→</span>}
        </div>
      ))}
    </div>
  );
}

// Side-by-side model comparison cards, replacing a plain table for top-level comparison
export function ModelCompareGrid({ models }) {
  return (
    <div className="model-compare-grid">
      {models.map((m) => (
        <div className={`model-card${m.highlight ? " model-card--highlight" : ""}`} key={m.name}>
          <p className="model-card-name">{m.name}</p>
          <p className="model-card-use">{m.use}</p>
          <ul className="model-card-list">
            {m.points.map((p, i) => <li key={i}>{p}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}

// Compact result cards for headline outcomes (used above the fold, near the top)
export function ResultGrid({ results }) {
  return (
    <div className="result-grid">
      {results.map((r) => (
        <div className="result-card" key={r.label}>
          <p className="result-value">{r.value}</p>
          <p className="result-label">{r.label}</p>
          {r.note && <p className="result-note">{r.note}</p>}
        </div>
      ))}
    </div>
  );
}

// Collapsible section for pushing dense diagnostics out of the main scroll flow
export function Collapsible({ title, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={`collapsible${open ? " collapsible--open" : ""}`}>
      <button
        type="button"
        className="collapsible-trigger"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        <span>{title}</span>
        <span className="collapsible-chevron">{open ? "−" : "+"}</span>
      </button>
      {open && <div className="collapsible-body">{children}</div>}
    </div>
  );
}

// Simple image card with caption, used for the trimmed "visual analysis" section
export function FigureCard({ src, alt, caption }) {
  return (
    <figure className="figure-card">
      <img src={src} alt={alt} loading="lazy" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

// Labeled code snippet, used as concrete proof of a specific implementation detail
export function CodeBlock({ title, note, code }) {
  return (
    <div className="code-block">
      {title && <p className="code-block-title">{title}</p>}
      <pre><code>{code}</code></pre>
      {note && <p className="code-block-note">{note}</p>}
    </div>
  );
}

const CHART_COLORS = ["#1B3A5C", "#5B8AC0", "#9FB8CC", "#3D5A75"];

export function ClassBalanceChart({ data }) {
  return (
    <div className="chart-card">
      <ResponsiveContainer width="100%" height={260}>
        <PieChart margin={{ top: 10, right: 10, bottom: 0, left: 10 }}>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={78}
            label={({ value }) => `${value}%`}
            labelLine={false}
          >
            {data.map((_, i) => (
              <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend verticalAlign="bottom" height={32} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export function FeatureImportanceChart({ data, metricLabel = "Importance", unit = "", labelWidth = 150 }) {
  return (
    <div className="chart-card">
      <ResponsiveContainer width="100%" height={Math.max(260, data.length * 24)}>
        <BarChart data={data} layout="vertical" margin={{ top: 10, right: 30, left: 10, bottom: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--line)" horizontal={false} />
          <XAxis type="number" tick={{ fill: "var(--ink-soft)", fontSize: 11 }} />
          <YAxis type="category" dataKey="feature" width={labelWidth} tick={{ fill: "var(--ink-soft)", fontSize: 10 }} />
          <Tooltip formatter={(value) => [`${value}${unit}`, metricLabel]} />
          <Bar dataKey="importance" radius={[0, 6, 6, 0]}>
            {data.map((_, i) => (
              <Cell key={i} fill={i === 0 ? "#1B3A5C" : "#9FB8CC"} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

// Point-range plot: a dot at the mean with a 95% CI whisker either side -
// the standard way to show an estimate + uncertainty (forest plots,
// experiment-result dashboards), versus a bar's filled length implying a
// magnitude from zero. All three points share one accent color - they're
// read by their own text label, not by a color ramp.
// `data` items: { pipeline, value, lower, upper }
export function AvoidRecallChart({ data }) {
  const points = data.map((d) => ({ ...d, errorX: [d.value - d.lower, d.upper - d.value] }));
  // Two invisible series positioned exactly at each point's CI bounds -
  // reuses recharts' own x-scale to place each bound label precisely at the
  // whisker's end, instead of a manual pixel calculation.
  const lowerAnchors = data.map((d) => ({ pipeline: d.pipeline, value: d.lower, display: d.lower }));
  const upperAnchors = data.map((d) => ({ pipeline: d.pipeline, value: d.upper, display: d.upper }));

  function Dot({ cx, cy, payload }) {
    return (
      <g>
        <circle cx={cx} cy={cy} r={13} fill="transparent" />
        <circle cx={cx} cy={cy} r={6} fill="var(--accent)" stroke="var(--bg)" strokeWidth={2} />
        <text x={cx} y={cy - 15} textAnchor="middle" fill="var(--ink)" fontSize={13} fontWeight={600}>
          {payload.value}%
        </text>
      </g>
    );
  }

  function BoundLabel({ cx, cy, payload }) {
    return (
      <text x={cx} y={cy + 19} textAnchor="middle" fill="var(--ink-soft)" fontSize={10} pointerEvents="none">
        {payload.display}%
      </text>
    );
  }

  return (
    <div className="chart-card chart-card--plain">
      <ResponsiveContainer width="100%" height={280}>
        <ScatterChart margin={{ top: 24, right: 24, left: 10, bottom: 26 }}>
          <CartesianGrid stroke="var(--line)" horizontal={false} />
          <XAxis
            type="number"
            dataKey="value"
            domain={[0, 100]}
            ticks={[0, 25, 50, 75, 100]}
            tickFormatter={(v) => `${v}%`}
            tick={{ fill: "var(--ink-soft)", fontSize: 11 }}
            label={{ value: "Avoid-recall", position: "insideBottom", offset: -14, fill: "var(--ink-soft)", fontSize: 12 }}
          />
          <YAxis type="category" dataKey="pipeline" width={170} tick={{ fill: "var(--ink-soft)", fontSize: 12 }} />
          <Tooltip
            formatter={(value, _name, props) => [`${value}% (95% CI ${props.payload.lower}-${props.payload.upper}%)`, "Avoid-recall"]}
            contentStyle={{ background: "var(--bg-panel)", border: "1px solid var(--line)", borderRadius: 8 }}
            labelStyle={{ color: "var(--ink)" }}
          />
          <Scatter data={points} shape={Dot}>
            <ErrorBar dataKey="errorX" direction="x" width={6} strokeWidth={2} stroke="var(--ink-soft)" />
          </Scatter>
          <Scatter data={lowerAnchors} shape={BoundLabel} isAnimationActive={false} />
          <Scatter data={upperAnchors} shape={BoundLabel} isAnimationActive={false} />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
}
