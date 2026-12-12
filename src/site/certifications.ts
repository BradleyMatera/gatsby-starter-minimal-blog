export type Certification = {
  id: string;
  name: string;
  issuer: string;
  date: string;
  verifyUrl: string;
  skills: string[];
  color: string;
  icon: string;
};

export const CERTIFICATIONS: Certification[] = [
  {
    id: "aws-saa",
    name: "AWS Certified Solutions Architect — Associate",
    issuer: "Amazon Web Services",
    date: "July 2025",
    verifyUrl: "https://www.credly.com/badges/c585d7ac-44f9-41fe-87e6-c46f9998bb6a/linked_in_profile",
    skills: ["EC2", "S3", "Lambda", "VPC", "CloudFront", "DynamoDB", "RDS"],
    color: "var(--r-aws-orange)",
    icon: "AWS",
  },
  {
    id: "aws-aip",
    name: "AWS Certified AI Practitioner",
    issuer: "Amazon Web Services",
    date: "August 2025",
    verifyUrl: "https://www.credly.com/badges/fcbb3120-f086-4784-9cb5-80daca9fb61a/linked_in_profile",
    skills: ["SageMaker", "Bedrock", "Rekognition", "Comprehend", "Lex"],
    color: "var(--r-aws-orange)",
    icon: "AWS",
  },
  {
    id: "fcc-js",
    name: "JavaScript Algorithms and Data Structures",
    issuer: "freeCodeCamp",
    date: "December 2024",
    verifyUrl: "https://www.freecodecamp.org/certification/bradleymatera/javascript-algorithms-and-data-structures-v8",
    skills: ["JavaScript", "Algorithms", "Data Structures"],
    color: "var(--r-text)",
    icon: "FCC",
  },
  {
    id: "fcc-rwd",
    name: "Responsive Web Design",
    issuer: "freeCodeCamp",
    date: "December 2024",
    verifyUrl: "https://www.freecodecamp.org/certification/bradleymatera/responsive-web-design",
    skills: ["HTML", "CSS", "Responsive Design", "Accessibility"],
    color: "var(--r-text)",
    icon: "FCC",
  },
  {
    id: "fcc-csharp",
    name: "Foundational C# with Microsoft",
    issuer: "freeCodeCamp",
    date: "January 2025",
    verifyUrl: "https://www.freecodecamp.org/certification/bradleymatera/foundational-c-sharp-with-microsoft",
    skills: ["C#", ".NET", "Visual Studio", "OOP"],
    color: "var(--r-text)",
    icon: "FCC",
  },
];
