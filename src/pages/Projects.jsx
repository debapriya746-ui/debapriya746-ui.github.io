import { Link } from "react-router-dom";
import { projects } from "../data.js";

export default function Projects() {
  return (
    <section className="page">
      <p className="section-label">03 · Projects</p>
      <h1 className="section-title">Things I've built</h1>
      <div className="project-list">
        {projects.map((proj) => (
          <Link className="project-list-card" to={`/projects/${proj.slug}`} key={proj.slug}>
            <div className="project-list-head">
              <p className="project-list-title">{proj.title}</p>
              <p className="entry-date">{proj.date}</p>
            </div>
            <p className="project-list-summary">{proj.summary}</p>
            <div className="tag-row">
              {proj.stack.map((s) => (
                <span className="tag" key={s}>{s}</span>
              ))}
            </div>
            <span className="project-list-link">View project →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
