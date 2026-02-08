export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  impact: string;
  highlights: string[];
};

export type ProjectItem = {
  name: string;
  summary: string;
  stack: string;
  repoUrl?: string;
  blogUrl?: string;
};

export type WritingItem = {
  title: string;
  publication: string;
  link: string;
};

export type WritingProfile = {
  platform: string;
  handle: string;
  url: string;
  description: string;
};

export const profile = {
  name: "Lokprakash Babu",
  role: "Software Engineer",
  currentCompany: "HackerRank",
  headline: "I design and build thoughtful software experiences.",
  bio: "I care about clean execution, product clarity, and fast interfaces that feel effortless to use.",
  location: "Bengaluru, India",
  education: ["BITS Pilani - M.Tech in Software Engineering"],
  links: {
    linkedin: "https://www.linkedin.com/in/lokprakashbabu/",
    github: "https://github.com/Lokprakash-babu",
    x: "https://x.com/Lokprakash13",
    blog: "https://rookiecoderlok.hashnode.dev/",
  },
};

export const writingProfiles: WritingProfile[] = [
  {
    platform: "Hashnode",
    handle: "@rookiecoderlok",
    url: "https://rookiecoderlok.hashnode.dev/",
    description: "Long-form engineering write-ups and project deep-dives.",
  },
  {
    platform: "DEV Community",
    handle: "@rookiecoder",
    url: "https://dev.to/rookiecoder",
    description: "Practical notes, experiments, and developer-focused posts.",
  },
];

export const stats = [
  { label: "Years Building Products", value: "5+" },
  { label: "Core Focus", value: "Web Products" },
  { label: "Working Style", value: "Calm + Precise" },
];

export const solutions = [
  "Custom web apps",
  "E-commerce experiences",
  "Social media products",
  "SaaS platforms",
  "ERP workflows",
  "WhatsApp chatbot systems",
];

export const skills = [
  {
    title: "Frontend Engineering",
    items: ["React", "Next.js", "TypeScript", "Performance Tuning"],
  },
  {
    title: "Backend & Data",
    items: ["Node.js", "REST APIs", "Database Design", "Distributed Systems"],
  },
  {
    title: "Product & Delivery",
    items: ["System Design", "DX Tooling", "Cross-team Delivery", "Mentoring"],
  },
];

export const experience: ExperienceItem[] = [
  {
    company: "HackerRank",
    role: "Software Engineer",
    period: "Current",
    impact:
      "Driving product quality and engineering velocity on mission-critical hiring and assessment workflows.",
    highlights: [
      "Ship high-impact features for large-scale candidate evaluation flows.",
      "Focus on reliability, latency, and maintainable frontend architecture.",
      "Collaborate tightly with product and design to accelerate releases.",
    ],
  },
  {
    company: "Xflow",
    role: "Software Engineer & Product Manager",
    period: "Previous",
    impact:
      "Built fintech-focused product experiences for modern international payment operations.",
    highlights: [
      "Implemented scalable UI and backend integrations for payment journeys.",
      "Reduced friction in mission-critical business workflows.",
      "Worked across product, engineering, and operations for faster iteration.",
    ],
  },
  {
    company: "Flipkart & Freshworks",
    role: "Software Engineer",
    period: "Previous",
    impact:
      "Contributed to high-scale consumer and enterprise systems, building practical engineering depth.",
    highlights: [
      "Handled production-grade systems with strong quality and uptime expectations.",
      "Improved internal tooling and product workflows.",
      "Grew execution discipline across large engineering organizations.",
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    name: "Parrot",
    summary:
      "A Slack app that transforms your raw, rushed, or robotic messages into something more human — with improved politeness, clarity, or simplicity.",
    stack: "React, Node.js, Firebase, Cloud Storage",
    blogUrl:
      "https://dev.to/rookiecoder/meet-parrot-the-slack-app-that-talks-like-you-want-to-3hic",
  },
  {
    name: "RecruitRight",
    summary:
      "Career platform concept focused on smarter discovery, profile quality, and recruiter-candidate fit.",
    stack: "React, Fullstack APIs, Product Analytics",
    blogUrl:
      "https://rookiecoderlok.hashnode.dev/revolutionizing-recruitment-an-ai-powered-hackathon-project",
  },
  {
    name: "SkillSnap",
    summary:
      "Developer learning workflow project to capture, structure, and revisit practical engineering knowledge quickly.",
    stack: "TypeScript, Next.js, Structured Content",
    blogUrl:
      "https://rookiecoderlok.hashnode.dev/creating-a-simple-project-with-aws-amplify",
  },
  {
    name: "PDF Puppeteer",
    summary:
      "Fast PDF generation toolkit with dynamic templating and production-safe rendering patterns.",
    stack: "Node.js, Puppeteer, Template Engines",
    blogUrl: "https://rookiecoderlok.hashnode.dev/pdf-with-puppeteer",
  },
];

export const writing: WritingItem[] = [
  {
    title:
      "A Slack app that transforms your raw, rushed, or robotic messages into something more human — with improved politeness, clarity, or simplicity.",
    publication: "Dev Community",
    link: "https://dev.to/rookiecoder/meet-parrot-the-slack-app-that-talks-like-you-want-to-3hic",
  },
  {
    title: "Build your own PDF generator",
    publication: "Hashnode",
    link: "https://rookiecoderlok.hashnode.dev/pdf-with-puppeteer",
  },
  {
    title: "Read all posts on DEV Community",
    publication: "DEV Community",
    link: "https://dev.to/rookiecoder",
  },
];
