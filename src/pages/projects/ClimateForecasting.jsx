import {
  Hero,
  MetricGrid,
  Section,
  BulletList,
  DataTable,
  ModelCompareGrid,
  ResultGrid,
  Collapsible,
  FigureCard,
  CodeBlock,
} from "./components.jsx";

export default function ClimateForecasting() {
  return (
    <section className="page case-study">
      <Hero
        title="Dual-Stream Climate Forecasting: India 2025"
        subtitle="Forecasting monthly temperature and precipitation for 10 Indian cities with two purpose-built models, both tested against simple seasonal baselines."
        stack={["Python", "SARIMA", "Gradient Boosting", "Tweedie", "statsmodels"]}
        repoUrl="https://github.com/debapriya746-ui/India-Climate-Forecasting-2025"
      />

      <MetricGrid
        metrics={[
          { value: "25 yrs", label: "of daily weather data" },
          { value: "10", label: "Indian cities modeled" },
          { value: "91,320", label: "daily observations" },
          { value: "2", label: "purpose-built models" },
        ]}
      />

      <Section id="challenge" title="Why two models">
        <p className="lede" style={{ fontSize: "0.95rem", marginBottom: "1rem" }}>
          Temperature and rainfall look like one problem but behave nothing alike, so each gets its own model.
        </p>
        <div className="figure-grid">
          <FigureCard
            src="/projects/historical_temp_time_series.png"
            alt="Historical monthly temperature by city, smooth repeating seasonal cycles"
            caption="Temperature: smooth and strongly seasonal, so SARIMA fits it directly."
          />
          <FigureCard
            src="/projects/rainfall_distribution.png"
            alt="Histogram of monthly precipitation, a spike at zero and a long right tail, fitting a Tweedie distribution"
            caption="Rainfall fits a Tweedie (compound Poisson-Gamma, p=1.93): a spike at zero, a long right tail."
          />
        </div>
        <p className="lede" style={{ fontSize: "0.85rem", marginTop: "0.75rem", color: "var(--ink-soft)" }}>
          The Tweedie distribution is the same one insurers use for claim severity (mostly zeros, rare large
          losses), so the modeling approach transfers directly to insurance and risk.
        </p>
      </Section>

      <Section id="solution" title="Diagnose, engineer, check">
        <p className="lede" style={{ fontSize: "0.95rem", marginBottom: "1rem" }}>
          The order each model uses and the features it sees come from real diagnostics, not guesses.
        </p>
        <div className="figure-grid">
          <FigureCard
            src="/projects/Delhi_temp_seasonal_decomposition.png"
            alt="Seasonal decomposition of Delhi temperature into trend, seasonal, and residual"
            caption="Seasonal decomposition confirms a strong 12-month cycle."
          />
          <FigureCard
            src="/projects/Delhi_temp_ACF_PACF.png"
            alt="ACF and PACF plots for Delhi temperature, used to choose the SARIMA order"
            caption="ACF / PACF guide the SARIMA order."
          />
        </div>
        <CodeBlock
          title="The features the rainfall model leans on most"
          code={`# Top predictors by permutation importance:
df['lag_24']    = df['precipitation_sum'].shift(24)    # same month last year; the monsoon repeats annually
df['lag_12']    = df['precipitation_sum'].shift(12)    # reinforces the annual cycle
df['month_cos'] = np.cos(2 * np.pi * df['month'] / 12) # cyclical month: keeps Dec and Jan adjacent`}
          note="shift() builds the lags with no leakage; lag_24 topped every city."
        />
        <FigureCard
          src="/projects/delhi_model_diag.png"
          alt="Delhi model fit diagnostics: residuals, histogram, ACF, and Q-Q plot"
          caption="Check fit: post-model residual diagnostics confirm (or flag) each city."
        />
      </Section>

      <Section id="feature-engineering" title="Feature Engineering & Model Construction">
        <BulletList
          items={[
            "Same daily → monthly aggregation feeds both models: mean for temperature, sum for precipitation.",
            "Precipitation needed a deeper layer on top - SARIMA works directly on that aggregated series, but the rain model needed explicit lag, rolling, and cyclical features to do the same job (rolling stats turned out to barely matter, below).",
          ]}
        />
        <DataTable
          columns={["Feature", "Top-3 in cities", "Why"]}
          rows={[
            ["lag_24", "10 / 10", "Same month, last year - monsoon repeats annually"],
            ["lag_12", "6 / 10", "Reinforces the annual pattern"],
            ["month", "6 / 10", "Raw calendar position"],
            ["month_cos", "5 / 10", "Keeps Dec/Jan adjacent, not 11 apart"],
            ["lag_1 / lag_2 / lag_3", "3 / 10", "Short-term signal, outranked by yearly lags"],
          ]}
        />
        <p className="lede" style={{ fontSize: "0.85rem", marginTop: "0.75rem", color: "var(--ink-soft)" }}>
          lag_24 topped every city - permutation importance confirmed the model leans on last year's
          rainfall more than anything else.
        </p>
        <FigureCard
          src="/projects/feature_importance.png"
          alt="Permutation feature importance for Mumbai precipitation model, showing lag_24 and lag_12 as dominant predictors"
          caption="Feature importance, Mumbai - lag_24 and lag_12 dominate"
        />
      </Section>

      <Section id="model-comparison" title="Model Comparison">
        <ModelCompareGrid
          models={[
            {
              name: "SARIMA",
              use: "Temperature",
              highlight: true,
              points: [
                "Per-city order selected via AIC, guided by ACF/PACF diagnostics",
                "Beat the best simple baseline in only 2 of 10 cities on the 2024 holdout (see below)",
                "7 of 10 cities passed residual white-noise checks",
              ],
            },
            {
              name: "Gradient Boosting",
              use: "Precipitation",
              highlight: true,
              points: [
                "Poisson-family loss, justified by a derived Tweedie power of 1.93",
                "Lag features (1/2/3/12/24-month), rolling stats, and cyclical month encodings as inputs",
                "Beat the best simple baseline in 2 of 10 cities (Ahmedabad, Chennai)",
              ],
            },
          ]}
        />
      </Section>

      <Section id="results" title="Key Results">
        <ResultGrid
          results={[
            { value: "2 / 10", label: "Cities where SARIMA beat a monthly average", note: "2024 holdout" },
            { value: "1.93", label: "Derived Tweedie power", note: "confirms Poisson-Gamma fit" },
            { value: "7 / 10", label: "Cities passed residual checks" },
          ]}
        />
        <BulletList
          items={[
            "A simple baseline was hard to beat. Forecasting each month as its 24-year average beat SARIMA in 8 of 10 cities on the 2024 holdout, and beat the rainfall model in 8 of 10 too. The models still capture the seasonal shape well, but the extra complexity did not pay off over a plain monthly average.",
            "The holdout is a single year (12 months per city), so one unusual year can swing these comparisons. A fairer test would compare models and baselines over several rolling years.",
            "Delhi, Hyderabad, and Mumbai showed residual autocorrelation, flagged as a sign local effects (e.g. urban heat islands) aren't fully captured yet.",
            "Mumbai's forecast correctly identifies its July monsoon peak (~817mm) as the year's dominant event, consistent with 25 years of history.",
          ]}
        />
      </Section>

      <Section id="forecast-outputs" title="Forecast Outputs">
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", marginBottom: "1.25rem" }}>
          <FigureCard
            src="/projects/temp_forecast.png"
            alt="SARIMA temperature forecasts with 95% prediction intervals for 10 Indian cities"
            caption="Temperature forecast - actuals, 2024 validation, 2025 forecast"
          />
          <FigureCard
            src="/projects/precipitation_forecast.png"
            alt="Gradient boosting precipitation forecasts with uncertainty bands for 10 Indian cities"
            caption="Precipitation forecast - actuals, 2024 validation, 2025 forecast"
          />
          <FigureCard
            src="/projects/precipitation_heat_map.png"
            alt="2025 monsoon forecast executive summary heatmap"
            caption="2025 monsoon forecast summary - predicted rainfall (mm) by city and month"
          />
        </div>

        <Collapsible title="Exploratory Visual Analysis (seasonal decomposition, ACF/PACF, distributions)">
          <div className="figure-grid">
            <FigureCard
              src="/projects/monthly_climate_overview.png"
              alt="Monthly climate overview combining all 10 cities"
              caption="Monthly climate overview, all cities combined"
            />
            <FigureCard
              src="/projects/historical_precipitation_trend.png"
              alt="Historical precipitation time series for representative cities"
              caption="Historical precipitation trends by city"
            />
            <FigureCard
              src="/projects/Delhi_prep_seasonal_decomposition.png"
              alt="Seasonal decomposition of Delhi precipitation"
              caption="Delhi precipitation seasonal decomposition"
            />
          </div>
        </Collapsible>
      </Section>

      <Section id="technical-details" title="Technical Details">
        <Collapsible title="Temperature model results by city">
          <DataTable
            columns={["City", "Order", "Seasonal", "AIC", "Ljung-Box p", "White noise?", "Holdout RMSE (°C)", "Best baseline (°C)", "Beats baseline?"]}
            rows={[
              ["Ahmedabad", "(2,0,1)", "(1,0,0,12)", "1096.8", "0.564", "Yes", "1.71", "1.12", "No"],
              ["Bangalore", "(1,0,0)", "(1,0,2,12)", "799.8", "0.522", "Yes", "1.57", "1.62", "Yes"],
              ["Chennai", "(1,0,3)", "(1,0,1,12)", "814.8", "0.209", "Yes", "0.83", "0.65", "No"],
              ["Delhi", "(1,0,0)", "(1,0,1,12)", "1116.7", "0.019", "No", "1.66", "1.43", "No"],
              ["Hyderabad", "(0,0,2)", "(0,0,2,12)", "1143.3", "0.001", "No", "2.34", "0.80", "No"],
              ["Jaipur", "(1,0,0)", "(1,0,2,12)", "1094.4", "0.328", "Yes", "1.30", "1.24", "No"],
              ["Kolkata", "(1,0,0)", "(1,0,1,12)", "909.4", "0.320", "Yes", "1.19", "1.20", "Yes"],
              ["Lucknow", "(1,0,0)", "(1,0,1,12)", "1072.9", "0.077", "Yes", "1.58", "1.56", "No"],
              ["Mumbai", "(1,0,0)", "(1,0,2,12)", "785.5", "0.035", "No", "1.15", "1.13", "No"],
              ["Pune", "(1,0,0)", "(1,0,2,12)", "878.6", "0.077", "Yes", "1.25", "1.21", "No"],
            ]}
          />
          <p className="lede" style={{ fontSize: "0.85rem", marginTop: "0.75rem", color: "var(--ink-soft)" }}>
            Best baseline: the better of two simple forecasts, the same month last year or that month's
            2000–2023 average. Full per-city diagnostics (sarima_diagnostics_report.csv). 7 of 10 pass the Ljung-Box white-noise
            check; Delhi, Hyderabad, and Mumbai are flagged, not hidden. The 4-panel residual diagnostics below
            confirm this visually for two representative cities.
          </p>
          <div className="figure-grid">
            <FigureCard
              src="/projects/Delhi_SARIMA_Res_diag.png"
              alt="Delhi SARIMA residual diagnostics: residuals over time, histogram, ACF, and Q-Q plot"
              caption="Delhi residuals - flagged (Ljung-Box p=0.019)"
            />
            <FigureCard
              src="/projects/chennai_SARIMA_Res_Diag.png"
              alt="Chennai SARIMA residual diagnostics: residuals over time, histogram, ACF, and Q-Q plot"
              caption="Chennai residuals - clean white noise (p=0.209)"
            />
          </div>
        </Collapsible>

        <Collapsible title="Precipitation model results by city">
          <DataTable
            columns={["City", "Model RMSE (mm)", "Model MAE (mm)", "Best baseline RMSE (mm)", "Beats baseline?"]}
            rows={[
              ["Ahmedabad", "73.43", "37.75", "78.7", "Yes"],
              ["Bangalore", "63.86", "49.40", "46.0", "No"],
              ["Chennai", "59.91", "40.36", "70.3", "Yes"],
              ["Delhi", "92.18", "51.85", "80.4", "No"],
              ["Hyderabad", "91.10", "56.86", "71.7", "No"],
              ["Jaipur", "75.19", "42.85", "56.3", "No"],
              ["Kolkata", "106.11", "75.44", "93.5", "No"],
              ["Lucknow", "51.96", "35.74", "43.2", "No"],
              ["Mumbai", "141.39", "72.04", "93.1", "No"],
              ["Pune", "85.88", "44.06", "40.8", "No"],
            ]}
          />
          <p className="lede" style={{ fontSize: "0.85rem", marginTop: "0.75rem", color: "var(--ink-soft)" }}>
            Rain RMSE scales with rainfall volume, so Mumbai's ~141mm (monsoon peaks above 800mm) is not a worse
            fit than drier Chennai. The Poisson loss is conservative on extremes, so the model tends to
            underpredict the biggest monsoon months.
          </p>
        </Collapsible>
      </Section>

      <Section id="findings" title="Findings">
        <BulletList
          items={[
            "Rainfall is zero-inflated (up to 26% dry months) and heavily over-dispersed, justifying a Poisson/Tweedie booster over regression.",
            "A plain monthly average beat both models in most cities. For stable seasonal series, a strong baseline should be the first thing tested.",
          ]}
        />
      </Section>
    </section>
  );
}
