export type TimelineEntry = {
  period: string;
  title: string;
  org: string;
  type: string;
  highlights: string[];
  tags: string[];
};

export const CURRENT_ROLE: TimelineEntry = {
  title: "ERP Support Specialist",
  org: "Helm Group",
  period: "September 2026 – Present",
  type: "Current role",
  highlights: [],
  tags: [],
};

export const EDUCATION: TimelineEntry = {
    period: "Oct 2025",
    title: "Bachelor of Science in Web Development",
    org: "Full Sail University",
    type: "Education",
    highlights: [
      "Completed accelerated B.S. in Web Development focused on JavaScript, React, Node.js, SQL, and project-based development.",
      "Participated in Tech Talk Club and weekly Agile-style standups.",
      "Collaborated on Fallen Knight: Requiem of Honor, a KAJAM game jam project ranked #9 in Artstyle.",
    ],
    tags: ["React", "Node.js", "SQL", "Agile", "Project-based"],
  };

export const AWS_INTERNSHIP: TimelineEntry = {
    period: "May 2025 – Aug 2025",
    title: "Cloud Support Engineering Intern",
    org: "Amazon Web Services (AWS)",
    type: "Internship",
    highlights: [
      "Completed guided support rotations in training environments with no customer data.",
      "Finished Juniper/Junos troubleshooting labs delivered in Jupyter Notebooks.",
      "Built a serverless metadata extraction capstone using Lambda, DynamoDB, S3, and Amplify.",
      "Created a transparent cost model using request counts, GB-month, compute time, read/write units, and transfer out.",
    ],
    tags: ["AWS", "Lambda", "DynamoDB", "S3", "CloudFront", "Troubleshooting", "Documentation"],
  };

export const OPEN_SOURCE: TimelineEntry = {
    period: "April – May 2025",
    title: "Open Source Contributor",
    org: "CIRIS Ethical AI",
    type: "Volunteer",
    highlights: [
      "Ran the project locally and improved onboarding/setup documentation with environment notes and JWT guidance.",
      "Contributed Python backend changes to CIRISNode through public pull requests.",
      "Tracked larger improvements as GitHub Issues to keep work transparent and organized.",
    ],
    tags: ["Python", "GitHub", "Documentation", "JWT", "Debugging"],
  };

export const TIMELINE: TimelineEntry[] = [
  CURRENT_ROLE,
  EDUCATION,
  AWS_INTERNSHIP,
  OPEN_SOURCE,
  {
    period: "Sep 2022 – Jan 2023",
    title: "Case Manager",
    org: "Mason County, WA",
    type: "Full-time",
    highlights: [
      "Guided clients through Veterans Court, Drug Court, and Mental Health Court processes.",
      "Maintained clear, accurate documentation for court-mandated requirements.",
      "Used crisis intervention and strong communication to keep clients engaged and supported.",
    ],
    tags: ["Documentation", "Communication", "Organization", "Crisis Intervention"],
  },
  {
    period: "Jun 2020 – Sep 2022",
    title: "Animal Care Associate",
    org: "Mason County Kitten Rescue — Mason County, WA",
    type: "Part-time",
    highlights: [
      "Cared for abandoned and at-risk kittens with daily feeding, cleaning, and basic healthcare.",
      "Trained new volunteers and supported intake, fostering, and adoption efforts.",
      "Worked alongside a small team, building communication and organization skills.",
    ],
    tags: ["Teamwork", "Training", "Compassion", "Organization"],
  },
  {
    period: "Jan 2018 – Jan 2020",
    title: "Roof Loader",
    org: "Stoneway Roofing Supply",
    type: "Full-time",
    highlights: [
      "Loaded and delivered roofing materials to job sites in all weather conditions.",
      "Worked in tight schedules while staying focused on safety and clear crew communication.",
      "Developed discipline, physical endurance, and time management.",
    ],
    tags: ["Safety", "Time management", "Communication", "Physical endurance"],
  },
  {
    period: "Jun 2011 – Apr 2014",
    title: "Healthcare Specialist",
    org: "U.S. Army — Ft. Bragg",
    type: "Military",
    highlights: [
      "Provided medical support in training environments and combat zones.",
      "Developed calm-under-pressure skills, attention to detail, and quick adaptability.",
      "Demonstrated responsibility and reliability in high-stakes situations.",
    ],
    tags: ["Responsibility", "Adaptability", "Teamwork", "Pressure"],
  },
];
