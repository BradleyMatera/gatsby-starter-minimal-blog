import { CURRENT_ROLE } from "./experience";

export const PROFILE = {
  name: "Bradley Matera",
  headline: `${CURRENT_ROLE.title} at ${CURRENT_ROLE.org}`,
  description: "Bradley Matera’s portfolio of enterprise application support, SQL reporting, AWS cloud projects, software development, AI integrations and automation.",
  contact: "/contact/",
  social: {
    linkedin: "https://www.linkedin.com/in/bradmatera",
    github: "https://github.com/BradleyMatera",
    youtube: "https://www.youtube.com/@bradmatera",
    dev: "https://dev.to/bradleymatera",
  },
} as const;
