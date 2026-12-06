import { Hero, MetricGrid, Section, BulletList } from "./components.jsx";
import trace from "./wattwise-trace.json";

function TranscriptBlock() {
  const roleStyle = {
    user: { label: "User", bg: "var(--bg-panel)", border: "var(--line)" },
    assistant: { label: "WattWise", bg: "var(--accent-soft)", border: "var(--line)" },
  };
  return (
    <div
      className="chart-card chart-card--plain"
      style={{ display: "flex", flexDirection: "column", gap: "0.55rem", padding: "1.1rem" }}
    >
      {trace.steps.map((s, i) => {
        if (s.role === "tool") {
          return (
            <div
              key={i}
              style={{
                fontFamily: "var(--font-mono, monospace)",
                fontSize: "0.8rem",
                color: "var(--ink-soft)",
                background: "var(--bg)",
                border: "1px dashed var(--line)",
                borderRadius: "8px",
                padding: "0.5rem 0.7rem",
              }}
            >
              <span style={{ color: "var(--accent)", fontWeight: 600 }}>tool</span>{" "}
              {s.name}({s.args}) <span style={{ opacity: 0.6 }}>&rarr;</span> {s.result}
            </div>
          );
        }
        const r = roleStyle[s.role] || roleStyle.user;
        return (
          <div
            key={i}
            style={{
              alignSelf: s.role === "user" ? "flex-end" : "flex-start",
              maxWidth: "88%",
              background: r.bg,
              border: `1px solid ${r.border}`,
              borderRadius: "12px",
              padding: "0.55rem 0.8rem",
              fontSize: "0.9rem",
            }}
          >
            <span style={{ display: "block", fontSize: "0.7rem", fontWeight: 600, color: "var(--ink-soft)", marginBottom: "0.2rem" }}>
              {r.label}
            </span>
            {s.text}
          </div>
        );
      })}
      <p style={{ fontSize: "0.72rem", color: "var(--ink-soft)", marginTop: "0.4rem", lineHeight: 1.5 }}>
        {trace.footnote}
      </p>
    </div>
  );
}

function Box({ x, y, w, h, title, sub, accent }) {
  const fg = accent ? "var(--bg)" : "var(--ink)";
  const subFg = accent ? "var(--bg)" : "var(--ink-soft)";
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="10"
        fill={accent ? "var(--accent)" : "var(--bg-panel)"}
        stroke="var(--line)"
        strokeWidth="1.5"
      />
      <text
        x={x + w / 2}
        y={sub ? y + h / 2 - 3 : y + h / 2 + 4}
        textAnchor="middle"
        fontSize="13"
        fontWeight="600"
        fill={fg}
      >
        {title}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 13} textAnchor="middle" fontSize="10.5" fill={subFg}>
          {sub}
        </text>
      )}
    </g>
  );
}

const TOOLS = [
  { label: "Location", x: 37 },
  { label: "Weather", x: 147 },
  { label: "Tariff", x: 257 },
  { label: "Wattage", x: 367 },
  { label: "Calculate", x: 477, accent: true },
  { label: "Advise", x: 587 },
];

function ArchitectureDiagram() {
  return (
    <div className="chart-card chart-card--plain">
      <svg
        viewBox="0 0 720 440"
        width="100%"
        height="auto"
        role="img"
        aria-label="WattWise architecture: an AI Assistant (a single Google ADK LLM agent) and a deterministic Guided Wizard both call one FastAPI backend of shared tools (location, weather, tariff, wattage, calculate with guardrails, advise), which use external APIs and a custom MCP server."
        style={{ fontFamily: "var(--font-body)", display: "block" }}
      >
        <defs>
          <marker id="ww-arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="var(--ink-soft)" />
          </marker>
        </defs>

        {/* Interfaces */}
        <Box x={110} y={14} w={200} h={54} title="AI Assistant" sub="single LLM agent · ADK" />
        <Box x={410} y={14} w={200} h={54} title="Guided Wizard" sub="deterministic steps" />

        {/* Interface -> backend arrows */}
        <line x1="210" y1="68" x2="210" y2="116" stroke="var(--ink-soft)" strokeWidth="1.5" markerEnd="url(#ww-arr)" />
        <line x1="510" y1="68" x2="510" y2="116" stroke="var(--ink-soft)" strokeWidth="1.5" markerEnd="url(#ww-arr)" />
        <text x="218" y="96" fontSize="10" fill="var(--ink-soft)">picks tools</text>
        <text x="518" y="96" fontSize="10" fill="var(--ink-soft)">fixed order</text>

        {/* Backend band */}
        <rect x="90" y="118" width="540" height="58" rx="12" fill="var(--accent-soft)" stroke="var(--line)" strokeWidth="1.5" />
        <text x="360" y="143" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="var(--ink-soft)">FastAPI backend</text>
        <text x="360" y="161" textAnchor="middle" fontSize="10.5" fill="var(--ink-soft)">shared tools · guardrails enforced in code</text>

        {/* Backend -> tool bus */}
        <line x1="360" y1="176" x2="360" y2="202" stroke="var(--ink-soft)" strokeWidth="1.5" />
        <line x1="85" y1="202" x2="635" y2="202" stroke="var(--ink-soft)" strokeWidth="1.5" />
        {TOOLS.map((t) => (
          <line
            key={t.label}
            x1={t.x + 48}
            y1="202"
            x2={t.x + 48}
            y2="226"
            stroke="var(--ink-soft)"
            strokeWidth="1.5"
            markerEnd="url(#ww-arr)"
          />
        ))}

        {/* Tools */}
        {TOOLS.map((t) => (
          <Box key={t.label} x={t.x} y={228} w={96} h={58} title={t.label} accent={t.accent} />
        ))}

        {/* Tools -> dependencies */}
        <line x1="195" y1="286" x2="200" y2="340" stroke="var(--ink-soft)" strokeWidth="1.5" markerEnd="url(#ww-arr)" />
        <line x1="525" y1="286" x2="520" y2="340" stroke="var(--ink-soft)" strokeWidth="1.5" markerEnd="url(#ww-arr)" />

        {/* Dependencies */}
        <Box x={70} y={342} w={260} h={70} title="External APIs" sub="Open-Meteo · IP / pincode geo" />
        <Box x={390} y={342} w={260} h={70} title="Custom MCP server" sub="appliance wattage + margins" />
      </svg>
    </div>
  );
}

