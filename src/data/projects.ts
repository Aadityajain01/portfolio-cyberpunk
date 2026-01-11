export interface Project {
  id: string;
  slug: string;
  title: string;
  type: string;
  shortDescription: string;
  description: string;
  vision: string;
  problem: string;
  features: string[];
  techStack: string[];
  status: "Completed" | "In Progress" | "Concept → MVP" | "Academic → Product-ready" | "Active Development" | "Planned";
  futureVision: string;
  architecture: string[];
  challenges: string[];
  learnings: string[];
  currentStatus: string;
  futureImprovements: string[];
  image: string;
}

export const projects: Project[] = [
  {
    id: "1",
    slug: "ums",
    title: "UMS – User Management System",
    type: "Backend-first system",
    shortDescription: "Centralized authentication and user management for any application",
    description:
      "A comprehensive backend service designed to handle authentication, authorization, and user management across multiple applications. Built with scalability and reusability in mind.",
    vision:
      "A reusable auth & user system usable across multiple products. Supports role-based access, communities, memberships, and tokens. Designed as a standalone backend service that can be integrated into any web or mobile application.",
    problem:
      "Every application needs authentication, but building it from scratch is time-consuming and error-prone. Existing solutions are either too complex, expensive, or lack flexibility for custom use cases like community management and multi-tenant systems.",
    features: [
      "JWT-based authentication with refresh token rotation",
      "Role & permission system with hierarchical access control",
      "Community & membership handling for multi-tenant applications",
      "Secure token verification and validation middleware",
      "Scalable REST API architecture with rate limiting",
      "User profile management with customizable fields",
      "Password reset and email verification workflows",
      "Audit logs for security compliance",
    ],
    techStack: [
      "Node.js",
      "Express.js",
      "TypeScript",
      "MongoDB",
      "JWT",
      "Bcrypt",
      "Redis",
      "Docker",
    ],
    status: "In Progress",
    futureVision: "SaaS-ready authentication platform with multi-tenant support, analytics dashboard, and enterprise-grade security features.",
    architecture: [
      "Microservices architecture with auth service as a separate module",
      "Event-driven communication using message queues",
      "MongoDB for user data with sharding support",
      "Redis for session management and caching",
      "API Gateway for request routing and rate limiting",
    ],
    challenges: [
      "Designing a flexible permission system that can accommodate different application requirements",
      "Balancing security with developer experience",
      "Implementing proper token refresh mechanisms without compromising security",
      "Scaling the service to handle high concurrent authentication requests",
    ],
    learnings: [
      "Deep understanding of authentication protocols (OAuth 2.0, JWT)",
      "Importance of security-first design in auth systems",
      "Trade-offs between different authentication strategies",
      "How to design flexible and extensible permission systems",
    ],
    currentStatus:
      "Core authentication features implemented. Working on community management and membership systems. API endpoints secured with proper validation and rate limiting.",
    futureImprovements: [
      "Implement OAuth 2.0 providers (Google, GitHub, etc.)",
      "Add MFA (Multi-Factor Authentication) support",
      "Build admin dashboard for user and permission management",
      "Implement advanced audit logging and compliance features",
      "Create SDKs for easy integration (JavaScript, Python, Go)",
      "Add analytics and usage monitoring",
    ],
    image: "/projects/ums.jpg",
  },
  {
    id: "2",
    slug: "amateur-neetcode",
    title: "Unicode (DSA Practice Platform)",
    type: "Full-stack learning platform",
    shortDescription:
      "Dynamic DSA practice platform with AI-powered question generation",
    description:
      "A platform designed to help beginners practice Data Structures and Algorithms. Instead of storing thousands of questions, it generates MCQs dynamically, creating an infinite practice environment.",
    vision:
      "AI-powered question generation with difficulty-based progression. Persistent question caching using MongoDB. Multi-language programming support for diverse learners.",
    problem:
      "Beginners struggle to find appropriate DSA problems at their skill level. Existing platforms have static question banks that eventually run out or become repetitive. There's a need for adaptive learning that scales with the user.",
    features: [
      "Dynamic MCQ generation using templates and algorithms",
      "Question caching and deduplication for performance",
      "Topic and difficulty-based filtering",
      "Code editor integration for practice problems",
      "Explanation generation for each question",
      "Progress tracking and performance analytics",
      "Spaced repetition for optimal learning",
    ],
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "MongoDB",
      "Express.js",
      "Monaco Editor",
      "Node.js",
    ],
    status: "Concept → MVP",
    futureVision:
      "Personal DSA learning ecosystem with AI mentorship, adaptive difficulty, and interview simulation features.",
    architecture: [
      "Next.js for frontend with server-side rendering",
      "Express.js backend for question generation API",
      "MongoDB for user progress and cached questions",
      "Monaco Editor integration for code writing",
      "AI service integration for question and explanation generation",
    ],
    challenges: [
      "Designing templates that can generate diverse, quality questions",
      "Implementing an effective caching strategy without stale data",
      "Creating meaningful difficulty progression",
      "Generating explanations that are clear and helpful",
      "Performance optimization for real-time question generation",
    ],
    learnings: [
      "Question generation algorithms and template design",
      "Caching strategies for dynamic content",
      "Educational psychology and spaced repetition concepts",
      "Balancing AI generation with quality control",
    ],
    currentStatus:
      "MVP in development. Core question generation working on basic topics. Implementing user progress tracking and caching system.",
    futureImprovements: [
      "Integrate AI models for advanced question generation",
      "Add coding problems with automatic test cases",
      "Implement interview simulation mode with time limits",
      "Build community features for discussion and solutions",
      "Create mobile app for practice on-the-go",
      "Add analytics dashboard to identify weak areas",
    ],
    image: "/projects/neetcode.jpg",
  },
  // {
  //   id: "3",
  //   slug: "hotel-booking",
  //   title: "Hotel & Restaurant Booking Platform",
  //   type: "Full-stack commercial platform",
  //   shortDescription:
  //     "Comprehensive booking system for hotels and restaurants with multi-role support",
  //   description:
  //     "A full-featured marketplace-style booking platform supporting customers, vendors (hotel/restaurant owners), and administrators. Enables real-time booking management with flexible pricing and availability controls.",
  //   vision:
  //     "Scalable marketplace-style booking system with admin control and vendor onboarding. Real-time availability management, dynamic pricing, and comprehensive analytics.",
  //   problem:
  //     "Small and medium-sized hotels and restaurants lack affordable, comprehensive booking solutions. Existing platforms charge high commissions and offer limited customization options for local businesses.",
  //   features: [
  //     "User booking flow with real-time availability",
  //     "Vendor dashboard for managing listings and bookings",
  //     "Admin moderation panel for platform oversight",
  //     "Dynamic pricing and seasonal offers",
  //     "Review and rating system",
  //     "Payment integration with multiple providers",
  //     "Notification system for booking updates",
  //     "Analytics dashboard for vendors",
  //   ],
  //   techStack: [
  //     "Next.js",
  //     "React",
  //     "TypeScript",
  //     "MongoDB",
  //     "Express.js",
  //     "Stripe",
  //     "Socket.io",
  //     "Node.js",
  //   ],
  //   status: "Academic → Product-ready",
  //   futureVision: "Real-world deployable startup MVP with advanced features like AI recommendations and predictive pricing.",
  //   architecture: [
  //     "Next.js frontend with server-side rendering",
  //     "Express.js REST APIs for business logic",
  //     "MongoDB with aggregation pipelines for analytics",
  //     "Socket.io for real-time availability updates",
  //     "Payment gateway integration with Stripe",
  //     "CDN for media storage",
  //   ],
  //   challenges: [
  //     "Managing real-time availability across multiple vendors",
  //     "Designing a flexible pricing system with discounts",
  //     "Implementing secure payment flows with proper error handling",
  //     "Building scalable architecture for vendor growth",
  //     "Handling concurrent bookings and conflict resolution",
  //   ],
  //   learnings: [
  //     "Real-time application design with Socket.io",
  //     "Payment gateway integration and security best practices",
  //     "Multi-tenant architecture considerations",
  //     "How to build vendor-focused admin panels",
  //     "Data modeling for booking systems",
  //   ],
  //   currentStatus:
  //     "Core functionality complete. Tested with sample vendors. Payment integration working. Ready for beta deployment with local businesses.",
  //   futureImprovements: [
  //     "Add AI-powered recommendations based on user preferences",
  //     "Implement predictive pricing based on demand",
  //     "Build mobile apps for customers and vendors",
  //     "Add loyalty program and referral system",
  //     "Integrate with travel booking platforms",
  //     "Implement advanced analytics with ML insights",
  //   ],
  //   image: "/projects/hotel-booking.jpg",
  // },
  {
    id: "4",
    slug: "codelearn",
    title: "CodeLearn Platform",
    type: "Learning platform + Admin CMS",
    shortDescription:
      "Central hub for courses, roadmaps, and practice problems with admin-controlled content",
    description:
      "A comprehensive learning ecosystem for developers. Features course modules, learning roadmaps, practice problems, and an admin dashboard to manage and push content dynamically via APIs.",
    vision:
      "Self-growing learning ecosystem with admin dashboard to push content via APIs. AI-powered project generation for personalized learning paths.",
    problem:
      "Developer learning resources are scattered and outdated. Existing platforms have static content that becomes stale quickly. There's a need for a centralized platform that can evolve with the tech ecosystem.",
    features: [
      "Structured course modules with video and text content",
      "Interactive learning roadmaps for different career paths",
      "Practice problems with automated testing",
      "Progress tracking and completion certificates",
      "Admin panel for content management",
      "API-driven content publishing for scalability",
      "Community features for peer learning",
      "Bookmarking and note-taking capabilities",
    ],
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "MongoDB",
      "Express.js",
      "MDX",
      "Node.js",
    ],
    status: "Planned",
    futureVision:
      "Developer learning platform with AI project generation, adaptive learning paths, and industry-recognized certifications.",
    architecture: [
      "Next.js frontend with MDX for rich content",
      "Express.js backend for content APIs",
      "MongoDB for courses, users, and progress data",
      "MDX editor for admin content creation",
      "Automated testing system for practice problems",
      "Certificate generation system",
    ],
    challenges: [
      "Designing flexible course structures that work across topics",
      "Building an intuitive admin panel for non-technical content creators",
      "Implementing automated testing for diverse programming problems",
      "Creating meaningful progress tracking and assessment",
      "Balancing structured learning with flexibility",
    ],
    learnings: [
      "Content management system design and implementation",
      "MDX for rich, interactive content",
      "Educational content organization principles",
      "Admin dashboard UX design",
      "API design for content management",
    ],
    currentStatus:
      "Platform architecture complete. Basic course modules functional. Admin panel in development. Working on automated testing system for practice problems.",
    futureImprovements: [
      "Integrate AI for personalized learning path generation",
      "Build project generation system based on user goals",
      "Add live coding sessions and instructor features",
      "Implement peer review and feedback system",
      "Create industry partnerships for certification",
      "Build mobile learning app",
      "Add collaborative coding features",
    ],
    image: "/projects/codelearn.jpg",
  },
  {
    id: "5",
    slug: "kirana-store",
    title: "Kirana Store Quick Commerce System",
    type: "Local e-commerce platform",
    shortDescription:
      "Hyperlocal quick-commerce system for local kirana stores",
    description:
      "A localized e-commerce solution designed for traditional kirana (grocery) stores. Enables quick delivery, real-time inventory management, and vendor-first control over products and pricing.",
    vision:
      "Hyperlocal quick-commerce system with real-time order management and vendor-first product control. Digitizing local businesses while preserving their unique value propositions.",
    problem:
      "Traditional kirana stores struggle to compete with quick commerce giants while losing their local customer base. They need affordable digital solutions that respect their business model and customer relationships.",
    features: [
      "Product catalog with categorization",
      "Shopping cart and order management",
      "Real-time inventory tracking",
      "Delivery logistics management",
      "Admin/vendor dashboard for store control",
      "Customer app with order tracking",
      "Multiple payment options (cash, UPI, card)",
      "Loyalty program integration",
    ],
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "MongoDB",
      "Express.js",
      "Socket.io",
      "Node.js",
    ],
    status: "Planned",
    futureVision:
      "Local business digitization platform that empowers kirana stores with modern tools while maintaining their community connection.",
    architecture: [
      "Next.js frontend for customers",
      "Mobile app for delivery personnel",
      "Admin panel for store owners",
      "Express.js backend for order processing",
      "MongoDB for inventory and order data",
      "Socket.io for real-time order updates",
      "SMS and notification integration",
    ],
    challenges: [
      "Building efficient delivery routing for local areas",
      "Managing real-time inventory across multiple stores",
      "Creating affordable pricing for small businesses",
      "Designing intuitive interfaces for non-tech-savvy store owners",
      "Balancing digital convenience with personal service",
    ],
    learnings: [
      "Hyperlocal market dynamics and challenges",
      "Quick commerce operational complexities",
      "Small business digital transformation strategies",
      "Delivery logistics optimization",
      "Building for low-tech user bases",
    ],
    currentStatus:
      "In planning phase. Market research completed. Architecture designed. Seeking pilot partners for MVP development.",
    futureImprovements: [
      "Add AI-powered demand prediction for inventory",
      "Build community features for local recommendations",
      "Integrate with local suppliers for inventory automation",
      "Create subscription model for regular deliveries",
      "Add voice ordering for accessibility",
      "Implement multi-store marketplace",
    ],
    image: "/projects/kirana.jpg",
  },
];

export const getProjectBySlug = (slug: string): Project | undefined => {
  return projects.find((project) => project.slug === slug);
};

export const getFeaturedProjects = (): Project[] => {
  return projects.slice(0, 3);
};
