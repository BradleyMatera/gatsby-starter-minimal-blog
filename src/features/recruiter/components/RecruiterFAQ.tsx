import * as React from "react";
import { CURRENT_ROLE, EDUCATION, AWS_INTERNSHIP } from "../../../site/experience";
import { CERTIFICATIONS } from "../../../site/certifications";

/* --------------------------------------------------------------------------
   Recruiter FAQ — Answers to every common recruiter question.
   -------------------------------------------------------------------------- */

type FAQ = {
  question: string;
  answer: React.ReactNode;
};

const FAQS: FAQ[] = [
  {
    question: "What is your current position?",
    answer: CURRENT_ROLE.title + " at " + CURRENT_ROLE.org + " (" + CURRENT_ROLE.period + ").",
  },
  {
    question: "How much AWS experience do you have?",
    answer:
      AWS_INTERNSHIP.title + ", " + AWS_INTERNSHIP.period + ". " + CERTIFICATIONS.filter(cert => cert.icon === "AWS").map(cert => cert.name + " (" + cert.date + ")").join("; "),
  },
  {
    question: "Tell me about your military background.",
    answer:
      "I served as a Healthcare Specialist in the U.S. Army from June 2011 to April 2014. I provided medical support in training environments and combat zones. That experience taught me calm under pressure, attention to detail, adaptability, and reliability.",
  },
  {
    question: "What is your education?",
    answer:
      EDUCATION.title + ", " + EDUCATION.org + ", " + EDUCATION.period + ".",
  },
  {
    question: "What is your primary tech stack?",
    answer:
      "JavaScript, React, TypeScript, Node.js, HTML, and CSS. I also work with SQL, AWS services (Lambda, DynamoDB, S3, Amplify), Docker Compose for local development, GitHub for version control, and AI-assisted tools for debugging and learning.",
  },
  {
    question: "Do you have leadership experience?",
    answer:
      "My Army experience as a Healthcare Specialist involved responsibility and teamwork in high-stakes situations. At Mason County Kitten Rescue, I trained new volunteers. At CIRIS Ethical AI, I improved onboarding docs and contributed code in a tracked, transparent way.",
  },
  {
    question: "What did you contribute to CIRIS?",
    answer: "I volunteered on open-source projects including the Python backend for CIRISNode.",
  },
];

const RecruiterFAQ: React.FC = () => (
  <section id="recruiter-faq" className="recruiter-section" aria-labelledby="recruiter-faq-heading">
    <div className="recruiter-section__header"><span className="recruiter-section__eyebrow">FAQ</span><h2 id="recruiter-faq-heading" className="recruiter-section__title">Recruiter <span className="recruiter-title-accent">Questions</span>, Answered</h2><p className="recruiter-section__subtitle">Every common question, answered upfront. No need to email back and forth.</p></div>
    <div className="recruiter-faq-list">{FAQS.map((faq) => <details key={faq.question} className="recruiter-details recruiter-faq__item"><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div>
  </section>
);

export default RecruiterFAQ;