export default function WattWise() {
  return (
    <section className="page case-study">
      <Hero
        title="WattWise: Electricity Bill Estimator"
        subtitle="An AI agent that calls real tools to estimate your electricity bill, with a no-LLM wizard fallback."
        stack={["Python", "Google ADK", "Groq / LiteLLM", "MCP", "Agent Evals", "Observability", "CI/CD"]}
        repoUrl="https://github.com/debapriya746-ui/wattwise"
        liveUrl="https://wattwise-3lsuu34eyh3bwo4hgfvqrd.streamlit.app/"
      />

      <MetricGrid
        metrics={[
          { value: "2", label: "modes" },
          { value: "7", label: "tools" },
          { value: "1", label: "MCP server" },
          { value: "8 + 10", label: "agent evals + fixed tests" },
        ]}
      />

      <div className="chart-card" style={{ marginBottom: "1.5rem" }}>
        <img
          src="/project-assets/wattwise/demo.gif"
          alt="WattWise agent estimating an electricity bill in the live app"
          loading="lazy"
          style={{ width: "100%", borderRadius: "8px", display: "block" }}
        />
      </div>

      <div className="in-short">
        <p>Why build it this way</p>
        <BulletList
          items={[
            "The problem is simple on purpose. Estimating a bill doesn't need an LLM, and the no-LLM wizard proves it.",
            "WattWise is a testbed for the hard part of agent engineering: an agent that is safe, evaluated, and observable, with guardrails enforced in code rather than in prompts.",
          ]}
        />
      </div>

      <Section id="architecture" title="1. Architecture">
        <p className="lede">One LLM agent picks from 7 tools; a wizard runs the same tools with no LLM.</p>
        <ArchitectureDiagram />
      </Section>

      <Section id="guardrails" title="2. Guardrails">
        <BulletList
          items={[
            "No calculation before the user confirms (enforced in code).",
            "Always a range, never one exact number.",
            "No GPS, address, or identity stored.",
          ]}
        />
      </Section>

      <Section id="evaluation" title="3. Evaluation & observability">
        <BulletList
          items={[
            "8 agent eval cases score tool selection, guardrails, and prompt-injection resistance.",
            "Latency, tokens, and tool calls tracked at /metrics.",
          ]}
        />
      </Section>

      <Section id="real-run" title="4. A real run">
        <TranscriptBlock />
      </Section>

      <Section id="weather-modeling" title="5. Weather modeling">
        <BulletList
          items={[
            "Live Open-Meteo weather; degree-days scale AC and heater use.",
            "Slab tariffs with a near-boundary warning.",
          ]}
        />
      </Section>

      <Section id="the-app" title="6. The app">
        <div className="image-stack">
          <figure className="gallery-item">
            <img
              src="/project-assets/wattwise/estimate-result.jpg"
              alt="WattWise estimate screen showing a monthly bill range"
              loading="lazy"
            />
            <figcaption>Estimate shown as a range with confidence and tariff source.</figcaption>
          </figure>
          <figure className="gallery-item">
            <img
              src="/project-assets/wattwise/verify-gate.jpg"
              alt="Human-in-the-loop verification screen"
              loading="lazy"
            />
            <figcaption>Verification gate before any calculation runs.</figcaption>
          </figure>
          <figure className="gallery-item">
            <img
              src="/project-assets/wattwise/savings-tips.jpg"
              alt="Personalized savings tips"
              loading="lazy"
            />
            <figcaption>Ranked savings tips with difficulty and impact.</figcaption>
          </figure>
        </div>
      </Section>

      <Section id="testing" title="7. Testing & deployment">
        <BulletList
          items={[
            "10 fixed (deterministic) test cases plus the 8 agent eval cases run in CI.",
            "Deployed live on Streamlit Cloud; wizard is the no-limit fallback.",
          ]}
        />
      </Section>
    </section>
  );
}
