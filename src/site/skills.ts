export type Skill = {
  name: string;
  category: string;
  projects: string[];
  description: string;
};

export const SKILLS: Skill[] = [
  {
    name: "ERP support",
    category: "Business systems",
    projects: ["Enterprise application support"],
    description: "Business operations and the applications that support them.",
  },
  {
    name: "Reporting",
    category: "Business systems",
    projects: ["Synthetic order reconciliation"],
    description: "Compare requested and fulfilled quantities to identify exceptions in a sample report.",
  },
  {
    name: "JavaScript",
    category: "Frontend",
    projects: ["CIRIS Ethical AI", "Portfolio", "Full Sail Projects"],
    description: "Core language for frontend development. Used in freelance work, school projects, and personal site.",
  },
  {
    name: "React",
    category: "Frontend",
    projects: ["Portfolio", "Full Sail Projects"],
    description: "Built components and UI with React during Full Sail coursework and portfolio development.",
  },
  {
    name: "TypeScript",
    category: "Frontend",
    projects: ["Portfolio", "Full Sail Projects"],
    description: "Used in portfolio and school projects for type safety and cleaner code.",
  },
  {
    name: "Node.js",
    category: "Backend",
    projects: ["Portfolio", "Full Sail Projects"],
    description: "Server-side JavaScript for APIs and backend logic in school and portfolio work.",
  },
  {
    name: "HTML / CSS",
    category: "Frontend",
    projects: ["All Projects"],
    description: "Strong foundation in semantic markup, responsive design, and modern CSS.",
  },
  {
    name: "SQL",
    category: "Backend",
    projects: ["Full Sail", "Portfolio (PostgreSQL)"],
    description: "Database queries, joins, and basic schema design from coursework and portfolio.",
  },
  {
    name: "AWS",
    category: "Cloud",
    projects: ["AWS Internship Capstone"],
    description: "AWS Solutions Architect Associate certified. Hands-on with Lambda, DynamoDB, S3, Amplify, CloudFront during internship.",
  },
  {
    name: "Docker",
    category: "DevOps",
    projects: ["CIRIS Ethical AI", "Portfolio"],
    description: "Docker Compose for local development setup. Basic containerization knowledge.",
  },
  {
    name: "Git / GitHub",
    category: "DevOps",
    projects: ["CIRIS Ethical AI", "Portfolio", "Full Sail"],
    description: "Branching, PRs, code review, issue tracking, and collaboration workflows.",
  },
  {
    name: "Documentation",
    category: "Soft Skills",
    projects: ["CIRIS Ethical AI", "AWS Internship", "Mason County"],
    description: "Onboarding docs, troubleshooting guides, GitHub Issues, and clear technical writing.",
  },
  {
    name: "Debugging",
    category: "Soft Skills",
    projects: ["CIRIS Ethical AI", "AWS Internship"],
    description: "Reproduce, isolate, check logs, change one thing at a time. Used in CIRIS token verification and AWS labs.",
  },
  {
    name: "Troubleshooting",
    category: "Soft Skills",
    projects: ["AWS Internship", "CIRIS Ethical AI"],
    description: "Cloud troubleshooting, networking concepts, and systematic problem-solving from AWS training.",
  },
  {
    name: "AI-Assisted Development",
    category: "AI",
    projects: ["Portfolio", "Full Sail"],
    description: "Uses AI tools for explanations, debugging ideas, and test cases, but verifies output.",
  },
];

export const CATEGORIES = ["All", "Business systems", "Frontend", "Backend", "Cloud", "DevOps", "Soft Skills", "AI"];

export const EVIDENCE: Record<string, { label: string; href: string }> = {
  "ERP support": { label: "Current role", href: "#experience-timeline" },
  Reporting: { label: "Sample report", href: "/#report" },
  "JavaScript": { label: "Portfolio source", href: "https://github.com/BradleyMatera/gatsby-starter-minimal-blog" },
  "React": { label: "Car-Match case study", href: "/projects/car-match/" },
  "TypeScript": { label: "Pokédex case study", href: "/projects/interactive-pokedex/" },
  "Node.js": { label: "Car-Match case study", href: "/projects/car-match/" },
  "HTML / CSS": { label: "Portfolio source", href: "https://github.com/BradleyMatera/gatsby-starter-minimal-blog" },
  "SQL": { label: "Portfolio source", href: "https://github.com/BradleyMatera/gatsby-starter-minimal-blog" },
  "AWS": { label: "Metadata workflow case study", href: "/projects/aws-serverless-metadata-workflow/" },
  "Docker": { label: "Car-Match source", href: "https://github.com/BradleyMatera/car-match" },
  "Git / GitHub": { label: "Contribution record", href: "/open-source-contributions/" },
  "Documentation": { label: "Contribution record", href: "/open-source-contributions/" },
  "Debugging": { label: "CIRIS contribution details", href: "/projects/ciris-ai/" },
  "Troubleshooting": { label: "AWS experience", href: "#aws-section" },
  "AI-Assisted Development": { label: "ProjectHub case study", href: "/projects/projecthub/" },
};
