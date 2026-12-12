import * as React from "react";
import { CERTIFICATIONS } from "../../../site/certifications";

const CertificationsWall: React.FC = () => (
  <section id="certifications" className="recruiter-section" aria-labelledby="recruiter-credentials-heading">
    <div className="recruiter-section__header"><span className="recruiter-section__eyebrow">Credentials</span><h2 id="recruiter-credentials-heading" className="recruiter-section__title">Certifications</h2><p className="recruiter-section__subtitle">Open the issuer page to check a credential or expand a row for related skills.</p></div>
    <div className="recruiter-credential-list">{CERTIFICATIONS.map((cert) => <article key={cert.id} className="recruiter-credential">
      <div className="recruiter-credential__issuer" aria-hidden="true">{cert.icon}</div>
      <div><h3>{cert.name}</h3><p>{cert.issuer} · {cert.date}</p><details className="recruiter-details"><summary>Credential details and skills</summary><ul className="recruiter-tag-list">{cert.skills.map((skill) => <li className="recruiter-tag" key={skill}>{skill}</li>)}</ul></details></div>
      <a href={cert.verifyUrl} target="_blank" rel="noopener noreferrer" className="recruiter-btn recruiter-btn--secondary" aria-label={`Verify ${cert.name} in a new tab`}>Verify credential ↗</a>
    </article>)}</div>
  </section>
);

export default CertificationsWall;
