import { Hero, MetricGrid, Section, BulletList, DataTable, ResultGrid } from "./components.jsx";
import { ChartFigure, BarPlot } from "./charts.jsx";

// All numbers come from the team's notebook and memo (EPSY 5641, Group 5).
// Challenger minus benchmark average watch time, by customer tenure.
const diffByTenure = [
  { tenure: "<1 yr", diff: 9.65, highlight: true },
  { tenure: "1 yr", diff: 26.5, highlight: true },
  { tenure: "2 yrs", diff: -2.05, highlight: false },
  { tenure: "3 yrs", diff: 2.38, highlight: false },
  { tenure: "4 yrs", diff: -43.48, highlight: false },
];

const fmtMin = (v) => `${v > 0 ? "+" : ""}${v} min`;

export default function ABTestRecommender() {
  return (
    <section className="page case-study">
      <Hero
        title="A/B Test: Does a New Recommendation Algorithm Increase Watch Time?"
        subtitle="A streaming service tested a new video-recommendation algorithm against its current one. We analyzed the experiment and wrote a decision memo for non-technical readers. A team of three."
        stack={["Python", "pandas", "SciPy", "statsmodels", "Plotly", "Power Analysis"]}
        repoUrl="https://github.com/debapriya746-ui/ab-test-recommender-watch-time"
      />

      <MetricGrid
        metrics={[
          { value: "323", label: "customers in the experiment" },
          { value: "37%", label: "assigned to the new algorithm" },
          { value: "+7.9%", label: "watch time (+9.67 min a day, not significant)" },
          { value: "~1,000", label: "customers needed for a reliable answer" },
        ]}
      />

      <div className="in-short">
        <p>In short</p>
        <BulletList
          items={[
            "Customers shown the new algorithm watched 9.67 minutes more per day on average (a 7.9% lift), but the difference was not statistically significant (p = 0.089).",
            "The gain appeared mainly among newer customers, who made up 63% of the sample. For long-time customers, the current algorithm did as well or better.",
            "Recommendation: don't replace the current algorithm yet. Rerun the test with at least 1,000 customers over a month.",
          ]}
        />
      </div>

      <Section id="question" title="1. The question">
        <BulletList
          items={[
            "The machine-learning team built a new recommendation algorithm (the challenger). The goal is more watch time.",
            "The current algorithm (the benchmark) is already very good, so before seeing any data we expected the challenger to do slightly worse.",
            "That is why only about a third of customers were assigned to the challenger: it limits the risk if the new algorithm hurts watch time.",
            "Outcome: average minutes per day each customer spent in the app over one week.",
          ]}
        />
      </Section>

      <Section id="sample" title="2. The experiment and the sample">
        <BulletList
          items={[
            "323 customers were randomly assigned. We removed one brand-new customer with zero watch time and zero tenure, leaving 322.",
            "119 customers (37%) got the challenger and 203 got the benchmark.",
            "The two groups were similar before the test, as random assignment should make them:",
          ]}
        />
        <DataTable
          columns={["", "Benchmark", "Challenger"]}
          rows={[
            ["Customers", "203", "119"],
            ["Average age", "21.17 years", "20.82 years"],
            ["Average tenure", "0.61 years", "0.56 years"],
          ]}
        />
        <p className="lede" style={{ marginTop: "1rem" }}>
          Most customers were new: 63.7% had been subscribed for less than a year. The benchmark group averaged
          122.94 minutes, significantly above the 115-minute average for all users (t = 2.31, p = 0.02), so this
          sample watches more than a typical customer.
        </p>
      </Section>

      <Section id="findings" title="3. Findings">
        <ResultGrid
          results={[
            { value: "122.94 min", label: "Benchmark average", note: "≈ 2.05 hours per day" },
            { value: "132.61 min", label: "Challenger average", note: "≈ 2.21 hours per day" },
            { value: "+9.67 min", label: "Difference", note: "t = 1.71, p = 0.089 (Welch's t-test)" },
          ]}
        />
        <p className="lede" style={{ marginTop: "1rem" }}>
          The challenger's customers watched more on average, but a difference this size could plausibly come from
          random variation between the groups. At the usual 5% threshold, the test does not show that the new
          algorithm increases watch time.
        </p>
      </Section>

      <Section id="tenure" title="4. Looking deeper: who watched more?">
        <ChartFigure
          caption="The challenger's advantage appears among customers with a year or less on the platform. For longer-tenure customers, the benchmark did as well or better."
          note="Challenger minus benchmark, average daily watch time. Grey bars are groups with fewer than 10 challenger customers each (7, 4 and 3), so their numbers are very noisy."
        >
          <BarPlot data={diffByTenure} x="tenure" y="diff" label="Difference" valueFormat={fmtMin} refValue={0} />
        </ChartFigure>
        <BulletList
          items={[
            "Customers with under a year of tenure make up 63% of the sample, so they drive the overall average.",
            "Watch time also rises steeply with tenure (about 101–111 minutes a day for new customers vs. about 205 for 3-year customers), which makes the overall numbers noisy.",
            "So based on this data alone, we cannot confirm that the challenger increases watch time for customers in general.",
          ]}
        />
      </Section>

      <Section id="power" title="5. How big a test would give a clear answer?">
        <DataTable
          columns={["Step", "Result"]}
          rows={[
            ["Smallest effect worth detecting", "9 minutes per day"],
            ["As a standardized effect size", "0.18 standard deviations"],
            ["Customers needed (80% power, 5% significance, same 37/63 split)", "~1,002: 370 challenger, 631 benchmark"],
          ]}
        />
        <p className="lede" style={{ marginTop: "1rem" }}>
          Our test had 322 customers, about a third of what is needed to reliably detect a 9-minute effect. A null
          result here is therefore weak evidence either way.
        </p>
      </Section>

      <Section id="recommendation" title="6. Recommendation">
        <BulletList
          items={[
            "Don't replace the benchmark yet, and don't discard the challenger either.",
            "Rerun the experiment with at least 1,000 customers, keeping the same split.",
            "Run it for a month instead of a week, to capture normal swings in viewing behavior and to see whether the early gain among new customers lasts.",
          ]}
        />
      </Section>

      <Section id="limitations" title="7. Limitations">
        <BulletList
          items={[
            "Small sample: the test was underpowered for the effect size that matters.",
            "One week is short. A new algorithm can get a temporary boost simply because it is new.",
            "The sample watches more than the average user, so results may not carry over to all customers.",
            "Splitting by tenure leaves very few customers in the long-tenure groups, so those comparisons are descriptive, not conclusive.",
          ]}
        />
      </Section>
    </section>
  );
}
