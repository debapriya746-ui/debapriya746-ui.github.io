import { Link } from "react-router-dom";
import { profile } from "../data.js";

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
              Download Resume ↓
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
    </section>
  );
}
