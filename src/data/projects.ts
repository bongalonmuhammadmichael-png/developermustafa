export type Project = {
  title: string;
  slug: string;
  image: string;
  category: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string | null;
  featured: boolean;
  status: "Completed" | "In Progress";
};

export const projects: Project[] = [
  {
    title: "INSIGHT",
    slug: "insight",
    image: "/images/projects/insight-dashboard.png",
    category: "Frontend Development",
    description:
      "A modern analytics dashboard designed to present business performance through revenue insights, customer analytics, product performance, and transaction management.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Recharts",
    ],
    githubUrl:
      "https://github.com/bongalonmuhammadmichael-png/insight-analytics-dashboard",
    liveUrl: null,
    featured: true,
    status: "Completed",
  },
  {
    title: "PIXORA",
    slug: "pixora",
    image: "/images/projects/pixora-marketplace.webp",
    category: "Frontend Development",
    description:
      "A modern multi-category e-commerce marketplace featuring product discovery, product details, shopping cart, wishlist, interactive checkout, and order confirmation.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Zustand",
      "Lucide React",
    ],
    githubUrl:
      "https://github.com/bongalonmuhammadmichael-png/pixora",
    liveUrl: null,
    featured: true,
    status: "Completed",
  },
  {
    title: "BUSINESS HUB",
    slug: "business-hub",
    image: "/images/projects/business-hub.webp",
    category: "Full-Stack Development",
    description:
      "A full-stack business management system built with Laravel 13, designed to help organize business operations, manage teams, track projects, and keep important business information in one centralized workspace.",
    technologies: [
      "Laravel 13",
      "PHP",
      "MySQL",
    ],
    githubUrl:
      "https://github.com/bongalonmuhammadmichael-png/business-hub",
    liveUrl: null,
    featured: true,
    status: "Completed",
  },
];
