import { Hero, MetricGrid, Section, BulletList, Collapsible } from "./components.jsx";

export default function AirbnbAnalysis() {
  return (
    <section className="page case-study">
      <Hero
        title="Airbnb Global Market Analysis"
        subtitle="Finds what drives Airbnb price and guest satisfaction, for investors, hosts, and tourists. A 5-person team project."
        stack={["Tableau", "Data Cleaning", "Statistical Analysis", "Feature Engineering", "Data Storytelling"]}
        status="1st Place"
        liveUrl="https://public.tableau.com/views/AirbnbGlobalMarketAnalysis_17970908095430/DashboardAmenities?:language=en-US&publish=yes&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link"
        liveLabel="Live Tableau dashboard ↗"
      />

      <MetricGrid
        metrics={[
          { value: "166K", label: "cleaned listings" },
          { value: "10", label: "cities analyzed" },
          { value: "5M", label: "historical reviews" },
          { value: "1st", label: "place, OPIM Fall 2025" },
        ]}
      />

      <Section id="business-context" title="1. Business context">
        <div className="approach-grid">
          <div className="approach-card">
            <h4>Investors</h4>
            <p>Which neighborhoods are high-value and stay consistently booked, city by city.</p>
          </div>
          <div className="approach-card">
            <h4>Tourists</h4>
            <p>Where to find the best value trips, and when to travel to avoid crowds and high prices.</p>
          </div>
          <div className="approach-card">
            <h4>Hosts</h4>
            <p>What actually drives higher ratings and profit, including whether superhost status is worth chasing.</p>
          </div>
        </div>
      </Section>

      <Section id="data-cleaning" title="2. Data & cleaning">
        <p className="lede">
          The raw data was a 2021 snapshot of about 250,000 listings across 10 cities, plus 5 million
          historical reviews. After the three filters below, 166,000 listings were left for analysis.
          All cleaning was done in Tableau, with no external scripting.
        </p>
        <BulletList
          items={[
            "Converted every price from its local currency to USD with a custom exchange-rate table, and joined the review history to the listings.",
            "Dropped listings with no review score. Review score is one of our two target variables, and rows missing it were usually unreliable in other fields too.",
            "Kept only listings with a minimum stay of 29 nights or less. Longer minimum stays usually carry monthly prices, which can't be compared with nightly ones, so the analysis covers short-term rentals.",
            "Capped price at $5,000 a night. The few listings above that looked like input errors, and the cap removed them while keeping almost all the data.",
          ]}
        />
      </Section>

      <Section id="visualizations" title="3. Key visualizations">
        <div className="chart-card">
          <img src="/project-assets/airbnb-analysis/avg_price_by_neighbourhood_nyc.png" alt="Average price per neighborhood in New York" />
        </div>
        <p className="lede" style={{ marginTop: "-0.5rem" }}>
          Price per neighborhood, New York, filterable by city and room type.
        </p>

        <div className="image-stack">
          <figure className="gallery-item">
            <img src="/project-assets/airbnb-analysis/avg_price_by_city.png" alt="Average price by city" />
            <figcaption>Avg. price by city: New York highest ($130), Istanbul lowest ($45).</figcaption>
          </figure>
          <figure className="gallery-item">
            <img src="/project-assets/airbnb-analysis/avg_quality_by_city.png" alt="Average quality by city" />
            <figcaption>"Quality" (rating ÷ price) by city: Istanbul and Bangkok, best value.</figcaption>
          </figure>
        </div>

        <div className="chart-card">
          <img src="/project-assets/airbnb-analysis/find_airbnb_search_tool.png" alt="Find Airbnb similarity search tool" />
        </div>
        <p className="lede" style={{ marginTop: "-0.5rem" }}>
          "Find Airbnb": enter your target price, location, and amenities, it ranks the closest matching listings.
        </p>

        <div className="image-stack">
          <figure className="gallery-item">
            <img src="/project-assets/airbnb-analysis/host_statistics_superhost.png" alt="Host statistics: superhost status vs price" />
            <figcaption>Superhost (Airbnb's top-host status) barely changes price ($103.24 non-superhost vs. $103.25 superhost); it's reputation, not pricing power.</figcaption>
          </figure>
          <figure className="gallery-item">
            <img src="/project-assets/airbnb-analysis/price_revenue_relationship.png" alt="Price vs estimated revenue scatter plot" />
            <figcaption>Higher-priced listings generate proportionally higher revenue, with New York and Cape Town the most efficient markets for raising prices.</figcaption>
          </figure>
        </div>
      </Section>

      <Section id="insights" title="4. Key insights">
        <BulletList
          items={[
            "Istanbul and Bangkok: cheap and highly rated, the best-value cities in the dataset.",
            "Superhost status has little effect on price, despite how hard it is to earn.",
            "New-host growth has been declining since 2015, well before the pandemic.",
          ]}
        />
      </Section>

      <Section id="research-comparison" title="5. External research">
        <p className="lede">
          Findings partly agree, partly clash with prior academic work: a 2020 LA/NY study also found ratings rarely predict price, but a 2025 study of Porto, Portugal found superhost status did, likely a single-market effect that washes out across 10 cities.
        </p>
        <Collapsible title="Studies cited">
          <BulletList
            items={[
              "Hong & Yoo (2020), MGWR regression on ~44K LA/NY listings, MDPI Sustainability.",
              "Almeida et al. (2025), hedonic/spatial regression on Porto, Portugal listings (University of Madeira), MDPI.",
            ]}
          />
        </Collapsible>
      </Section>

      <Section id="limitations" title="6. Limitations">
        <BulletList
          items={[
            "Revenue is a constructed proxy (occupancy estimated from a quality score), not real booking or payout data.",
            "Review scores are heavily skewed toward perfect ratings, so quality comparisons between listings are noisier than the raw numbers suggest.",
            "A single 2021 snapshot plus historical reviews, not a live or continuously updated market view.",
          ]}
        />
      </Section>
    </section>
  );
}
