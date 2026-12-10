export const profile = {
  name: "Debapriya Chatterjee",
  role: "Data Scientist",
  email: "debapriya746@gmail.com",
  linkedin: "https://www.linkedin.com/in/debapriya-chatterjee99/",
  github: "https://github.com/debapriya746-ui",
  photo: "/profile/debapriya.jpg",
  resumeUrl: "/resume/Debapriya_Chatterjee_Resume.pdf",
  tagline: "Turning messy data into decisions people can trust.",
  availability: "Open to full-time Data Science, Analytics & AI/ML roles · January 2027",
  homeIntro: [
    "I'm completing my M.S. in Data Science at UConn, where I work on predictive modeling, statistical experiments, and AI evaluation. Most recently, I combined retrieval and clinical rules with an LLM, improving the detection of risky food recommendations from 53.7% to 77.9%.",
    "Before moving into data science, I spent three years working with experimental data at the Indian Association for the Cultivation of Science. I built Python pipelines to collect experimental data from lab instruments, used Pandas to clean and join raw, noisy datasets, and analyzed magnetic, thermal, and transport data for 13 single-crystal materials to identify trends, anomalies, and phase transitions.",
  ],
  intro: [
    "I'm a Master's student in Data Science at the University of Connecticut with a background in experimental physics and three years of hands-on experience analyzing experimental data. My work combines statistical modeling, machine learning, and sound statistical reasoning to solve real-world problems, from climate forecasting and healthcare AI to energy analytics. I enjoy building end-to-end data science solutions that are not only technically rigorous but also interpretable, deployable, and impactful.",
  ],
};

