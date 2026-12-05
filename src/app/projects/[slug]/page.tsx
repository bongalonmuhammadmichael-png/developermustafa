import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

type ProjectFeature = {
  title: string;
  description: string;
};

type ProjectDetails = {
  challenge: string;
  solution: string;
  features: ProjectFeature[];
  learning: string;
};

const projectDetails: Record<string, ProjectDetails> = {
  insight: {
    challenge:
      "Business information can become difficult to understand when performance data is scattered across different views. INSIGHT was designed to bring important business metrics into one organized dashboard.",

    solution:
      "I developed a responsive analytics dashboard that presents business performance through clear visualizations, organized data tables, and dedicated management pages.",

    features: [
      {
        title: "Analytics Overview",
        description:
          "A central dashboard featuring key performance indicators, revenue trends, and business insights.",
      },
      {
        title: "Customer Management",
        description:
          "A dedicated interface for viewing, searching, and filtering customer records.",
      },
      {
        title: "Product Management",
        description:
          "Organized product information with category and stock filters.",
      },
      {
        title: "Transaction Management",
        description:
          "A structured transaction table with search, status filters, and detail views.",
      },
      {
        title: "Reports & Analytics",
        description:
          "Visual reports and summaries to make business performance easier to understand.",
      },
      {
        title: "User Settings",
        description:
          "Personalization options for appearance, notifications, and regional preferences.",
      },
    ],

    learning:
      "This project helped me strengthen my skills in building reusable React components, organizing application structure, presenting data with charts, and creating responsive user interfaces.",
  },

  pixora: {
    challenge:
      "Online shopping experiences need to make it easy for customers to discover products, compare options, save favorites, and manage their purchases. PIXORA was created to bring these shopping interactions together in one accessible marketplace.",

    solution:
      "I developed a responsive e-commerce marketplace with product discovery, individual product details, shopping cart and wishlist functionality, and a simulated checkout experience.",

    features: [
      {
        title: "Product Discovery",
        description:
          "A multi-category marketplace interface that helps customers browse and explore available products.",
      },
      {
        title: "Product Details",
        description:
          "Individual product views presenting product information and purchasing options.",
      },
      {
        title: "Shopping Cart",
        description:
          "An interactive cart experience for adding products and reviewing selected items.",
      },
      {
        title: "Wishlist",
        description:
          "A dedicated space for saving favorite products and accessing them later.",
      },
      {
        title: "Simulated Checkout",
        description:
          "A frontend checkout flow that guides users through the purchase experience without processing real payments.",
      },
      {
        title: "Order Confirmation",
        description:
          "A confirmation experience displayed after completing the simulated checkout process.",
      },
    ],

    learning:
      "This project strengthened my understanding of React application architecture, reusable components, state management with Zustand, and building interactive shopping experiences. It also helped me improve how I organize product data and manage cart and wishlist interactions.",
  },

  "business-hub": {
    challenge:
      "Managing business operations can become difficult when team information, project activities, and important business records are spread across different places. BUSINESS HUB was designed to provide a more organized and centralized workspace.",

    solution:
      "I built a business management application using Laravel 13, PHP, and MySQL. Its interface brings together business management concepts such as team organization, project tracking, and activity reporting within one workspace.",

    features: [
      {
        title: "Team Management",
        description:
          "A workspace interface designed to help organize team members and access roles.",
      },
      {
        title: "Project Tracking",
        description:
          "A project management area for keeping track of projects, their progress, and scheduled activities.",
      },
      {
        title: "Reports & Activity",
        description:
          "A centralized view for reviewing business activity and accessing reports.",
      },
      {
        title: "Centralized Workspace",
        description:
          "An organized application experience that brings important business management areas together.",
      },
    ],

    learning:
      "This project gave me practical experience working with Laravel, PHP, and MySQL while developing a business-oriented application. It also helped me understand how to structure a larger application around different management areas and organize its user interface.",
  },

  "library-management-system": {
    challenge:
      "Managing library books becomes difficult when information is not properly organized. Finding book records, maintaining member information, and keeping track of borrowing activities can take additional time without a centralized system.",

    solution:
      "I developed a web-based Library Management System using Laravel 13, Vue 3, Inertia.js, PHP, and MySQL. The application provides a centralized way to manage library information, with separate access levels for administrators and employees.",

    features: [
      {
        title: "Book Management",
        description:
          "An organized area for managing book records and keeping library information accessible.",
      },
      {
        title: "Member Management",
        description:
          "A dedicated management area for maintaining library member records.",
      },
      {
        title: "Borrowing Management",
        description:
          "A borrowing management interface for organizing library borrowing activities.",
      },
      {
        title: "Category & Author Management",
        description:
          "Organized management areas for book categories and author information.",
      },
      {
        title: "Shelf Management",
        description:
          "A dedicated area for organizing shelf information within the library.",
      },
      {
        title: "Role-Based Access",
        description:
          "Separate administrator and employee access to support different responsibilities within the application.",
      },
    ],

    learning:
      "This project strengthened my understanding of full-stack development with Laravel and Vue. I gained practical experience working with relational database structures, application routing, role-based access, and organizing a system around real library management requirements.",
  },
};

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProjectDetails({ params }: PageProps) {
  const { slug } = await params;

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const details = projectDetails[project.slug];

  if (!details) {
    notFound();
  }

  const projectType =
    project.category === "Frontend Development"
      ? "Frontend Application"
      : "Full-Stack Application";

  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-7 sm:px-10 lg:px-16">
        <Link
          href="/"
          className="text-lg font-bold tracking-tight sm:text-xl"
        >
          developermustafa<span className="text-muted">.</span>
        </Link>

        <Link
          href="/#work"
          className="text-sm text-muted transition-colors hover:text-foreground"
        >
          ← Back to work
        </Link>
      </header>

      {/* Project Introduction */}
      <section className="mx-auto w-full max-w-7xl px-6 pb-16 pt-16 sm:px-10 lg:px-16 lg:pt-24">
        <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-muted">
          Case Study / {project.category}
        </p>

        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <h1 className="text-6xl font-semibold tracking-tight sm:text-7xl lg:text-8xl">
              {project.title}
              <span className="text-muted">.</span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-muted sm:text-lg">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#ffffff" }}
              className="rounded-full bg-foreground px-6 py-3 text-sm font-medium transition-transform hover:-translate-y-1"
            >
              View GitHub ↗
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:bg-surface"
              >
                Live Preview ↗
              </a>
            )}
          </div>
        </div>

        {/* Project Information */}
        <div className="mt-16 grid grid-cols-2 gap-8 border-y border-border py-8 sm:grid-cols-3">
          <div>
            <p className="text-xs uppercase tracking-widest text-muted">
              Category
            </p>
            <p className="mt-2 text-sm font-medium">
              {project.category}
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-muted">
              Status
            </p>
            <p className="mt-2 text-sm font-medium">
              {project.status}
            </p>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <p className="text-xs uppercase tracking-widest text-muted">
              Project Type
            </p>
            <p className="mt-2 text-sm font-medium">
              {projectType}
            </p>
          </div>
        </div>
      </section>

      {/* Main Project Screenshot */}
      <section className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-[#202321]">
          <Image
            src={project.image}
            alt={`${project.title} project preview`}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 90vw"
            className="object-cover object-top"
          />
        </div>
      </section>

      {/* Project Story */}
      <section className="mx-auto grid w-full max-w-7xl gap-12 px-6 py-24 sm:px-10 lg:grid-cols-[1fr_2fr] lg:px-16 lg:py-32">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
            01 / The Challenge
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight">
            The problem.
          </h2>
        </div>

        <p className="max-w-3xl text-base leading-8 text-muted sm:text-lg">
          {details.challenge}
        </p>

        <div className="border-t border-border pt-12">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
            02 / The Approach
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight">
            The solution.
          </h2>
        </div>

        <p className="max-w-3xl border-t border-border pt-12 text-base leading-8 text-muted sm:text-lg">
          {details.solution}
        </p>
      </section>

      {/* Key Features */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto w-full max-w-7xl px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
            03 / What I Built
          </p>

          <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
            Key features.
          </h2>

          <div className="mt-14 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {details.features.map((feature, index) => (
              <article key={feature.title}>
                <p className="text-sm text-muted">
                  {String(index + 1).padStart(2, "0")}
                </p>

                <h3 className="mt-4 text-xl font-semibold tracking-tight">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="mx-auto w-full max-w-7xl px-6 py-24 sm:px-10 lg:px-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
              04 / Technology
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight">
              Built with.
            </h2>
          </div>

          <div className="flex flex-wrap content-start gap-3">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-border px-5 py-3 text-sm"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Learning */}
      <section className="border-t border-border">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-6 py-24 sm:px-10 lg:grid-cols-[1fr_2fr] lg:px-16">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
              05 / Reflection
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight">
              What I learned.
            </h2>
          </div>

          <p className="max-w-3xl text-base leading-8 text-muted sm:text-lg">
            {details.learning}
          </p>
        </div>
      </section>

      {/* Closing */}
      <section className="border-t border-border bg-surface">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-20 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-16">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted">
              Have a project in mind?
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Let&apos;s build something meaningful.
            </h2>
          </div>

          <Link
            href="/#contact"
            style={{ color: "#ffffff" }}
            className="w-fit rounded-full bg-foreground px-7 py-4 text-sm font-medium transition-transform hover:-translate-y-1"
          >
            Get in touch ↗
          </Link>
        </div>
      </section>
    </main>
  );
}
