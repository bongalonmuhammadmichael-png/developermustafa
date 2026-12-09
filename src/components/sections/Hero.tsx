
import Link from "next/link";

const technologies = [
  { name: "React", position: "left-0 top-1/2 -translate-y-1/2" },
  { name: "Next.js", position: "left-1/2 top-0 -translate-x-1/2" },
  { name: "JavaScript", position: "right-0 top-1/2 -translate-y-1/2" },
  { name: "Laravel", position: "left-1/2 bottom-0 -translate-x-1/2" },
];

function DeveloperVisual() {
  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-[480px]"
      aria-label="Animated web development illustration"
      role="img"
    >
      {/* Background glow */}
      <div className="absolute inset-[20%] rounded-full bg-accent/10 blur-3xl" />

      {/* Static orbital rings */}
      <div className="absolute inset-[8%] rounded-full border border-border/70" />
      <div className="absolute inset-[19%] rounded-full border border-accent/15" />

      {/* Rotating technology orbit */}
      <div className="hero-orbit absolute inset-[8%] rounded-full border border-dashed border-accent/40">
        {technologies.map((tech) => (
          <div
            key={tech.name}
            className={`hero-counterspin absolute ${tech.position}`}
          >
            <span className="rounded-full border border-border bg-background px-4 py-2 text-xs font-medium tracking-wide text-foreground shadow-lg shadow-black/5">
              {tech.name}
            </span>
          </div>
        ))}
      </div>

      {/* Floating code editor */}
      <div className="hero-float absolute left-1/2 top-1/2 w-[76%] max-w-[340px] -translate-x-1/2 -translate-y-1/2">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-background shadow-2xl shadow-black/10">
          {/* Editor header */}
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#E87570]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#E6B85C]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#78B88A]" />
            </div>

            <span className="text-[10px] tracking-wider text-muted">
              developer.tsx
            </span>

            <span className="h-2 w-2 rounded-full bg-accent" />
          </div>

          {/* Animated scanning light */}
          <div
            className="hero-scan-line pointer-events-none absolute left-0 right-0 top-[15%] z-10 h-px bg-accent/70 shadow-[0_0_12px_rgba(218,165,58,0.7)]"
          />

          {/* Code content */}
          <div className="space-y-3 p-5 font-mono text-[11px] leading-relaxed sm:text-xs">
            <p className="text-muted">
              <span className="text-accent">01</span>
              {"  "}import React from &quot;react&quot;;
            </p>

            <p className="text-muted">
              <span className="text-accent">02</span>
              {"  "} 
            </p>

            <p>
              <span className="mr-4 text-accent">03</span>
              <span className="text-[#B58BE0]">function</span>{" "}
              <span className="text-[#D49B48]">Developer</span>() {"{"}
            </p>

            <p className="pl-5">
              <span className="text-muted">04</span>
              {"  "}
              <span className="text-[#B58BE0]">return</span> (
            </p>

            <p className="pl-10 text-muted">
              <span className="text-accent">05</span>
              {"  "}&lt;
              <span className="text-[#78B88A]">CreativeIdeas</span>
            </p>

            <p className="pl-14">
              <span className="text-accent">06</span>
              {"  "}
              <span className="text-[#D49B48]">design</span>=
              <span className="text-[#78B88A]">&quot;thoughtful&quot;</span>
            </p>

            <p className="pl-14">
              <span className="text-accent">07</span>
              {"  "}
              <span className="text-[#D49B48]">technology</span>=
              <span className="text-[#78B88A]">&quot;modern&quot;</span>
            </p>

            <p className="pl-10 text-muted">
              <span className="text-accent">08</span>
              {"  "}/&gt;
            </p>

            <p className="pl-5 text-muted">
              <span className="text-accent">09</span>
              {"  "});
            </p>

            <p>
              <span className="mr-4 text-accent">10</span>
              {"}"}
            </p>

            <div className="mt-5 flex items-center gap-2 border-t border-border pt-4 text-[10px] text-muted">
              <span className="hero-pulse h-1.5 w-1.5 rounded-full bg-accent" />
              Building something meaningful...
            </div>
          </div>
        </div>
      </div>

      {/* Floating decorative elements */}
      <div className="hero-float absolute right-[4%] top-[17%] rounded-xl border border-border bg-background px-3 py-2 shadow-lg [animation-delay:1s]">
        <span className="text-xs font-medium text-accent">{"{ }"}</span>
        <span className="ml-2 text-[10px] text-muted">Clean code</span>
      </div>

      <div className="hero-float absolute bottom-[16%] left-[2%] rounded-xl border border-border bg-background px-3 py-2 shadow-lg [animation-delay:2s]">
        <span className="text-xs text-accent">✳</span>
        <span className="ml-2 text-[10px] text-muted">Creative thinking</span>
      </div>

      {/* Small orbiting accent */}
      <div className="absolute right-[19%] top-[34%] h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_18px_rgba(218,165,58,0.8)]" />
    </div>
  );
}

export default function Hero() {
  return (
    <section className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-8">
        <div className="max-w-4xl">
          {/* Introduction Label */}
          <div className="mb-8 flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-accent" />

            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
              Designer & Web Developer
            </p>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl xl:text-8xl">
            Designing with purpose.
            <br />

            <span className="text-muted">
              Building with technology.
            </span>
          </h1>

          {/* Introduction */}
          <p className="mt-8 max-w-2xl text-base leading-8 text-muted sm:text-lg">
            I combine visual design, user experience, and modern web
            development to create thoughtful digital experiences
            that solve real-world problems.
          </p>

          {/* Action Buttons */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="#work"
              className="button-primary inline-flex items-center rounded-full px-7 py-4 text-sm font-medium transition-transform duration-200 hover:-translate-y-1"
            >
              Explore my work <span aria-hidden="true">↗</span>
            </Link>

            <Link
              href="#about"
              className="rounded-full border border-border px-7 py-4 text-sm font-medium transition-colors duration-200 hover:bg-surface"
            >
              More about me
            </Link>

            <Link
              href="/resume"
              className="rounded-full border border-border px-7 py-4 text-sm font-medium transition-colors duration-200 hover:bg-surface"
            >
              View my CV <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>

        {/* Animated Developer Visual */}
        <div className="w-full">
          <DeveloperVisual />
        </div>
      </div>

      {/* Introduction Footer */}
      <div className="mt-20 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between lg:mt-24">
        <p className="text-xs uppercase tracking-[0.15em] text-muted">
          Based in the Philippines · Open to opportunities
        </p>

        <p className="text-xs text-muted">
          Design / Development / Problem-solving
        </p>
      </div>
    </section>
  );
}
