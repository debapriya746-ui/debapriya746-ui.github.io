import { Hero, MetricGrid, Section, BulletList, Collapsible, AvoidRecallChart, ResultGrid, ChallengeGrid, DataTable, CodeBlock, FeatureImportanceChart } from "./components.jsx";
import DietaryPipelineDiagram from "./DietaryPipelineDiagram.jsx";

// Primary safety metric: fraction of genuinely tag-risky foods each pipeline
// correctly labeled "avoid" (n = 95 risky foods, held out ground truth).
const avoidRecallData = [
  { pipeline: "P1: LLM only", value: 53.7, lower: 43.7, upper: 63.7 },
  { pipeline: "P2: + GraphRAG", value: 68.4, lower: 59.1, upper: 77.8 },
  { pipeline: "P3: + Rule engine", value: 77.9, lower: 69.6, upper: 86.2 },
];

export default function DietaryRecommendation() {
  return (
    <section className="page case-study dietary-page">
      <Hero
        title="Multimodal Dietary Recommendation System"
        subtitle="A UConn MINDS Lab research project testing whether hybrid retrieval and clinical rule constraints make LLM-based dietary recommendations safer than an LLM acting alone on a patient's meal photo."
        status="Ongoing"
        stack={["Python", "Llama 3.3 70B", "GraphRAG", "Rule Engine"]}
      />

      <MetricGrid
        metrics={[
          { value: "5,123", label: "NHANES participants" },
          { value: "4,895", label: "foods in FNDDS" },
          { value: "5", label: "clinical conditions" },
          { value: "3", label: "pipelines compared" },
        ]}
      />

      <Section id="business-context" title="1. Business context">
        <p className="lede">
          An unconstrained LLM can confidently recommend food that's unsafe for a patient's clinical condition. For
          someone managing diabetes, high cholesterol, or hypertension, a wrong "safe to eat" call isn't a UX flaw -
          it's a health risk.
        </p>
        <BulletList
          items={[
            "Does grounding the LLM in real nutrition records (GraphRAG over NHANES/FNDDS) reduce unsafe recommendations?",
            "Does adding an explicit clinical rule engine on top of retrieval reduce them further?",
            "Where does each layer actually earn its keep, versus adding cost without improving safety?",
          ]}
        />
      </Section>

      <Section id="approach" title="2. Approach: three pipelines">
        <p className="lede" style={{ marginBottom: "1.25rem" }}>
          A meal photo and clinical profile feed a vision LLM that extracts structured food data, then fork into three
          pipelines evaluated independently so each added layer's effect can be isolated.
        </p>
        <DietaryPipelineDiagram />
        <BulletList
          items={[
            "P1 - LLM only: Llama 3.3 70B recommends directly from the structured food output, no retrieval or rules.",
            "P2 - + GraphRAG: retrieval grounds the recommendation in matched NHANES/FNDDS nutrition records before the LLM responds.",
            "P3 - + Rule engine: a clinical rule engine filters the retrieved matches down to a safe list before the LLM recommends from it.",
          ]}
        />
        <CodeBlock
          title="Real P3 output - one food entity, from the evaluation set"
          note="Same food, same patient, three pipelines: P1 gave a plain-text opinion with nothing to check it against; P3 grounds the call in 10 pre-verified, condition-safe alternatives and returns a checkable compliant flag."
          code={`{
  "food_entity": "Chicken \\"wings\\" with other sauces or seasoning, from fast food / restaurant",
  "conditions": ["high_cholesterol"],
  "pipeline": "p3",
  "p3_compliant": true,
  "p3_foods_matched": [
    "Chicken in soy-based sauce, rice and vegetables, frozen meal",
    "Chicken or turkey and rice with tomato-based sauce",
    "Teriyaki chicken with rice and vegetable, diet frozen meal"
  ],
  "p3_foods_matched_total": 10,
  "inference_time_sec": 1.231
}`}
        />
      </Section>

      <Section id="data" title="3. Data">
        <p className="lede" style={{ marginBottom: "0.75rem" }}>
          NHANES 2021-23 adults with ≥1 of 5 chronic conditions, matched against FNDDS foods tagged with 19 binary
          nutrition rules. Every rule-engine threshold traces to a clinical source, not a guess:
        </p>
        <DataTable
          columns={["Condition", "Threshold", "Source"]}
          rows={[
            ["Obesity", "BMI ≥ 30", "WHO"],
            ["Hypertension", "Sys ≥ 140 or Dia ≥ 90", "NGQA Tbl. 5"],
            ["Diabetes", "Glucose ≥ 7.0 mmol/L or HbA1c ≥ 6.5%", "NGQA Tbl. 5"],
            ["High Cholesterol", "TC ≥ 200, LDL ≥ 130, or Trig ≥ 150 mg/dL", "NCEP ATP III (2002)"],
            ["Anemia", "Hgb < 13.0 (M) / < 12.0 (F) g/dL", "WHO 2024"],
          ]}
        />
        <p className="lede" style={{ margin: "1rem 0 0.5rem" }}>
          High cholesterol is the most common condition in the eligible cohort, anemia the least:
        </p>
        <FeatureImportanceChart
          metricLabel="Share of cohort"
          unit="%"
          labelWidth={170}
          data={[
            { feature: "High Cholesterol (n=3,250)", importance: 39.9 },
            { feature: "Obesity (n=2,524)", importance: 31.0 },
            { feature: "Diabetes (n=1,296)", importance: 15.9 },
            { feature: "Hypertension (n=1,102)", importance: 13.5 },
            { feature: "Anemia (n=696)", importance: 8.5 },
          ]}
        />
      </Section>

      <Section id="ablation-study" title="4. Ablation study">
        <p className="lede" style={{ marginBottom: "0.75rem" }}>
          Does hybrid retrieval + a rule engine make the LLM safer than acting alone?
        </p>
        <div style={{ marginBottom: "0.5rem" }}>
          <AvoidRecallChart data={avoidRecallData} />
        </div>
        <p className="lede">
          Yes: avoid-recall rises from 53.7% (LLM only) to 77.9% (full pipeline); P1 vs. P3 is significant (p = 0.0002).
        </p>
        <Collapsible title="Robustness check">
          <BulletList
            items={[
              "Re-ran the comparison with 10 different settings: retrieval depth (top-k 3, 5, 10), safe-list size (5, 10, 20), and 3 embedding models (MiniLM, MPNet, PubMedBERT).",
              "None of these changes moved the result by more than a small effect size (Cohen's d < 0.20), so the safety gain is not an artifact of one lucky configuration.",
            ]}
          />
        </Collapsible>
      </Section>

      <Section id="method-limitation" title="5. Where a Standard Method Broke Down">
        <p className="lede">
          Scoring answers by keyword-matching (the same approach as Hu &amp; Liu, 2004 and Popovski et al., 2020)
          produced a result that ran backwards - rule compliance <strong>fell</strong> as constraint increased. I
          audited it before trusting it.
        </p>
        <ResultGrid
          results={[
            { value: "58.3% → 51.5%", label: "Rule compliance vs. FNDDS ground truth", note: "fell as constraint increased" },
            { value: "40 / 40", label: "flagged \"violations\" audited by hand", note: "n = 40 of 212, stratified sample" },
            { value: "0", label: "real violations found in the sample", note: "every one was a scoring error" },
          ]}
        />
        <Collapsible title="How I found it">
          <BulletList
            items={[
              "First attempt: grew the approval/negation keyword list from ~40 to 100+ terms. Didn't hold - the same documented limitation Hu & Liu (2004) and Popovski et al. (2020) report.",
              "Before trusting any fix, read a stratified sample (40 of 212 flagged P3 \"violations\") by hand. All 40 were scoring errors, not real violations.",
            ]}
          />
        </Collapsible>
        <div style={{ marginTop: "1rem" }}>
          <ChallengeGrid
            items={[
              {
                title: "Limitation 1: substring matching",
                text: "Matched keywords anywhere inside a word, so \"…an INappropriate choice…\" counted as \"appropriate\" and a rejection was scored as an approval.",
                tags: ["Negation scan", "False positive"],
              },
              {
                title: "Limitation 2: no entity scoping",
                text: "Matched approval language like \"recommended\" without checking which food it meant - praise for one food got credited to another.",
                tags: ["Entity scoping", "False positive"],
              },
            ]}
          />
        </div>
        <p className="lede" style={{ marginTop: "1rem" }}>
          <strong>The evaluation method was the problem, not the pipelines.</strong> Fix: an explicit verdict
          (approve / avoid / caution) scored directly against rule tags, instead of guessed from free text - the same
          approach GLEN-Bench uses.
        </p>
      </Section>

      <Section id="contribution" title="6. My contribution">
        <BulletList
          items={[
            "Built the pipeline combining structured health data, food-image inputs, and NHANES/FNDDS nutrition data.",
            "Implemented the GraphRAG retrieval that grounds recommendations in real nutrition records.",
            "Designed and ran the ablation study comparing LLM-only, +GraphRAG, and +rule-engine pipelines on avoid-recall.",
            "Ran the robustness checks (top-k sweeps, embedding-model comparison) to confirm the result wasn't a tuning artifact.",
            "Found and fixed a documented limitation of keyword-matching evaluation via manual audit, before trusting any downstream result.",
          ]}
        />
      </Section>

      <Section id="status" title="7. Status & next steps">
        <p className="lede">
          Unpublished, evaluation complete, write-up targeting ML4H/BioNLP. Codebase private (ongoing lab research).
        </p>
      </Section>
    </section>
  );
}
