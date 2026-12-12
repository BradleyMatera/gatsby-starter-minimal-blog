import * as React from "react";
import { projectMedia } from "../../projects/projectMedia";
import { useRecruiterFilter } from "../hooks/useRecruiterFilter";
import { PROJECTS, PROJECT_PAGES, CATEGORIES } from "../../../site/projects";

const ProjectExplorer: React.FC = () => {
  const [category, setCategory] = useRecruiterFilter("project-category");
  const activeCategory = CATEGORIES.includes(category) ? category : "All";
  const filtered = activeCategory === "All" ? PROJECTS : PROJECTS.filter((project) => project.category === activeCategory);
  return (
    <section id="project-explorer" className="recruiter-section" aria-labelledby="recruiter-projects-heading">
      <div className="recruiter-section__header">
        <span className="recruiter-section__eyebrow">Projects</span>
        <h2 id="recruiter-projects-heading" className="recruiter-section__title">Project <span className="recruiter-title-accent">Explorer</span></h2>
        <p className="recruiter-section__subtitle">All live demos, repos, and case studies in one place. Open a write-up or explore the details below.</p>
      </div>
      <div className="recruiter-filter-bar">
        <label htmlFor="recruiter-project-category">Project focus</label>
        <select id="recruiter-project-category" value={activeCategory} onChange={(event) => setCategory(event.target.value)}>
          {CATEGORIES.map((item) => <option key={item}>{item}</option>)}
        </select>
        <p role="status" aria-live="polite">{filtered.length} of {PROJECTS.length} projects</p>
        {activeCategory !== "All" && <button type="button" onClick={() => setCategory("All")}>Reset filter</button>}
      </div>
      <div className="recruiter-project-grid">
        {filtered.map((project, index) => {
          const page = PROJECT_PAGES[project.id];
          const writeup = page ? `/projects/${page}/` : project.caseStudy;
          const media = projectMedia[writeup || project.demo || ""];
          return (
            <article className="recruiter-project-card" key={project.id}>
              {media?.src && <figure className="recruiter-project-card__media">
                <a className="recruiter-project-card__image-link" href={media.src} target="_blank" rel="noopener noreferrer" aria-label={`View full-size ${media.kind.toLowerCase()}: ${project.name}`}>
                  <span className="recruiter-project-card__image-label"><span>{media.kind}</span><span aria-hidden="true">↗</span></span>
                  <img src={media.src} alt={media.alt} width="1440" height="900" loading={index < 3 ? "eager" : "lazy"} decoding="async" />
                </a>
                <figcaption>{media.caption}</figcaption>
              </figure>}
              <div className="recruiter-project-card__heading">
                <span className="recruiter-tag">{project.category}</span>
                <h3>{project.name}</h3>
                <p>{project.tagline}</p>
              </div>
              <div className="recruiter-actions recruiter-project-card__actions">
                {writeup && <a href={writeup} className="recruiter-btn recruiter-btn--primary" aria-label={`Read ${project.name} case study`}>Case study →</a>}
                {project.demo && <a href={project.demo} className="recruiter-text-link" target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name} demo in a new tab`}>Demo ↗</a>}
                {project.github && <a href={project.github} className="recruiter-text-link" target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name} source in a new tab`}>Source ↗</a>}
              </div>
              <details className="recruiter-details">
                <summary>Details and technical stack</summary>
                <p>{project.description}</p>
                <dl className="recruiter-project-facts">{project.metrics.map((metric) => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>)}</dl>
                <ul className="recruiter-tag-list" aria-label="Technical stack">{project.tech.map((tech) => <li key={tech} className="recruiter-tag">{tech}</li>)}</ul>
                {project.caseStudy && project.caseStudy !== writeup && <a href={project.caseStudy}>Related write-up →</a>}
              </details>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default ProjectExplorer;
