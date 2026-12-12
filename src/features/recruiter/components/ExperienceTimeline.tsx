import * as React from "react";
import { TIMELINE } from "../../../site/experience";

const ExperienceTimeline: React.FC = () => (
  <section id="experience-timeline" className="recruiter-section" aria-labelledby="recruiter-experience-heading">
    <div className="recruiter-section__header"><span className="recruiter-section__eyebrow">Experience</span><h2 id="recruiter-experience-heading" className="recruiter-section__title">Career <span className="recruiter-title-accent">Timeline</span></h2><p className="recruiter-section__subtitle">Current employment, education, internships and volunteer work.</p></div>
    <div className="recruiter-experience-list">{TIMELINE.map((entry, index) => <article className="recruiter-experience-row" key={`${entry.title}-${entry.org}`}>
      <div className="recruiter-experience-row__period"><span>{entry.period}</span><span className="recruiter-tag">{entry.type}</span></div>
      <div><h3>{entry.title}</h3><p>{entry.org}</p>{entry.highlights.length > 0 && <details className="recruiter-details" open={index === 2}><summary>Responsibilities and experience</summary><ul>{entry.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul><ul className="recruiter-tag-list">{entry.tags.map((tag) => <li className="recruiter-tag" key={tag}>{tag}</li>)}</ul></details>}</div>
    </article>)}</div>
  </section>
);

export default ExperienceTimeline;
