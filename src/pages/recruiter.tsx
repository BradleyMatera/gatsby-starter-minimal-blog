import * as React from "react";
import type { HeadFC } from "gatsby";
import Seo from "../@lekoarts/gatsby-theme-minimal-blog/components/seo";
import {
  RecruiterLayout,
  RecruiterHero,
  WhyThisExists,
  ExperienceTimeline,
  ProjectExplorer,
  SkillsExplorer,
  AWSSection,
  CertificationsWall,
  TechnicalWriting,
  LeadershipSection,
  RecruiterFAQ,
  ContactCTA,
  RolesExplorer,
  ContributionsShowcase,
  TrackableSection,
} from "../features/recruiter/components";
import "../styles/recruiter.css";

const RecruiterPage = () => {
  return (
    <RecruiterLayout>
      <TrackableSection id="hero"><RecruiterHero /></TrackableSection>
      <TrackableSection id="experience"><ExperienceTimeline /></TrackableSection>
      <TrackableSection id="skills"><SkillsExplorer /></TrackableSection>
      <TrackableSection id="certifications"><CertificationsWall /></TrackableSection>
      <TrackableSection id="projects"><ProjectExplorer /></TrackableSection>
      <TrackableSection id="roles"><RolesExplorer /></TrackableSection>
      <TrackableSection id="aws"><AWSSection /></TrackableSection>
      <TrackableSection id="contributions"><ContributionsShowcase /></TrackableSection>
      <TrackableSection id="leadership"><LeadershipSection /></TrackableSection>
      <TrackableSection id="writing"><TechnicalWriting /></TrackableSection>
      <TrackableSection id="why"><WhyThisExists /></TrackableSection>
      <TrackableSection id="faq"><RecruiterFAQ /></TrackableSection>
      <TrackableSection id="contact"><ContactCTA /></TrackableSection>
    </RecruiterLayout>
  );
};

export default RecruiterPage;

export const Head: HeadFC = () => {
  return (
    <Seo
      title="Professional Experience | Software Developer"
      description="Bradley Matera’s professional profile — currently ERP Support Specialist at Helm Group — covering an AWS internship, open-source contributions, credentials and selected projects in cloud and application development."
      pathname="/recruiter/"
    />
  );
};
