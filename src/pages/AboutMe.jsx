import { Link } from "react-router-dom";
import { profile, strengths, experience, skills, education } from "../data.js";

export default function AboutMe() {
  return (
    <section className="page">
      <div className="about-hero" id="intro">
        <div className="about-hero-copy">
          <p className="section-label">About</p>
          <h1 className="about-name">{profile.name}</h1>
          <p className="about-tagline">{profile.tagline}</p>
          {profile.intro.map((p, i) => (
            <p className="lede" key={i}>{p}</p>
          ))}
          <div className="about-meta-row">
            <span>{profile.role}</span>
            <span className="about-meta-dot">·</span>
            <span>3+ yrs working with experimental data</span>
            <span className="about-meta-dot">·</span>
            <span>M.S. Data Science, UConn</span>
          </div>
          <a className="about-resume-btn" href={profile.resumeUrl} download>
            Download Resume ↓
          </a>
        </div>
        <img
          className="profile-photo profile-photo--about"
          src={profile.photo}
          alt={profile.name}
          onError={(e) => { e.currentTarget.style.display = "none"; }}
        />
      </div>

      <div className="about-section" id="strengths">
        <p className="about-section-title">What I Bring to a Team</p>
        <div className="strength-grid">
          {strengths.map((s, i) => (
            <div className="strength-card" key={s.title}>
              <p className="strength-num">{String(i + 1).padStart(2, "0")}</p>
              <p className="strength-title">{s.title}</p>
              <p className="strength-text">{s.text}</p>
              <p className="strength-evidence">
                See:{" "}
                {s.evidence.map((e, j) => (
                  <span key={e.slug}>
                    {j > 0 && ", "}
                    <Link to={`/projects/${e.slug}`}>{e.label}</Link>
                  </span>
                ))}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="about-section" id="experience">
        <p className="about-section-title">Experience</p>
        <div className="timeline">
          {experience.map((job) => (
            <div className="timeline-item" key={job.title + job.org}>
              <span className="timeline-dot" />
              <div className="timeline-content">
                <div className="entry">
                  <div className="entry-head">
                    <p className="entry-title">{job.title}: {job.org}</p>
                    <p className="entry-date">{job.date}</p>
                  </div>
                  {job.sub && <p className="entry-sub">{job.sub}</p>}
                  <ul>
                    {job.bullets.map((b, i) => <li key={i}>{b}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="about-section" id="education">
        <p className="about-section-title">Education</p>
        <div className="timeline">
          {education.map((ed) => (
            <div className="timeline-item" key={ed.title}>
              <span className="timeline-dot" />
              <div className="timeline-content">
                <div className="entry">
                  <div className="entry-head">
                    <p className="entry-title">{ed.title}</p>
                    <p className="entry-date">{ed.date}</p>
                  </div>
                  <p className="entry-sub">{ed.sub}</p>
                  {ed.bullets.length > 0 && (
                    <ul>
                      {ed.bullets.map((b, i) => <li key={i}>{b}</li>)}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="about-section" id="skills">
        <p className="about-section-title">Skills</p>
        {skills.map((group) => (
          <p className="skill-line" key={group.group}>
            <strong>{group.group}:</strong> {group.items.join(", ")}
          </p>
        ))}
      </div>

      <p className="footer-note">
        © {new Date().getFullYear()} {profile.name}. Built with React, deployed on GitHub Pages.
      </p>
    </section>
  );
}
