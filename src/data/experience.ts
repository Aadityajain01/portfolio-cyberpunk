export interface Experience {
  id: string;
  type: "Internship" | "Self-Learning" | "Certification" | "Project";
  title: string;
  organization?: string;
  period: string;
  description: string;
  highlights: string[];
}

export const experiences: Experience[] = [
  {
    id: "1",
    type: "Self-Learning",
    title: "Full-Stack Development Journey",
    period: "2022 - Present",
    description:
      "Self-taught developer focused on building scalable systems and real-world products. Started with frontend basics and progressively expanded to backend, databases, and system design.",
    highlights: [
      "Learned HTML, CSS, JavaScript fundamentals",
      "Mastered React and modern frontend development",
      "Built multiple full-stack projects from scratch",
      "Developed understanding of system architecture",
      "Continuous learning through hands-on projects",
    ],
  },
  {
    id: "2",
    type: "Project",
    title: "User Management System (UMS)",
    period: "2024",
    description:
      "Designed and implemented a comprehensive authentication and user management backend service with role-based access control.",
    highlights: [
      "Implemented JWT-based authentication with refresh tokens",
      "Built flexible permission system",
      "Designed scalable REST API architecture",
      "Learned security best practices for auth systems",
    ],
  },
  // {
  //   id: "3",
  //   type: "Project",
  //   title: "Hotel & Restaurant Booking Platform",
  //   period: "2023 - 2024",
  //   description:
  //     "Developed a full-featured booking platform with multi-role support, real-time availability, and payment integration.",
  //   highlights: [
  //     "Built marketplace-style platform with vendor support",
  //     "Implemented real-time availability with Socket.io",
  //     "Integrated payment gateway with proper error handling",
  //     "Designed scalable database schema for bookings",
  //   ],
  // },
  {
    id: "4",
    type: "Project",
    title: "Unicode (DSA Platform)",
    period: "2024",
    description:
      "Creating a dynamic DSA practice platform with AI-powered question generation and adaptive learning features.",
    highlights: [
      "Developed dynamic MCQ generation system",
      "Implemented caching for performance optimization",
      "Building progress tracking and analytics",
      "Focusing on educational UX design",
    ],
  },
  {
    id: "5",
    type: "Project",
    title: "CodeLearn Platform",
    period: "2024",
    description:
      "Building a comprehensive learning platform for developers with course modules, roadmaps, and admin-controlled content management.",
    highlights: [
      "Designing modular course architecture",
      "Building admin panel for content management",
      "Implementing progress tracking system",
      "Creating practice problems with automated testing",
    ],
  },
  {
    id: "6",
    type: "Self-Learning",
    title: "System Design Fundamentals",
    period: "2023 - 2024",
    description:
      "Deep dive into system design principles, scalability patterns, and distributed systems concepts.",
    highlights: [
      "Studied caching strategies and implementations",
      "Learned load balancing and horizontal scaling",
      "Understood microservices vs monolithic architectures",
      "Practiced API design and versioning",
    ],
  },
  {
    id: "7",
    type: "Certification",
    title: "Continuous Learning & Improvement",
    period: "Ongoing",
    description:
      "Actively working on improving skills through courses, documentation, and building diverse projects.",
    highlights: [
      "Following industry best practices and patterns",
      "Contributing to open source (planned)",
      "Writing technical documentation",
      "Building portfolio-worthy projects",
    ],
  },
];

export const getExperienceByType = (type: string): Experience[] => {
  return experiences.filter((exp) => exp.type === type);
};
