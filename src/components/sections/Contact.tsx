
import Link from "next/link";
import { FolderKanban } from "lucide-react";
import { siGithub, siUpwork } from "simple-icons";

const email = "bongalonmuhammadmichael@gmail.com";
const phone = "09477298078";
const phoneLink = "+639477298078";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/bongalonmuhammadmichael-png",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/bongalonmuhammadmichael",
  },
  {
    label: "Upwork",
    href: "https://www.upwork.com/freelancers/~014ed0e46288f9250e",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-border bg-background"
    >
      <div className="mx-auto w-full max-w-7xl px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
        {/* Section Introduction */}
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
              Contact / Get in Touch
            </p>

            <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
              Let&apos;s work together.
            </h2>
          </div>

          <div className="max-w-2xl">
            <p className="text-xl leading-9 tracking-tight sm:text-2xl">
              Have an opportunity, a project, or an idea in mind?
              I&apos;d be happy to hear from you.
            </p>

            <p className="mt-6 text-base leading-8 text-muted">
              I&apos;m open to opportunities where I can contribute
              my creative background, design perspective, and
              web development skills while continuing to grow
              professionally.
            </p>

            {/* Email CTA */}
            <a
              href={`mailto:${email}`}
              className="button-primary mt-9 inline-flex items-center gap-3 rounded-full px-7 py-4 text-sm font-medium transition-transform hover:-translate-y-1"
            >
              Send me an email
              <span aria-hidden="true">↗</span>
            </a>

            {/* Contact Details */}
            <div className="mt-16 grid gap-8 border-t border-border pt-8 sm:grid-cols-2">
              <div>
                <p className="text-xs uppercase tracking-widest text-muted">
                  Email
                </p>

                <a
                  href={`mailto:${email}`}
                  className="mt-3 inline-block break-all text-sm font-medium transition-colors hover:text-muted"
                >
                  {email}
                </a>
              </div>

              <div>
                <p className="text-xs uppercase tracking-widest text-muted">
                  Phone
                </p>

                <a
                  href={`tel:${phoneLink}`}
                  className="mt-3 inline-block text-sm font-medium transition-colors hover:text-muted"
                >
                  {phone}
                </a>
              </div>

              <div>
                <p className="text-xs uppercase tracking-widest text-muted">
                  Location
                </p>

                <p className="mt-3 text-sm font-medium">
                  Philippines · Open to international opportunities
                </p>
              </div>
            </div>

            
          {/* Social Links */}
          <div className="mt-10 flex flex-wrap gap-x-7 gap-y-4 border-t border-border pt-7">
            <a
              href={socialLinks[0].href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-accent"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E9A23B] text-white">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                  <path d={siGithub.path} />
                </svg>
              </span>
              GitHub
            </a>

            <a
              href={socialLinks[1].href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-accent"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E9A23B] text-white">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM3.555 20.452h3.564V9H3.555v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </span>
              LinkedIn
            </a>

            <a
              href={socialLinks[2].href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-accent"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E9A23B] text-white">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                  <path d={siUpwork.path} />
                </svg>
              </span>
              Upwork
            </a>

            <Link
              href="/#work"
              className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-accent"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E9A23B] text-white">
                <FolderKanban size={17} strokeWidth={1.8} aria-hidden="true" />
              </span>
              Selected Work
            </Link>
          </div>


          </div>
        </div>
      </div>
    </section>
  );
}