// "Go to" sidebar nav for the About page, mirroring how each project's
// sections list drives its own in-page nav.
export const aboutSections = [
  { id: "intro", label: "Intro" },
  { id: "strengths", label: "What I Bring" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
];

// "What I bring to a team" cards on the About page. Each claim points to
// the project pages that back it up.
export const strengths = [
  {
    title: "Statistical Modeling & Data Analysis",
    text: "I can clean, combine and validate datasets, then use statistical analysis and statistical modeling, including regression and statistical tests, to find patterns that answer a business question.",
    evidence: [
      { label: "Claim Subrogation", slug: "travelers-subrogation-model" },
      { label: "Climate Forecasting", slug: "climate-forecasting" },
    ],
  },
  {
    title: "Predictive Modeling, Machine Learning & A/B Testing",
    text: "I can build and compare machine learning models for predictive modeling, such as claim recovery and quote conversion. I can also analyze A/B tests and run a power analysis to check whether an observed improvement is supported by the data.",
    evidence: [
      { label: "Claim Subrogation", slug: "travelers-subrogation-model" },
      { label: "Quote Conversion", slug: "quote-conversion-model" },
      { label: "A/B Test", slug: "ab-test-recommender" },
    ],
  },
  {
    title: "LLM Evaluation, RAG & Guardrails",
    text: "I can build LLM applications with RAG and rule-based guardrails to reduce hallucination, evaluate their outputs, and find problems in the evaluation method itself.",
    evidence: [{ label: "LLM Dietary Guardrails", slug: "dietary-recommendation" }],
  },
  {
    title: "Data Visualization & Communication",
    text: "I can turn analysis into Tableau dashboards and clear explanations for non-technical audiences. My team's Airbnb dashboards won 1st place in my data visualization and storytelling course, and I taught weekly problem sessions for 20 students.",
    evidence: [{ label: "Airbnb Market Analysis", slug: "airbnb-analysis" }],
  },
];

export const experience = [
  {
    title: "Graduate Researcher",
    org: "UConn MINDS Lab",
    date: "May 2026 – Present",
    sub: "Safer LLM Dietary Advice with Clinical Guardrails",
    bullets: [
      "Built LLM pipelines that recommend foods for patients with chronic conditions, using NHANES health data and FNDDS nutrition records.",
      "Added GraphRAG retrieval and a clinical rule engine; together they raised the share of risky foods correctly flagged from 53.7% to 77.9%.",
      "Caught a broken evaluation metric through a manual audit and replaced it before trusting any result.",
    ],
  },
  {
    title: "Research Assistant",
    org: "Indian Association for the Cultivation of Science, Kolkata, India",
    date: "Aug 2022 – Aug 2025",
    sub: null,
    bullets: [
      "Cleaned and analyzed magnetic, thermal, and transport measurement data in Python.",
      "Applied linear/nonlinear regression and spline fitting to model temperature- and field-dependent trends.",
      "Converted raw instrument output into derived variables for analysis and visualization.",
    ],
  },
];

// Lightweight index used by the Projects list page.
// Full detail for each lives in its own page component under src/pages/projects/.
export const projects = [
  {
    slug: "quote-conversion-model",
    shortTitle: "Quote Conversion",
    title: "Predicting Which Auto-Insurance Quotes Become Policies",
    category: "Machine Learning, Predictive Modeling & Forecasting",
    date: "November 2026",
    stack: ["Python", "CatBoost", "XGBoost", "Explainable Boosting", "Nested CV"],
    summary:
      "Trained on 29,496 auto-insurance quotes to rank how likely each customer is to buy, using CatBoost, XGBoost and explainable boosting.",
    sections: [
      { id: "business-question", label: "The Question" },
      { id: "data-and-join", label: "The Data" },
      { id: "cleaning", label: "Cleaning" },
      { id: "features", label: "Choosing Features" },
      { id: "models-and-testing", label: "Models & Testing" },
      { id: "regime-break", label: "The 2017 Break" },
      { id: "what-it-was-worth", label: "What Features Were Worth" },
      { id: "business-value", label: "Validation" },
      { id: "limits", label: "Where It Is Wrong" },
    ],
  },
  {
    slug: "climate-forecasting",
    shortTitle: "Climate Forecasting",
    title: "Dual-Stream Climate Forecasting: India 2025",
    category: "Machine Learning, Predictive Modeling & Forecasting",
    date: "November 2025",
    stack: ["Python", "SARIMA", "Gradient Boosting", "Tweedie", "statsmodels"],
    summary:
      "Forecasts monthly temperature and precipitation for 10 Indian cities using 25 years of daily weather data, SARIMA, and gradient boosting.",
    sections: [
      { id: "challenge", label: "Why Two Models" },
      { id: "solution", label: "Diagnose, Engineer, Check" },
      { id: "feature-engineering", label: "Feature Engineering" },
      { id: "model-comparison", label: "Model Comparison" },
      { id: "results", label: "Key Results" },
      { id: "forecast-outputs", label: "Forecast Outputs" },
      { id: "technical-details", label: "Technical Details" },
      { id: "findings", label: "Findings" },
    ],
  },
  {
    slug: "travelers-subrogation-model",
    shortTitle: "Claim Subrogation",
    title: "Finding Recoverable Auto-Insurance Claims (Subrogation)",
    category: "Machine Learning, Predictive Modeling & Forecasting",
    date: "October 2025",
    stack: ["Python", "LightGBM", "Optuna", "Isotonic Calibration", "Repeated CV"],
    summary:
      "Trained on 17,999 auto claims to predict which ones can be recovered from the at-fault party, using LightGBM, isotonic calibration and a 1-SE threshold.",
    sections: [
      { id: "business-question", label: "The Question" },
      { id: "data", label: "The Data" },
      { id: "drivers", label: "First Hunch: Liability" },
      { id: "data-anomalies", label: "Data Quality" },
      { id: "method", label: "Method" },
      { id: "what-it-was-worth", label: "What the Model Relies On" },
      { id: "validation", label: "Validation" },
      { id: "limits", label: "Limits & Next Steps" },
    ],
  },
  {
    slug: "ab-test-recommender",
    shortTitle: "A/B Test",
    title: "A/B Test: Does a New Recommendation Algorithm Increase Watch Time?",
    category: "Experimentation & Statistical Inference",
    date: "October 2025",
    stack: ["Python", "SciPy", "statsmodels", "Power Analysis", "Plotly"],
    summary:
      "Analyzed a 322-customer A/B test of a new streaming recommender: a +9.67-minute gain that was not significant, a power analysis showing ~1,000 customers are needed, and a decision memo.",
    sections: [
      { id: "question", label: "The Question" },
      { id: "sample", label: "Experiment & Sample" },
      { id: "findings", label: "Findings" },
      { id: "tenure", label: "Who Watched More" },
      { id: "power", label: "Sample Size" },
      { id: "recommendation", label: "Recommendation" },
      { id: "limitations", label: "Limitations" },
    ],
  },
  {
    slug: "dietary-recommendation",
    shortTitle: "LLM Dietary Guardrails",
    title: "Safer LLM Dietary Advice with Clinical Guardrails",
    category: "LLM, Multimodal & Agentic AI",
    date: "UConn MINDS Lab",
    stack: ["Python", "Llama 3.3 70B", "GraphRAG", "Rule Engine"],
    summary:
      "Added GraphRAG retrieval and a clinical rule engine to an LLM, raising the share of risky foods it correctly flags from 53.7% to 77.9%.",
    sections: [
      { id: "business-context", label: "Business Context" },
      { id: "approach", label: "Approach" },
      { id: "data", label: "Data" },
      { id: "ablation-study", label: "Ablation Study" },
      { id: "method-limitation", label: "Where a Method Broke Down" },
      { id: "contribution", label: "My Contribution" },
      { id: "status", label: "Next Steps" },
    ],
  },
  {
    slug: "airbnb-analysis",
    shortTitle: "Airbnb Market Analysis",
    title: "Airbnb Global Market Analysis",
    category: "Data Visualization & Analytics",
    date: "December 2025",
    stack: ["Tableau", "Data Cleaning", "Statistical Analysis", "Feature Engineering", "Data Storytelling"],
    summary:
      "Analyzes 166K Airbnb listings across 10 global cities to find what drives price and guest satisfaction.",
    sections: [
      { id: "business-context", label: "Business Context" },
      { id: "data-cleaning", label: "Data & Cleaning" },
      { id: "visualizations", label: "Key Visualizations" },
      { id: "insights", label: "Key Insights" },
      { id: "research-comparison", label: "External Research" },
      { id: "limitations", label: "Limitations" },
    ],
  },
  {
    slug: "wattwise",
    shortTitle: "WattWise",
    title: "WattWise: Electricity Bill Estimator",
    category: "LLM, Multimodal & Agentic AI",
    date: "2026",
    stack: ["Python", "Google ADK", "Groq / LiteLLM", "MCP", "Agent Evals", "Observability", "CI/CD"],
    summary:
      "An AI agent that calls real tools to estimate electricity bills, with code-enforced guardrails, an eval harness, and a no-LLM wizard fallback.",
    sections: [
      { id: "architecture", label: "Architecture" },
      { id: "guardrails", label: "Guardrails" },
      { id: "evaluation", label: "Evaluation & Observability" },
      { id: "real-run", label: "A Real Run" },
      { id: "weather-modeling", label: "Weather Modeling" },
      { id: "the-app", label: "The App" },
      { id: "testing", label: "Testing & Deployment" },
    ],
  },
];

export const skills = [
  {
    group: "Programming Languages",
    items: ["Python", "R", "SQL", "Unix"],
  },
  {
    group: "Libraries",
    items: ["NumPy", "Pandas", "SciPy", "Scikit-learn", "statsmodels", "LightGBM", "XGBoost", "CatBoost", "Optuna", "SHAP", "Matplotlib", "Seaborn"],
  },
  {
    group: "Tools",
    items: ["Tableau", "Excel", "Streamlit", "VS Code", "Git & GitHub Actions", "Google Colab", "Claude Code"],
  },
  {
    group: "Generative AI & LLMs",
    items: ["Graph-RAG", "RAG", "Prompt Engineering", "LLM Evaluation", "Google ADK", "Model Context Protocol (MCP)"],
  },
  {
    group: "Machine Learning & Statistics",
    items: ["Classification", "Regression", "Clustering", "Neural Networks", "SARIMA", "A/B Testing", "Probability", "Statistical Tests"],
  },
];

export const education = [
  {
    title: "University of Connecticut, Storrs, CT",
    sub: "M.S. Data Science · GPA 3.94/4.00",
    date: "Dec 2026",
    bullets: [
      "Relevant coursework: Machine Learning, Applied Statistics, Data Mining, Causal Inference, Time Series, Data Visualization, Data Ethics & Equity.",
    ],
  },
  {
    title: "University of Burdwan",
    sub: "M.S. Physics · B.S. Physics with Mathematics & Chemistry",
    date: "2019 · 2017",
    bullets: [],
  },
];

export const awards = [
  "UGC-CSIR NET JRF/SRF Fellowship, All India Rank 139 in Physics",
  "1st Place, Data Visualization Final Project, University of Connecticut",
  "Instructor Recognition, Data Visualization & Communication, University of Connecticut",
];

export const nav = [
  { id: "home", label: "Home", path: "/" },
  { id: "about", label: "About Me", path: "/about" },
  { id: "projects", label: "Projects", path: "/projects" },
  { id: "awards", label: "Awards & Honors", path: "/awards" },
];
