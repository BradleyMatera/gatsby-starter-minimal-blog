import * as React from "react";
import { useRecruiterFilter } from "../hooks/useRecruiterFilter";
import { SKILLS, CATEGORIES, EVIDENCE } from "../../../site/skills";

const SkillsExplorer: React.FC = () => {
  const [category, setCategory] = useRecruiterFilter("skill-category");
  const activeCategory = CATEGORIES.includes(category) ? category : "All";
  const filtered = activeCategory === "All" ? SKILLS : SKILLS.filter((skill) => skill.category === activeCategory);
  return (
    <section id="skills-explorer" className="recruiter-section" aria-labelledby="recruiter-skills-heading">
      <div className="recruiter-section__header">
        <span className="recruiter-section__eyebrow">Technical Skills</span>
        <h2 id="recruiter-skills-heading" className="recruiter-section__title">Skills <span className="recruiter-title-accent">Explorer</span></h2>
        <p className="recruiter-section__subtitle">Explore the work behind each skill, with project context and direct evidence.</p>
      </div>
      <div className="recruiter-filter-bar">
        <label htmlFor="recruiter-skill-category">Skill focus</label>
        <select id="recruiter-skill-category" value={activeCategory} onChange={(event) => setCategory(event.target.value)}>{CATEGORIES.map((item) => <option key={item}>{item}</option>)}</select>
        <p role="status" aria-live="polite">{filtered.length} of {SKILLS.length} skills</p>
        {activeCategory !== "All" && <button type="button" onClick={() => setCategory("All")}>Reset filter</button>}
      </div>
      <div className="recruiter-evidence-list">
        {filtered.map((skill) => <article className="recruiter-evidence-row" key={skill.name}>
          <div><span className="recruiter-section__eyebrow">{skill.category}</span><h3>{skill.name}</h3></div>
          <div><p>{skill.description}</p><p className="recruiter-evidence-row__context">Used in: {skill.projects.join(" · ")}</p></div>
          <a href={EVIDENCE[skill.name].href} className="recruiter-text-link">{EVIDENCE[skill.name].label} →</a>
        </article>)}
      </div>
    </section>
  );
};

export default SkillsExplorer;
