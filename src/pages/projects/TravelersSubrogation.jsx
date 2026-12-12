import { Hero, Section, BulletList, DataTable } from "./components.jsx";
import { ImageFigure } from "./charts.jsx";
import E from "../../data/travelers-subrogation/evidence.json";

const A = "/project-assets/travelers-subrogation";
// Hidden-test F1 comes from the model submitted to Travelers (test labels are not public).
const SUBMITTED_TEST_F1 = 0.59;
const pct = (v, d = 0) => `${(100 * v).toFixed(d)}%`;

export default function TravelersSubrogation() {
  const ev = E.evaluation;
  const dq = E.data_quality;
  const w = ev.per_1000_claims;
  const liab = E.liability;
  const gain = E.importance_gain_top20;
  const base = E.data.base_rate.toFixed(1);

  return (
    <section className="page case-study travelers-subrogation">
      <Hero
        title="Finding Recoverable Auto-Insurance Claims (Subrogation)"
        subtitle={`Trained on ${E.data.n_claims.toLocaleString()} auto claims to predict which ones can be recovered from the at-fault party, using LightGBM, isotonic calibration and a 1-SE threshold. Travelers University Modeling Competition 2025, team of three.`}
        stack={["Python", "LightGBM", "Optuna", "Isotonic Calibration", "Repeated CV"]}
        repoUrl="https://github.com/debapriya746-ui/finding-recoverable-auto-insurance-claims"
      />

      <div className="in-short">
        <p>In short</p>
        <BulletList
          items={[
            `Only ${base}% of claims can be recovered. We rank the claims. Investigators open the likely claims first.`,
            `Liability share drives recovery: ${liab[0].rate}% at 0–25% fault, ${liab[2].rate}% at 51–75%.`,
            `F1 ${ev.f1_at_threshold.toFixed(2)} on unseen folds, against ${ev.baselines.liability_rule_f1.toFixed(2)} for the best liability-only rule.`,
            `Per 1,000 claims, the model sends ${w.flagged} to investigators. ${w.flagged_recoverable} are recoverable. Random review would find ${w.random_review_same_count_recoverable}.`,
          ]}
        />
      </div>

      <Section id="business-question" title="1. The question">
        <BulletList
          items={[
            "Sometimes the other driver caused the accident. Then the insurer can recover the payout.",
            "Investigators can't check every claim. Which claims should investigators open first?",
            "The model only orders the queue. People still decide.",
          ]}
        />
      </Section>

      <Section id="data" title="2. The data">
        <BulletList
          items={[
            `${E.data.n_claims.toLocaleString()} labeled claims: driver, vehicle, accident and claim facts.`,
            `${base}% of claims are recoverable. The classes are imbalanced (77 / 23).`,
            "Travelers provided the data. The test labels stay hidden. Kaggle scores the test set.",
            "Weakness: the data is synthetic.",
          ]}
        />
      </Section>

      <Section id="drivers" title="3. Our first hunch: liability">
        <p className="lede">Hunch: the less our driver is at fault, the better the odds of recovery.</p>
        <ImageFigure
          narrow
          src={`${A}/evidence_liability.png`}
          alt="Subrogation rate by liability band: 36.2% at 0-25%, 24.3% at 26-50%, 1.1% at 51-75%, 0% at 76-100% (5 claims)"
          caption={`So what: the hunch holds. Recovery falls from ${liab[0].rate}% to ${liab[2].rate}% as fault rises. The drop is not a straight line, so we also gave the model liability bands.`}
          note={`Above 75% fault, only ${liab[3].n} claims exist. Too few to read.`}
        />
      </Section>

      <Section id="data-anomalies" title="4. Data quality: what we found and what we did">
        <DataTable
          columns={["Issue", "Claims affected", "What we did"]}
          rows={[
            ["Vehicle built after the claim year", `${dq.vehicle_year.pct_future}%`, "Kept vehicle age; added a flag"],
            ["License obtained before that age", `${dq.license_age.invalid_pct}%`, "Kept the record; added a flag"],
            ["Driver age outside 15–100", `${dq.driver_age.pct_implausible}% (ages ${dq.driver_age.min_age}–${dq.driver_age.max_age})`, "Capped ages at 15–100"],
            ["Written weekday matches the claim date", `only ${dq.day_of_week.match_rate_pct}%`, "Recomputed the weekday from the date"],
            ["Claim dates", `${dq.claim_years.join("–")}, not the stated 2020–21`, "Noted as a drift risk"],
          ]}
        />
        <BulletList
          items={[
            "We flagged bad values instead of dropping rows. No claim was lost.",
            "Every fix lives inside the model pipeline. The same rules apply to new claims.",
          ]}
        />
      </Section>

      <Section id="method" title="5. Method">
        <DataTable
          columns={["Step", "What we did", "In plain terms"]}
          rows={[
            ["Features", "Liability bands, true ages, money ratios, data-quality flags", "Each feature starts from a business idea"],
            ["Model", "LightGBM", "Many small decision trees. Handles text categories directly."],
            ["Tuning", `Optuna, ${E.settings.trials} trials, ${E.settings.cv_folds}-fold stratified CV`, "Searched the settings, including the weight on the rare class"],
            ["Calibration", "5-fold isotonic regression", "Makes the score match the real chance. Section 7 shows the check."],
            ["Threshold", "1-SE rule over 5×5 repeated CV", "Picks the cut-off from a stable plateau, not a single lucky peak"],
            ["Testing", "Model and calibration refit on every training fold", "Every score comes from claims the model never saw"],
          ]}
        />
      </Section>

      <Section id="what-it-was-worth" title="6. What the model relies on">
        <ImageFigure
          src={`${A}/evidence_importance_gain.png`}
          alt="LightGBM gain importance: liability percentage, zip code and accident type lead, then accident site and witness"
          caption={`So what: liability share gives ${gain[0].share_pct}% of the model's total gain. ZIP code (${gain[1].share_pct}%) and accident type (${gain[2].share_pct}%) follow.`}
          note="Gain: how much each feature improves the trees, measured on the training data."
        />
        <BulletList
          items={[
            "Accident type and site separate a highway crash from a parking-lot tap. Single-car claims rarely recover.",
            "A witness changes the case. Someone saw what happened.",
            "ZIP code has 276 values with about 50 claims each. Gain on training data can overrate a feature with many values. We have not yet tested the model without ZIP.",
          ]}
        />
      </Section>

      <Section id="validation" title="7. Validation, and what investigators get">
        <ImageFigure
          src={`${A}/evidence_calibration.png`}
          alt="Out-of-fold calibration curve: the isotonic-calibrated model lies on the diagonal, the base model over-predicts"
          caption={`So what: the base model over-predicts. After calibration, predicted chances match observed rates in every bin. Brier score falls from ${ev.brier_base} to ${ev.brier_calibrated}.`}
          note="Out-of-fold: each claim is scored by a model that never saw the claim. 10 bins of equal size."
        />
        <ImageFigure
          src={`${A}/evidence_threshold.png`}
          alt="Left: mean F1 against threshold with ±1 SE bars; raw best and 1-SE pick both at 0.29. Right: precision, recall and F1 against threshold."
          caption={`So what: F1 is flat from about 0.25 to 0.33. The 1-SE rule picks ${ev.threshold} on that plateau. At ${ev.threshold}, precision is ${ev.precision_at_threshold.toFixed(2)} and recall ${ev.recall_at_threshold.toFixed(2)}.`}
          note="25 out-of-fold scores per threshold (5 folds × 5 repeats). Bars: ±1 SE."
        />
        <DataTable
          columns={["Checked against", "F1", "How scored"]}
          rows={[
            ["Flag every claim", ev.baselines.flag_all_f1.toFixed(3), "Same 25 folds"],
            ["Best liability-only rule", `${ev.baselines.liability_rule_f1.toFixed(3)} ± ${ev.baselines.liability_rule_f1_sd.toFixed(3)}`, `Cut-off chosen on each training fold (${ev.baselines.liability_rule_cutoffs.join(" or ")}%)`],
            ["Our model", `${ev.f1_at_threshold.toFixed(3)} ± ${ev.f1_se_at_threshold.toFixed(3)}`, "Same 25 folds"],
            ["Our submitted model", SUBMITTED_TEST_F1.toFixed(2), "Travelers' hidden test set"],
          ]}
        />
        <DataTable
          columns={["Per 1,000 claims", "Model", "Random review"]}
          rows={[
            ["Sent to investigators", w.flagged, w.flagged],
            ["Recoverable among those sent", w.flagged_recoverable, w.random_review_same_count_recoverable],
            ["Recoverable claims missed", w.missed, w.recoverable - w.random_review_same_count_recoverable],
          ]}
        />
        <BulletList
          items={[
            `Half the claims sent to investigators are recoverable (${pct(ev.precision_at_threshold)}). Random review gives ${base}%.`,
            `The model finds ${w.flagged_recoverable} of ${w.recoverable} recoverable claims. ${w.missed} are missed.`,
          ]}
        />
      </Section>

      <Section id="limits" title="8. Limits and next steps">
        <BulletList
          items={[
            "The data is synthetic. Effect sizes are not real-world estimates.",
            "Claims are dated 2015–16 but described as 2020–21. A real model would need drift monitoring.",
            "The other party's insurer and coverage are missing. Both decide whether money can be collected.",
            "F1 treats all claims alike. A real queue should rank by expected dollars recovered.",
            "Next: test the model without ZIP code, and add police-report fault findings.",
          ]}
        />
      </Section>
    </section>
  );
}
