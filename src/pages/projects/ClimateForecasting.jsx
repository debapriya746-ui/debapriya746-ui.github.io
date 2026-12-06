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
        subtitle="Forecasting monthly temperature and precipitation for 10 Indian cities with two purpose-built models."
        stack={["Python", "SARIMA", "Gradient Boosting", "Tweedie", "statsmodels"]}
        repoUrl="https://github.com/debapriya746-ui/India-Climate-Forecasting-2025"
      />

      <MetricGrid
        metrics={[
          { value: "25 yrs", label: "of daily weather data" },
          { value: "10", label: "Indian cities modeled" },
          { value: "9,132", label: "daily observations" },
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
                "Beat persistence/seasonal-mean baseline in all 10 cities",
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
                "Benchmarked against the same baselines as SARIMA",
              ],
            },
          ]}
        />
      </Section>

      <Section id="results" title="Key Results">
        <ResultGrid
          results={[
            { value: "0.83°C", label: "Best temperature RMSE", note: "Chennai" },
            { value: "1.93", label: "Derived Tweedie power", note: "confirms Poisson-Gamma fit" },
            { value: "7 / 10", label: "Cities passed residual checks" },
            { value: "+0.7° / −0.8°", label: "Divergent 25-yr trend", note: "Bangalore vs. Jaipur" },
          ]}
        />
        <BulletList
          items={[
            "Every city's SARIMA model beat its own baseline on 2024 holdout data - the added complexity earned its keep everywhere, not just on average.",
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
            columns={["City", "Order", "Seasonal", "AIC", "Ljung-Box p", "White noise?"]}
            rows={[
              ["Ahmedabad", "(2,0,1)", "(1,0,0,12)", "1096.8", "0.564", "Yes"],
              ["Bangalore", "(1,0,0)", "(1,0,2,12)", "799.8", "0.522", "Yes"],
              ["Chennai", "(1,0,3)", "(1,0,1,12)", "814.8", "0.209", "Yes"],
              ["Delhi", "(1,0,0)", "(1,0,1,12)", "1116.7", "0.019", "No"],
              ["Hyderabad", "(0,0,2)", "(0,0,2,12)", "1143.3", "0.001", "No"],
              ["Jaipur", "(1,0,0)", "(1,0,2,12)", "1094.4", "0.328", "Yes"],
              ["Kolkata", "(1,0,0)", "(1,0,1,12)", "909.4", "0.320", "Yes"],
              ["Lucknow", "(1,0,0)", "(1,0,1,12)", "1072.9", "0.077", "Yes"],
              ["Mumbai", "(1,0,0)", "(1,0,2,12)", "785.5", "0.035", "No"],
              ["Pune", "(1,0,0)", "(1,0,2,12)", "878.6", "0.077", "Yes"],
            ]}
          />
          <p className="lede" style={{ fontSize: "0.85rem", marginTop: "0.75rem", color: "var(--ink-soft)" }}>
            Full per-city diagnostics (sarima_diagnostics_report.csv). 7 of 10 pass the Ljung-Box white-noise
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
            columns={["City", "Holdout RMSE (mm)", "Holdout MAE (mm)"]}
            rows={[
              ["Chennai", "59.91", "40.36"],
              ["Jaipur", "75.19", "42.85"],
              ["Hyderabad", "91.10", "56.86"],
              ["Delhi", "92.18", "51.85"],
              ["Kolkata", "106.11", "75.44"],
              ["Mumbai", "141.39", "72.04"],
            ]}
          />
          <p className="lede" style={{ fontSize: "0.85rem", marginTop: "0.75rem", color: "var(--ink-soft)" }}>
            Rain RMSE scales with rainfall volume, so Mumbai's ~141mm (monsoon peaks above 800mm) is not a worse
            fit than drier Chennai. The Poisson loss is conservative on extremes, trading peak magnitude for
            lower average error.
          </p>
        </Collapsible>
      </Section>

      <Section id="findings" title="Findings">
        <BulletList
          items={[
            "Rainfall is zero-inflated (up to 26% dry months) and heavily over-dispersed, justifying a Poisson/Tweedie booster over regression.",
            "25-year trends diverge: Bangalore +0.7°C, Jaipur -0.8°C. Warming is not uniform.",
          ]}
        />
      </Section>
    </section>
  );
}
