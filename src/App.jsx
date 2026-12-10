import { useEffect, useState } from "react";
import { HashRouter, Routes, Route, NavLink, useLocation } from "react-router-dom";
import { profile, nav, projects, aboutSections } from "./data.js";
import Home from "./pages/Home.jsx";
import AboutMe from "./pages/AboutMe.jsx";
import Projects from "./pages/Projects.jsx";
import Awards from "./pages/Awards.jsx";
import ClimateForecasting from "./pages/projects/ClimateForecasting.jsx";
import TravelersSubrogation from "./pages/projects/TravelersSubrogation.jsx";
import QuoteConversionModel from "./pages/projects/QuoteConversionModel.jsx";
import WattWise from "./pages/projects/WattWise.jsx";
import DietaryRecommendation from "./pages/projects/DietaryRecommendation.jsx";
import AirbnbAnalysis from "./pages/projects/AirbnbAnalysis.jsx";
import ABTestRecommender from "./pages/projects/ABTestRecommender.jsx";

function ThemeToggle({ theme, onToggle }) {
  return (
    <button className="theme-toggle" onClick={onToggle} aria-label="Toggle color theme">
      <span className="switch-track">
        <span className="switch-thumb" />
      </span>
      {theme === "dark" ? "dark mode" : "light mode"}
    </button>
  );
}

function Sidebar({ theme, onToggleTheme, isOpen, onClose }) {
  const location = useLocation();
  const activeProject = projects.find(
    (p) => location.pathname === `/projects/${p.slug}`
  );
  const isAbout = location.pathname === "/about";
  const pageNav = activeProject
    ? { title: activeProject.title, sections: activeProject.sections }
    : isAbout
    ? { title: profile.name, sections: aboutSections }
    : null;

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    onClose();
  };

  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? "open" : ""}`} onClick={onClose} />
      <aside className={`sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-top">
          <p className="name">{profile.name}</p>
          <p className="role">{profile.role}</p>
          <nav className="nav">
            {nav.map((item, i) => (
              <div key={item.id}>
                <NavLink
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
                  onClick={item.id !== "projects" ? onClose : undefined}
                >
                  <span className="idx">{String(i + 1).padStart(2, "0")}</span>
                  {item.label}
                </NavLink>
                {item.id === "projects" && (
                  <div className="nav-sublist">
                    {projects.map((p) => (
                      <NavLink
                        key={p.slug}
                        to={`/projects/${p.slug}`}
                        className={({ isActive }) => `nav-subitem ${isActive ? "active" : ""}`}
                        onClick={onClose}
                      >
                        {p.shortTitle || p.title}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {pageNav?.sections && (
            <div className="project-nav">
              <p className="project-nav-title">{pageNav.title}</p>
              <p className="project-nav-label">Go to</p>
              <nav className="project-nav-list">
                {pageNav.sections.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    onClick={(e) => scrollToSection(e, s.id)}
                  >
                    {s.label}
                  </a>
                ))}
              </nav>
            </div>
          )}
        </div>
        <div className="sidebar-bottom">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </aside>
    </>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Shell() {
  const [theme, setTheme] = useState("light");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <div className="app">
      <ScrollToTop />
      <div className="mobile-topbar">
        <p className="name">{profile.name}</p>
        <button className="mobile-menu-btn" onClick={() => setMenuOpen(true)}>
          Menu
        </button>
      </div>

      <Sidebar
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
      />

      <main className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutMe />} />
          <Route path="/awards" element={<Awards />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/quote-conversion-model" element={<QuoteConversionModel />} />
          <Route path="/projects/climate-forecasting" element={<ClimateForecasting />} />
          <Route path="/projects/travelers-subrogation-model" element={<TravelersSubrogation />} />
          <Route path="/projects/wattwise" element={<WattWise />} />
          <Route path="/projects/dietary-recommendation" element={<DietaryRecommendation />} />
          <Route path="/projects/airbnb-analysis" element={<AirbnbAnalysis />} />
          <Route path="/projects/ab-test-recommender" element={<ABTestRecommender />} />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <Shell />
    </HashRouter>
  );
}
