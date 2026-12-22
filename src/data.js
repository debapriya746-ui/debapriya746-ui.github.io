export const profile = {
  name: "Debapriya Chatterjee",
  role: "Data Scientist",
  email: "debapriya746@gmail.com",
  linkedin: "https://www.linkedin.com/in/debapriya-chatterjee99/",
  github: "https://github.com/debapriya746-ui",
  photo: "/profile/debapriya.jpg",
  resumeUrl: "/resume/Debapriya_Chatterjee_Resume.pdf",
  tagline: "Turning messy data into decisions people can trust.",
  availability: "M.S. Data Science, UConn · Dec 2026 · Open to full-time Data Scientist roles",
  homeIntro: [
    "I'm a data scientist with an M.S. in Data Science from the University of Connecticut (Dec 2026), a background in physics, and three years of hands-on experience analyzing experimental data. I build end-to-end models, from insurance risk and quote conversion to climate forecasting and LLM systems, with a focus on rigorous evaluation and reliable results.",
  ],
  intro: [
    "My work combines statistical modeling, machine learning, and sound statistical reasoning to solve real-world problems, from climate forecasting and healthcare AI to energy analytics. I enjoy building end-to-end data science solutions that are not only technically rigorous but also interpretable, deployable, and impactful.",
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
    text: "I clean and validate data, then use statistical analysis and statistical modeling to answer business questions.",
    evidence: [
      { label: "Claim Subrogation", slug: "travelers-subrogation-model" },
      { label: "Climate Forecasting", slug: "climate-forecasting" },
    ],
  },
  {
    title: "Predictive Modeling, Machine Learning & A/B Testing",
    text: "I build machine learning models for predictive modeling and use A/B tests and power analysis to check whether an improvement is real.",
    evidence: [
      { label: "Claim Subrogation", slug: "travelers-subrogation-model" },
      { label: "Quote Conversion", slug: "quote-conversion-model" },
      { label: "A/B Test", slug: "ab-test-recommender" },
    ],
  },
  {
    title: "LLM Evaluation, RAG & Guardrails",
    text: "I build LLM applications with RAG and guardrails to reduce hallucination, and evaluate their outputs.",
    evidence: [{ label: "LLM Dietary Guardrails", slug: "dietary-recommendation" }],
  },
  {
    title: "Data Visualization & Communication",
    text: "I turn analysis into Tableau dashboards and clear explanations for non-technical audiences. My team's Airbnb dashboards won 1st place in my data visualization course.",
    evidence: [{ label: "Airbnb Market Analysis", slug: "airbnb-analysis" }],
  },
];

export const experience = [
  {
    title: "Graduate Researcher",
    org: "UConn MINDS Lab (Independent Study)",
    date: "May 2026 – Dec 2026",
    sub: null,
    bullets: [
      "Built and evaluated LLM pipelines with GraphRAG retrieval and a clinical rule engine on NHANES patient data, raising recall of risky foods from 53.7% to 77.9%.",
      "Caught a broken evaluation metric through a manual audit and replaced it before trusting any result.",
    ],
  },
  {
    title: "Research Assistant",
    org: "Indian Association for the Cultivation of Science, Kolkata, India",
    date: "Aug 2022 – Aug 2025",
    sub: null,
    bullets: [
      "Built Python pipelines to collect, clean and analyze magnetic, thermal and transport data for 13 materials.",
      "Applied regression and spline fitting to find trends, anomalies and phase transitions.",
    ],
  },
  {
    title: "Teaching Assistant",
    org: "Indian Association for the Cultivation of Science, Kolkata, India",
    date: "Aug 2023 – Jul 2024",
    sub: null,
    bullets: [
      "Mentored 20 bachelor's and master's students in condensed matter physics through weekly problem sessions.",
    ],
  },
];

// Lightweight index used by the Projects list page.
// Full detail for each lives in its own page component under src/pages/projects/.
export const projects = [
  {
    slug: "dietary-recommendation",
    shortTitle: "LLM Dietary Guardrails",
    title: "Safer LLM Dietary Advice with Clinical Guardrails",
    category: "LLM, Multimodal & Agentic AI",
    date: "May 2026 – Dec 2026",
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
    slug: "quote-conversion-model",
    shortTitle: "Quote Conversion",
    title: "Predicting Which Auto-Insurance Quotes Become Policies",
    category: "Machine Learning, Predictive Modeling & Forecasting",
    date: "Nov 2026",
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
    date: "Nov 2025",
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
    date: "Oct – Nov 2025",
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
    date: "Oct 2025",
    stack: ["Python", "SciPy", "statsmodels", "Power Analysis", "Plotly"],
    summary:
      "Analyzed a 323-customer A/B test of a new streaming recommender: a +9.67-minute gain that was not significant, a power analysis showing ~1,000 customers are needed, and a decision memo.",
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
    slug: "airbnb-analysis",
    shortTitle: "Airbnb Market Analysis",
    title: "Airbnb Global Market Analysis",
    category: "Data Visualization & Analytics",
    date: "Dec 2025",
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
    date: "Oct 2026",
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
    items: ["Pandas", "NumPy", "SciPy", "Scikit-learn", "statsmodels", "LightGBM", "XGBoost", "CatBoost", "Optuna", "SHAP", "Matplotlib", "Seaborn"],
  },
  {
    group: "Machine Learning & Statistics",
    items: ["Statistical Analysis", "Statistical Modeling", "Predictive Modeling", "A/B Testing", "Regression", "Classification", "Clustering", "Time Series (SARIMA)", "Neural Networks"],
  },
  {
    group: "Generative AI & LLMs",
    items: ["RAG", "Graph-RAG", "LLM Evaluation", "Embeddings", "Semantic Search", "FAISS", "Prompt Engineering", "Google ADK", "MCP"],
  },
  {
    group: "Tools",
    items: ["Tableau", "Excel", "Streamlit", "Git & GitHub Actions", "Google Colab", "Claude Code"],
  },
];

export const education = [
  {
    title: "University of Connecticut, Storrs, CT",
    sub: "M.S. Data Science · GPA 3.95/4.00",
    date: "Dec 2026",
    bullets: [
      "Coursework: Machine Learning, Applied Statistics, Causal Inference, Time Series, Data Mining, Data Visualization.",
    ],
  },
  {
    title: "University of Burdwan",
    sub: "M.S. Physics (2019) · B.S. Physics with Mathematics & Chemistry (2017)",
    date: "2019",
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
