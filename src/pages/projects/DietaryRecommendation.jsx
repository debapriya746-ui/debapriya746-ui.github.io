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
        title="Safer LLM Dietary Advice with Clinical Guardrails"
        subtitle="Can retrieval and hard clinical rules stop an LLM from approving foods that are risky for a patient's conditions? Built and evaluated three pipelines on real NHANES patients at UConn's MINDS Lab."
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
          The same patient, the same food, and the same model go into three pipelines. Only the added layer changes,
          so each layer's effect can be measured on its own.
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
          High cholesterol is the most common condition in the cohort, anemia the least. Many patients have
          more than one condition, so the counts add up to more than the number of patients:
        </p>
        <FeatureImportanceChart
          metricLabel="Patients"
          labelWidth={170}
          data={[
            { feature: "High Cholesterol (3,250)", importance: 3250 },
            { feature: "Obesity (2,524)", importance: 2524 },
            { feature: "Diabetes (1,296)", importance: 1296 },
            { feature: "Hypertension (1,102)", importance: 1102 },
            { feature: "Anemia (696)", importance: 696 },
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
          Yes: avoid-recall rises from 53.7% (LLM only) to 68.4% with retrieval and 77.9% with the rule engine. Each
          layer catches significantly more risky foods than the one before it (paired permutation tests, Holm-corrected).
        </p>
        <Collapsible title="How the test was kept fair">
          <BulletList
            items={[
              "Used a strong model (Llama 3.3 70B) on purpose. A weak model leaves easy gaps, so any gain could just be patching a bad model. A strong baseline makes the test harder.",
              "Held the patient, the food, and the model fixed across all three pipelines.",
              "Used verified food labels instead of photo recognition, so vision errors could not affect the comparison.",
              "Ran a power analysis first, then added 400 new patients so every pairwise comparison had enough data (95 genuinely risky foods).",
            ]}
          />
        </Collapsible>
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
            "Built the end-to-end pipeline joining NHANES patient health data with FNDDS nutrition records, tagged with 19 clinical nutrition rules.",
            "Implemented the GraphRAG retrieval that grounds recommendations in real nutrition records.",
            "Designed and ran the ablation study comparing LLM-only, +GraphRAG, and +rule-engine pipelines on avoid-recall, including the power analysis that sized it.",
            "Ran the robustness checks (top-k sweeps, embedding-model comparison) to confirm the result wasn't a tuning artifact.",
            "Caught a broken evaluation metric by auditing its output by hand, and replaced it with a structured verdict before trusting any result.",
          ]}
        />
      </Section>

      <Section id="status" title="7. Next steps">
        <p className="lede" style={{ marginBottom: "0.75rem" }}>
          Large models are expensive to run. The next question is whether the guardrails still make advice safe on
          models cheap enough to deploy.
        </p>
        <BulletList
          items={[
            "Measure how often safe foods are wrongly flagged, alongside the recall of risky foods.",
            "Repeat the comparison on small open models (8B parameters or less) and several LLM backbones.",
            "Handle patients with several conditions whose rules conflict.",
            "Test against prompting-only fixes (chain-of-thought, self-refine, self-consistency) to show the gain comes from the guardrails, not extra calls.",
            "Add photo input and measure how much food-recognition errors cost in safety.",
          ]}
        />
      </Section>
    </section>
  );
}
