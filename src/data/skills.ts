export interface Skill {
  name: string;
  icon: string;
  category: string;
  confidence: "Expert" | "Advanced" | "Proficient" | "Learning";
}

export const skillCategories = [
  "Frontend",
  "Backend",
  "Databases",
  "System Design",
  "Tools & DevOps",
] as const;

export const skills: Skill[] = [
  // Frontend
  {
    name: "React",
    icon: "⚛️",
    category: "Frontend",
    confidence: "Expert",
  },
  {
    name: "Next.js",
    icon: "▲",
    category: "Frontend",
    confidence: "Advanced",
  },
  {
    name: "TypeScript",
    icon: "📘",
    category: "Frontend",
    confidence: "Advanced",
  },
  {
    name: "Tailwind CSS",
    icon: "🎨",
    category: "Frontend",
    confidence: "Advanced",
  },
  {
    name: "Framer Motion",
    icon: "✨",
    category: "Frontend",
    confidence: "Proficient",
  },
  {
    name: "JavaScript",
    icon: "💛",
    category: "Frontend",
    confidence: "Expert",
  },
  {
    name: "HTML/CSS",
    icon: "🌐",
    category: "Frontend",
    confidence: "Expert",
  },
  {
    name: "React Query",
    icon: "🔍",
    category: "Frontend",
    confidence: "Proficient",
  },
  {
    name: "Zustand",
    icon: "📦",
    category: "Frontend",
    confidence: "Proficient",
  },

  // Backend
  {
    name: "Node.js",
    icon: "💚",
    category: "Backend",
    confidence: "Advanced",
  },
  {
    name: "Express.js",
    icon: "🚂",
    category: "Backend",
    confidence: "Advanced",
  },
  {
    name: "REST APIs",
    icon: "🔗",
    category: "Backend",
    confidence: "Expert",
  },
  {
    name: "GraphQL",
    icon: "◈",
    category: "Backend",
    confidence: "Learning",
  },
  {
    name: "Authentication",
    icon: "🔐",
    category: "Backend",
    confidence: "Advanced",
  },
  {
    name: "JWT",
    icon: "🎫",
    category: "Backend",
    confidence: "Advanced",
  },
  {
    name: "WebSocket",
    icon: "🔌",
    category: "Backend",
    confidence: "Proficient",
  },

  // Databases
  {
    name: "MongoDB",
    icon: "🍃",
    category: "Databases",
    confidence: "Advanced",
  },
  {
    name: "Prisma",
    icon: "◇",
    category: "Databases",
    confidence: "Proficient",
  },
  {
    name: "SQL",
    icon: "🗃️",
    category: "Databases",
    confidence: "Proficient",
  },
  {
    name: "Redis",
    icon: "⚡",
    category: "Databases",
    confidence: "Learning",
  },

  // System Design
  {
    name: "Microservices",
    icon: "🔀",
    category: "System Design",
    confidence: "Proficient",
  },
  {
    name: "API Design",
    icon: "📝",
    category: "System Design",
    confidence: "Advanced",
  },
  {
    name: "Scalability",
    icon: "📈",
    category: "System Design",
    confidence: "Proficient",
  },
  {
    name: "Caching",
    icon: "💾",
    category: "System Design",
    confidence: "Proficient",
  },
  {
    name: "Load Balancing",
    icon: "⚖️",
    category: "System Design",
    confidence: "Learning",
  },

  // Tools & DevOps
  {
    name: "Git",
    icon: "📂",
    category: "Tools & DevOps",
    confidence: "Expert",
  },
  {
    name: "Docker",
    icon: "🐳",
    category: "Tools & DevOps",
    confidence: "Proficient",
  },
  {
    name: "CI/CD",
    icon: "🔄",
    category: "Tools & DevOps",
    confidence: "Learning",
  },
  {
    name: "Linux",
    icon: "🐧",
    category: "Tools & DevOps",
    confidence: "Proficient",
  },
  {
    name: "Postman",
    icon: "📮",
    category: "Tools & DevOps",
    confidence: "Advanced",
  },
  {
    name: "VS Code",
    icon: "💻",
    category: "Tools & DevOps",
    confidence: "Expert",
  },
];

export const getSkillsByCategory = (category: string): Skill[] => {
  return skills.filter((skill) => skill.category === category);
};
