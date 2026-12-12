import { Link } from "react-router-dom";
import { profile } from "../data.js";

const icons = {
  email: (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z" />
    </svg>
  ),
  github: (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23a11.5 11.5 0 0 1 3.003-.404c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .321.216.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  ),
};

export default function Home() {
  return (
    <section className="page">
      <div className="about-hero home-hero">
        <div className="about-hero-copy">
          <p className="section-label">Data Science Portfolio</p>
          <h1 className="about-name">{profile.name}</h1>
          <p className="about-tagline">{profile.tagline}</p>
          {profile.homeIntro.map((para, i) => (
            <p className="lede" key={i}>{para}</p>
          ))}
          <div className="about-meta-row">
            <span>{profile.availability}</span>
          </div>
          <div className="home-cta-row">
            <Link className="about-resume-btn" to="/projects">
              View my projects →
            </Link>
            <a className="home-secondary-btn" href={profile.resumeUrl} download>
              Resume ↓
            </a>
          </div>
        </div>
        <img
          className="profile-photo profile-photo--about"
          src={profile.photo}
          alt={profile.name}
          onError={(e) => { e.currentTarget.style.display = "none"; }}
        />
      </div>

      <div className="home-contact">
        <p className="section-label">Get in Touch</p>
        <div className="home-contact-row">
          <a className="home-contact-link" href={`mailto:${profile.email}`}>
            <span className="home-contact-label">{icons.email}Email</span>
            {profile.email}
          </a>
          <a className="home-contact-link" href={profile.linkedin} target="_blank" rel="noreferrer">
            <span className="home-contact-label">{icons.linkedin}LinkedIn</span>
            Connect
          </a>
          <a className="home-contact-link" href={profile.github} target="_blank" rel="noreferrer">
            <span className="home-contact-label">{icons.github}GitHub</span>
            View code
          </a>
        </div>
      </div>
    </section>
  );
}
