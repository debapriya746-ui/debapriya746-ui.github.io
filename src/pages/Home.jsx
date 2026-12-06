import { Link } from "react-router-dom";
import { profile, projects } from "../data.js";

function groupByCategory(items) {
  const groups = [];
  const seen = new Map();
  for (const item of items) {
    if (!seen.has(item.category)) {
      seen.set(item.category, []);
      groups.push(item.category);
    }
    seen.get(item.category).push(item);
  }
  return groups.map((category) => ({ category, items: seen.get(category) }));
}

export default function Home() {
  const grouped = groupByCategory(projects);

  return (
    <section className="page">
      <h1 className="lede">Welcome to my Data Science Portfolio!</h1>

      <div className="home-contact">
        <p className="section-label">Get in Touch</p>
        <div className="home-contact-row">
          <a className="home-contact-link" href={`mailto:${profile.email}`}>
            <span className="home-contact-label">Email</span>
            {profile.email}
          </a>
          <a className="home-contact-link" href={profile.linkedin} target="_blank" rel="noreferrer">
            <span className="home-contact-label">LinkedIn</span>
            Connect
          </a>
          <a className="home-contact-link" href={profile.github} target="_blank" rel="noreferrer">
            <span className="home-contact-label">GitHub</span>
            View code
          </a>
        </div>
      </div>

      {grouped.map(({ category, items }) => (
        <div className="project-block" key={category}>
          <p className="home-category-title">{category}</p>
          <ul className="home-project-list">
            {items.map((p) => (
              <li key={p.slug}>
                <Link className="home-project-link" to={`/projects/${p.slug}`}>
                  {p.title}
                </Link>
                {": "}
                <span className="home-project-summary">{p.summary}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div className="home-footer-photo">
        <img
          className="profile-photo profile-photo--home"
          src={profile.photo}
          alt={profile.name}
          onError={(e) => { e.currentTarget.style.display = "none"; }}
        />
      </div>
    </section>
  );
}
