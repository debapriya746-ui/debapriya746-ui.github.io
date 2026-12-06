import { Hero, Section, BulletList, DataTable } from "./components.jsx";
import { ImageFigure } from "./charts.jsx";
import summary from "../../data/quote-conversion/summary.json";
import join from "../../data/quote-conversion/join.json";
import callnote from "../../data/quote-conversion/callnote.json";
import regime from "../../data/quote-conversion/regime.json";
import features from "../../data/quote-conversion/features.json";
import ablation from "../../data/quote-conversion/ablation.json";
import models from "../../data/quote-conversion/models.json";
import deciles from "../../data/quote-conversion/deciles.json";
import errors from "../../data/quote-conversion/errors.json";

const A = "/project-assets/quote-conversion-model";
const n = (v) => v.toLocaleString();
const auc = (v) => v.toFixed(4);
const signed = (v, d = 4) => `${v > 0 ? "+" : "−"}${Math.abs(v).toFixed(d)}`;
const p1 = (v) => `${Number(v).toFixed(1)}%`;

export default function QuoteConversionModel() {
  const steps = ablation.steps;
  const first = steps[0];
  const final = steps[steps.length - 1];
  const top = deciles.rows[0];
  const top2 = deciles.rows[1];
  const bottom3 = deciles.rows.slice(7);
  const [noteYes, noteNo] = callnote.split;
  const a = callnote.audit;
  const price = regime.price;
  const edu = regime.education;
  const priceRank = features.groups.findIndex((g) => g.group === "price") + 1;
  const [buyers, falsePos] = errors.profiles;
  const screenLR = models.screening[0];

  return (
    <section className="page case-study quote-conversion-model">
      <Hero
        title="Predicting Which Auto-Insurance Quotes Become Policies"
        subtitle={`Trained on ${n(summary.nLabeled)} auto-insurance quotes to rank how likely each customer is to buy, using CatBoost, XGBoost and explainable boosting. Travelers University Modeling Competition 2026, team of two.`}
        stack={["Python", "CatBoost", "XGBoost", "Explainable Boosting", "Nested CV"]}
        repoUrl="https://github.com/debapriya746-ui/auto-insurance-quote-conversion"
      />

      <div className="in-short">
        <p>In short</p>
        <BulletList
          items={[
            `Only ${summary.baseRate}% of quotes became policies. We rank the quotes. Sales calls the likely buyers first.`,
            `The top 10% of quotes convert at ${summary.top10Conversion}%, ${summary.lift}x the base rate. AUC ${summary.auc.toFixed(3)} over ${summary.nFolds} folds.`,
            `Feature work gave most of the gain, not model choice. With one fixed model, AUC rose by ${signed(final.auc - first.auc, 3)}.`,
            "The market changed on 1 January 2017. Before 2017, price drove buying. From 2017, driver education drove buying.",
          ]}
        />
      </div>

      <Section id="business-question" title="1. The question">
        <BulletList
          items={[
            `An insurer sends far more quotes than sales can follow up. Only ${summary.baseRate}% buy.`,
            "Sales hours are fixed. A call to a non-buyer costs as much as a call to a buyer.",
            "Goal: score every quote 0–1 and call the strongest first. The model only orders the list.",
            "The order must be explainable. A business partner has to trust the order.",
          ]}
        />
      </Section>

      <Section id="data-and-join" title="2. The data">
        <BulletList
          items={[
            `${n(summary.nLabeled)} labeled quotes and ${n(summary.buyers)} buyers. ${summary.rawColumns} raw columns in three tables. Travelers scored ${n(summary.nHoldout)} holdout quotes.`,
            "Policy table: one row per quote, with the outcome. Driver and vehicle tables: many rows per quote.",
            "Weakness: the data is synthetic. Effect sizes are not real-market estimates.",
          ]}
        />
        <ImageFigure
          src={`${A}/join-example.png`}
          alt="One real quote: three driver rows and four vehicle rows becoming a single feature row"
          caption={`So what: one real quote (${join.policyId}). Three driver rows and four vehicle rows become one row of summary columns.`}
        />
      </Section>

      <Section id="cleaning" title="3. Cleaning: the join, and the field we refused">
        <BulletList
          items={[
            `A raw join pairs every driver with every car. Quote ${join.policyId} becomes ${join.crossJoinRows} rows. One sale then counts ${join.crossJoinRows} times. We summarise each quote instead.`,
            `Average age hides the household. Here the average is ${join.row.AGE_MEAN}, but the drivers are ${join.drivers.map((d) => d.age).join(", ")}. Ages span over 20 years in ${join.ageSpanOver20Share}% of quotes.`,
            `With average age held at 30–45, a driver under 25 cuts conversion from ${join.midAgeNoYoungRate}% to ${join.midAgeYoungRate}%. So we keep min and max too.`,
            `The policy's own car count disagrees with the vehicle table in ${join.vehCountDisagreeShare}% of quotes. We count listed cars.`,
          ]}
        />
        <ImageFigure
          src={`${A}/callnote-audit.png`}
          alt="Conversion split by call note and by credit score giving identical rates, and a count of customer objections"
          caption={`So what: quotes with a call note convert at ${p1(noteYes.rate)} vs ${p1(noteNo.rate)}. Splitting by credit score gives the same two numbers. So the note is the credit score in disguise. The notes still show why customers said no. Price is the top reason.`}
          note="Training file only. The field does not exist in the holdout."
        />
        <DataTable
          columns={["Audit check", "Result"]}
          rows={[
            ["When does a note exist?", `Exactly when credit ≥ 600. ${callnote.exceptions} exceptions in ${n(callnote.nTrain)}.`],
            ["Does the premium in the note add anything?", `No. The note repeats the quoted amount: ${n(a.premiumEchoed)} of ${n(a.premiumMentions)}.`],
            ["Are the objections new facts?", `Each fires only when an existing column says so. ${a.ruleViolations} violations.`],
            ["Is the note in the holdout?", a.inHoldout ? "Yes" : "No. The note exists in the training file only."],
            ["Do the notes help as flags anyway?", `${signed(a.flagsGain, 5)} AUC (SD ${a.flagsGainSd}), better in ${a.flagsWins} of ${a.flagsFolds} folds.`],
          ]}
        />
      </Section>

      <Section id="features" title="4. Method: choosing the features">
        <BulletList
          items={[
            `Every candidate started as a written business hypothesis: ${features.nCandidates} candidates from ${summary.rawColumns} raw columns.`,
            `${features.removedOnSight} columns were removed on sight: IDs, constants, leakage, exact copies.`,
            `${features.neverBeatNoise.length} of ${features.nCandidates} candidates never beat a shuffled copy of themselves in any era.`,
            "We shuffle columns in business groups. Duplicate columns then can't hide each other's importance.",
          ]}
        />
        <ImageFigure
          src={`${A}/group-importance.png`}
          alt="AUC lost when each business group of columns is shuffled"
          caption={`So what: household age matters most. Shuffling household age costs ${features.groups[0].drop.toFixed(4)} AUC. Price ranks only ${priceRank}th of ${features.nGroups}.`}
        />
        <ImageFigure
          src={`${A}/parsimony.png`}
          alt="Nested cross-validation AUC against the number of variable groups kept"
          caption={`So what: AUC stops rising after about 12 groups. We kept the smallest set within one SE of the best: 16 features in ${features.chosen.length} groups.`}
          note="Groups are ranked inside each outer fold. The ranking never sees the scoring fold (nested CV)."
        />
        <DataTable
          columns={["Group kept", "Features"]}
          rows={features.chosen.map((c) => [c.group, c.features])}
        />
        <BulletList
          items={[
            `Dropping the regulated groups (gender, marital status, education, credit, ZIP, age) costs ${features.regulatedCost.toFixed(4)} AUC. The choice belongs to the business, so we report the cost.`,
          ]}
        />
      </Section>

      <Section id="models-and-testing" title="5. Method: models and testing">
        <DataTable
          columns={["Model", "Why we tried the model", "AUC ± SD", "Fold range", "Top-10% conv."]}
          rows={models.models.map((m) => [m.model, m.why, `${auc(m.auc)} ± ${m.sd.toFixed(3)}`, `${m.foldMin.toFixed(3)}–${m.foldMax.toFixed(3)}`, `${m.top10}%`])}
        />
        <BulletList
          items={[
            "All rows use one frozen split: 5 folds × 3 repeats. We fixed the split before the first experiment.",
            `Floor: logistic regression scored ${auc(screenLR.auc)} in an earlier 5-fold screen on raw columns. Trees beat logistic regression clearly. So the effects are not straight lines.`,
            `The average of four beats the best single model in ${models.blendWinsVsCatboost} of 15 folds. A fitted combiner did worse on retest. So the weights stay equal.`,
            "A gain counts only when the gain is larger than its fold-to-fold variation.",
          ]}
        />
        <ImageFigure
          src={`${A}/fold-spread.png`}
          alt="AUC of the same model across 15 folds, showing the spread"
          caption={`So what: the same model scores from ${summary.foldAucMin} to ${summary.foldAucMax} across folds. So every comparison is paired fold by fold.`}
        />
      </Section>

      <Section id="regime-break" title="6. Finding: the market changed on 1 January 2017">
        <ImageFigure
          src={`${A}/regime-2017.png`}
          alt="Observed conversion by premium band and by driver education, split before and after 2017"
          caption={`So what: before 2017, the cheapest fifth converted at ${p1(price[0].pre)} and the dearest at ${p1(price[4].pre)}. After 2017, price barely mattered (${p1(price[0].post)} → ${p1(price[4].post)}). Education took over: ${p1(edu[3].post)} vs ${p1(edu[0].post)}.`}
          note="Observed rates, no model. Premium fifths are cut inside each era, so the comparison is like for like."
        />
        <BulletList
          items={[
            `Quote volume fell ${Math.abs(regime.volumeDropPct)}% in January 2017, all at once.`,
            "We gave price and education one column per era. One model then learns both markets.",
            "The data is synthetic. The break may come from how the data was generated. We report the break either way.",
          ]}
        />
      </Section>

      <Section id="what-it-was-worth" title="7. Finding: what the feature work was worth">
        <ImageFigure
          src={`${A}/ablation.png`}
          alt="AUC at each stage of feature building, and six changes that were tested and dropped"
          caption="So what: summarising the driver and vehicle tables gave most of the gain. The 16-feature model beats the 23-column model. On the right: six changes we tested and rejected."
          note={`Same CatBoost settings and the same ${ablation.folds} folds at every step. Only the columns change.`}
        />
        <DataTable
          columns={["Step", "Columns", "AUC", "Gain", "Folds improved", "Passes rule?"]}
          rows={steps.map((s) => [
            s.step, s.columns, auc(s.auc), s.gain === null ? "—" : signed(s.gain),
            s.wins === null ? "—" : `${s.wins} / ${ablation.folds}`,
            s.passes === null ? "—" : s.passes ? "Yes" : "No, kept anyway",
          ])}
        />
        <BulletList
          items={[
            "The era columns fail the keep rule. We kept the era columns anyway. The columns put the 2017 finding into the model at no cost.",
          ]}
        />
      </Section>

      <Section id="business-value" title="8. Validation: the value to sales">
        <ImageFigure
          src={`${A}/decile-lift.png`}
          alt="Observed conversion by score group, and buyers found for each share of quotes worked"
          caption={`So what: conversion falls in order from the top-scored tenth (${p1(top.observed)}) to the bottom (${p1(deciles.rows[9].observed)}). Calling the top 20% reaches ${p1(top2.cumCapture)} of all buyers.`}
          note={`Out-of-fold numbers on ${n(summary.nLabeled)} labeled quotes. A pilot should expect similar results.`}
        />
        <BulletList
          items={[
            `Top 10%: ${n(top.quotes)} quotes, ${n(top.buyers)} buyers.`,
            `Bottom 30%: ${n(bottom3.reduce((s, d) => s + d.buyers, 0))} buyers in ${n(bottom3.reduce((s, d) => s + d.quotes, 0))} quotes. Worth automating, not calling.`,
            `Brier score: ${summary.brier}. Calibration holds in both eras. So the score reads as a probability.`,
          ]}
        />
      </Section>

      <Section id="limits" title="9. Where the model is wrong, and limits">
        <ImageFigure
          src={`${A}/error-analysis.png`}
          alt="Top-decile buyers against non-buyers, segment ranking quality, and calibration in both periods"
          caption={`So what: in the top 10%, buyers and non-buyers look the same on every column. Median premium $${n(buyers.premium)} vs $${n(falsePos.premium)}. Mean credit ${buyers.credit} vs ${falsePos.credit}.`}
        />
        <BulletList
          items={[
            `${errors.topDecileFalsePositiveShare}% of the top tenth still don't buy. The cause is a missing variable, not bad tuning.`,
            `The 2015–16 market ranks worse than 2017–18 (AUC ${errors.eraAuc["2015-16"]} vs ${errors.eraAuc["2017-18"]}). The price-driven era is harder to rank.`,
            "Education can stand in for income and race. Education needs a legal review before the model ships.",
            "Many experiments used one frozen split. So the true out-of-sample AUC is probably a little lower.",
            "Data we would ask for: the competitor's quote, what the customer pays now, the chosen deductible and limits, and what changed on 1 January 2017.",
          ]}
        />
      </Section>
    </section>
  );
}
