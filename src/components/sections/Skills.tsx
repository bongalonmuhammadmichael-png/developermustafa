
import {
  siHtml5,
  siCss,
  siJavascript,
  siTypescript,
  siReact,
  siNextdotjs,
  siTailwindcss,
  siPhp,
  siLaravel,
  siNodedotjs,
  siExpress,
  siMysql,
  siMongodb,
  siFigma,
  siGit,
  siGithub,
  siNpm,
} from "simple-icons";

import {
  Code2,
  Server,
  Database,
  Palette,
  Workflow,
  BriefcaseBusiness,
  Globe,
  PanelsTopLeft,
  PenTool,
  Fingerprint,
  LayoutDashboard,
  MessageCircle,
  Lightbulb,
  Users,
  PenLine,
  Clapperboard,
  Headset,
  FileText,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

const skillGroups = [
  {
    number: "01",
    title: "Frontend Development",
    description: "Building responsive and interactive web interfaces.",
    categoryIcon: Code2,
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
    ],
    focus: true,
  },
  {
    number: "02",
    title: "Backend Development",
    description: "Developing application logic and server-side functionality.",
    categoryIcon: Server,
    skills: ["PHP", "Laravel 13", "Node.js", "Express.js", "REST APIs"],
    focus: true,
  },
  {
    number: "03",
    title: "Databases",
    description: "Working with relational and document-based databases.",
    categoryIcon: Database,
    skills: ["MySQL", "SQL", "MongoDB", "Mongoose"],
    focus: true,
  },
  {
    number: "04",
    title: "UI/UX & Visual Design",
    description: "Creating thoughtful, consistent, and user-friendly experiences.",
    categoryIcon: Palette,
    skills: [
      "UI/UX Design",
      "Figma",
      "Graphic Design",
      "Visual Design",
      "Branding",
      "Wireframing",
    ],
    focus: true,
  },
  {
    number: "05",
    title: "Tools & Workflow",
    description: "Tools used for development, collaboration, and creative work.",
    categoryIcon: Workflow,
    skills: ["Git", "GitHub", "VS Code", "npm", "Microsoft Office"],
    focus: false,
  },
  {
    number: "06",
    title: "Professional Skills",
    description: "Skills developed through creative and professional experience.",
    categoryIcon: BriefcaseBusiness,
    skills: [
      "Communication",
      "Problem-solving",
      "Collaboration",
      "Copywriting",
      "Storyboarding",
      "Customer Support",
    ],
    focus: false,
  },
];

const brandIcons: Record<string, { path: string; title: string }> = {
  HTML5: siHtml5,
  CSS3: siCss,
  JavaScript: siJavascript,
  TypeScript: siTypescript,
  "React.js": siReact,
  "Next.js": siNextdotjs,
  "Tailwind CSS": siTailwindcss,
  PHP: siPhp,
  "Laravel 13": siLaravel,
  "Node.js": siNodedotjs,
  "Express.js": siExpress,
  MySQL: siMysql,
  MongoDB: siMongodb,
  Figma: siFigma,
  Git: siGit,
  GitHub: siGithub,
  npm: siNpm,
};

const skillIcons: Record<string, LucideIcon> = {
  "REST APIs": Globe,
  SQL: Database,
  Mongoose: Database,
  "UI/UX Design": PanelsTopLeft,
  "Graphic Design": PenTool,
  "Visual Design": Palette,
  Branding: Fingerprint,
  Wireframing: LayoutDashboard,
  "Microsoft Office": FileText,
  Communication: MessageCircle,
  "Problem-solving": Lightbulb,
  Collaboration: Users,
  Copywriting: PenLine,
  Storyboarding: Clapperboard,
  "Customer Support": Headset,
};

function SkillIcon({ skill }: { skill: string }) {
  const brand = brandIcons[skill];

  if (brand) {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-3.5 w-3.5 shrink-0"
        fill="currentColor"
        role="img"
        aria-label={`${brand.title} logo`}
      >
        <path d={brand.path} />
      </svg>
    );
  }

  const Icon = skillIcons[skill] ?? Sparkles;

  return (
    <Icon
      size={14}
      strokeWidth={1.8}
      className="shrink-0"
      aria-hidden="true"
    />
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-border bg-surface"
    >
      <div className="mx-auto w-full max-w-7xl px-6 py-24 sm:px-10 lg:px-16 lg:py-32">

        {/* Section Heading */}
        <div className="mb-16 grid gap-6 lg:grid-cols-[1fr_2fr]">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
              Capabilities / Technologies
            </p>

            <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
              Skills & expertise.
            </h2>
          </div>

          <p className="max-w-2xl text-base leading-8 text-muted sm:text-lg">
            A combination of creative thinking, design principles,
            and technical skills developed through professional
            experience, continuous learning, and hands-on projects.
          </p>
        </div>

        {/* Skill Categories */}
        <div className="grid gap-x-12 border-t border-border md:grid-cols-2">
          {skillGroups.map((group) => {
            const CategoryIcon = group.categoryIcon;

            return (
              <article
                key={group.number}
                className="border-b border-border py-9"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-muted">
                      {group.number} / Skills
                    </p>

                    <div className="mt-4 flex items-center gap-3">
                      <CategoryIcon
                        size={20}
                        strokeWidth={1.7}
                        className="text-accent"
                        aria-hidden="true"
                      />

                      <h3 className="text-xl font-semibold tracking-tight">
                        {group.title}
                      </h3>
                    </div>
                  </div>

                  {group.focus && (
                    <span className="rounded-full border border-border px-3 py-1.5 text-xs text-muted">
                      Core Focus
                    </span>
                  )}
                </div>

                <p className="mt-3 text-sm leading-7 text-muted">
                  {group.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-2 rounded-full bg-background px-3 py-2 text-xs font-medium text-muted transition-colors hover:text-foreground"
                    >
                      <SkillIcon skill={skill} />
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        {/* Closing Statement */}
        <div className="mt-14 border-t border-border pt-8">
          <p className="max-w-2xl text-sm leading-7 text-muted">
            My approach combines design awareness with practical
            development skills, allowing me to consider both the
            visual experience and technical implementation of
            digital products.
          </p>
        </div>

      </div>
    </section>
  );
}
