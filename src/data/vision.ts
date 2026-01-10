export interface RoadmapItem {
  id: string;
  title: string;
  description: string;
  timeline: "Now" | "3-6 months" | "6-12 months" | "1-2 years" | "Long-term";
  status: "In Progress" | "Planned" | "Completed" | "Ongoing";
}

export const roadmapItems: RoadmapItem[] = [
  {
    id: "1",
    title: "Complete Core Projects",
    description:
      "Finish MVP versions of all current projects (UMS, NeetCode, Hotel Booking, CodeLearn) and deploy them for real usage.",
    timeline: "3-6 months",
    status: "In Progress",
  },
  {
    id: "2",
    title: "System Design Deep Dive",
    description:
      "Master distributed systems concepts, implement microservices architecture in a project, and learn advanced patterns like event sourcing, CQRS.",
    timeline: "6-12 months",
    status: "In Progress",
  },
  {
    id: "3",
    title: "Contribute to Open Source",
    description:
      "Make meaningful contributions to well-known open-source projects. Focus on libraries and tools I use regularly.",
    timeline: "3-6 months",
    status: "Planned",
  },
  {
    id: "4",
    title: "Cloud & DevOps Skills",
    description:
      "Learn and implement cloud deployment on AWS or GCP. Master CI/CD pipelines, containerization, and infrastructure as code.",
    timeline: "6-12 months",
    status: "Planned",
  },
  {
    id: "5",
    title: "Build a SaaS Product",
    description:
      "Launch a real SaaS product addressing a specific problem. Focus on end-to-end development from idea to production to customers.",
    timeline: "6-12 months",
    status: "Planned",
  },
  {
    id: "6",
    title: "Full-Stack Engineering Role",
    description:
      "Secure a full-stack engineer position at a product-focused company. Work on scalable systems and learn from experienced engineers.",
    timeline: "3-6 months",
    status: "In Progress",
  },
  {
    id: "7",
    title: "Technical Content Creation",
    description:
      "Start writing technical blog posts and tutorials. Share learnings, system design notes, and development reflections.",
    timeline: "Now",
    status: "In Progress",
  },
  {
    id: "8",
    title: "Senior Engineer Path",
    description:
      "Grow into a senior engineer role. Mentor junior developers, lead projects, and contribute to technical strategy and architecture.",
    timeline: "1-2 years",
    status: "Planned",
  },
  {
    id: "9",
    title: "Startup or Product Company",
    description:
      "Either join an early-stage startup as a founding engineer or start a product company. Build something that solves real problems at scale.",
    timeline: "1-2 years",
    status: "Planned",
  },
  {
    id: "10",
    title: "Thought Leadership",
    description:
      "Establish presence in the developer community through talks, writing, and open-source. Share knowledge and inspire other developers.",
    timeline: "Long-term",
    status: "Ongoing",
  },
];

export const currentFocus = [
  {
    title: "Building Scalable Systems",
    description:
      "Focusing on writing clean, maintainable, and scalable code. Learning patterns that work well at scale.",
  },
  {
    title: "Full-Stack Development",
    description:
      "Mastering both frontend and backend development. Understanding how to build complete products, not just features.",
  },
  {
    title: "Real-World Products",
    description:
      "Building products that solve actual problems. Prioritizing user needs over technical complexity.",
  },
  {
    title: "System Thinking",
    description:
      "Developing the ability to think in systems rather than individual features. Understanding trade-offs and architectural decisions.",
  },
];

export const longTermGoals = [
  {
    title: "Become a Principal Engineer",
    description:
      "Reach a level where I can design and lead development of large-scale systems. Influence technical direction and mentor teams.",
  },
  {
    title: "Build Impactful Products",
    description:
      "Create products that genuinely help people and solve important problems. Focus on value over complexity.",
  },
  {
    title: "Contribute to Developer Community",
    description:
      "Share knowledge through writing, speaking, and open-source. Help other developers grow and succeed.",
  },
  {
    title: "Start a Product Company",
    description:
      "Build and grow a product-focused company. Ship products that users love and create a sustainable business.",
  },
];
