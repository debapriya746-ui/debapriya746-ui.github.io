import { awards } from "../data.js";

export default function Awards() {
  return (
    <section className="page">
      <p className="section-label">Recognition</p>
      <h1 className="section-title">Awards & Honors</h1>
      <ul className="award-list">
        {awards.map((a, i) => (
          <li key={i}>
            <span className="award-mark">•</span>
            <span>{a}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
