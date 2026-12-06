
import Link from "next/link";
import Image from "next/image";
import {
  certifications,
  featuredCertificationTitles,
  type Certification,
} from "@/data/certifications";

const education = [
  {
    qualification: "Bachelor of Multimedia Arts",
    institution: "CIIT College of Arts and Technology",
    period: "2016 - 2020",
    type: "Degree",
  },
  {
    qualification: "Communication Excellence Academic",
    institution: "American Institute for English Proficiency (AIEP)",
    period: "November 2025 - February 2026",
    type: "Academic Program",
  },
];

const featuredCertifications = featuredCertificationTitles
  .map((title) => certifications.find((item) => item.title === title))
  .filter((item): item is Certification => Boolean(item));

export default function Education() {
  return (
    <section id="education" className="border-t border-border bg-background">
      <div className="mx-auto w-full max-w-7xl px-6 py-24 sm:px-10 lg:px-16 lg:py-32">

        {/* Section Heading */}
        <div className="mb-16 grid gap-6 lg:grid-cols-[1fr_2fr]">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
              Education / Development
            </p>

            <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
              Always learning.
            </h2>
          </div>

          <p className="max-w-2xl text-base leading-8 text-muted sm:text-lg">
            My academic background and continuous learning have
            helped me develop a foundation in creative design,
            communication, user experience, and technology.
          </p>
        </div>

        {/* Education */}
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
              01 / Academic Background
            </p>

            <h3 className="mt-4 text-2xl font-semibold tracking-tight">
              Education.
            </h3>
          </div>

          <div className="border-t border-border">
            {education.map((item) => (
              <article
                key={item.qualification}
                className="border-b border-border py-7"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-muted">
                      {item.type}
                    </span>

                    <h4 className="mt-3 text-xl font-semibold tracking-tight">
                      {item.qualification}
                    </h4>

                    <p className="mt-2 text-sm text-muted">
                      {item.institution}
                    </p>
                  </div>

                  <p className="text-sm text-muted sm:text-right">
                    {item.period}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Featured Certifications */}
        <div className="mt-24 grid gap-10 border-t border-border pt-16 lg:grid-cols-[1fr_2fr]">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
              02 / Professional Development
            </p>

            <h3 className="mt-4 text-2xl font-semibold tracking-tight">
              Certifications & Training.
            </h3>

            <p className="mt-4 max-w-xs text-sm leading-7 text-muted">
              Selected courses and certifications that reflect my
              commitment to continuous learning and professional
              development.
            </p>
          </div>

          <div>
            <div className="grid gap-8 sm:grid-cols-2">
              {featuredCertifications.map((item) => {
                const previewImages: Record<string, string> = {
                  "Google UX Design": "/images/certificates/google-ux-design.png",
                  "The Complete 2023 Web Development Bootcamp":
                    "/images/certificates/web-development-bootcamp.png",
                  "One Million Prompters Initiative":
                    "/images/certificates/one-million-prompters.png",
                  "Introduction to Cybersecurity":
                    "/images/certificates/introduction-to-cybersecurity.png",
                };

                return (
                  <article key={item.title} className="group">
                    {/* Certificate Preview */}
                    <a
                      href={item.certificateUrl ?? "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${item.title} certificate`}
                      className="relative block aspect-[4/3] overflow-hidden rounded-xl border border-border bg-surface"
                    >
                      <Image
                        src={previewImages[item.title]}
                        alt={`${item.title} certificate preview`}
                        fill
                        sizes="(max-width: 640px) 100vw, 50vw"
                        className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </a>

                    {/* Certificate Details */}
                    <div className="mt-5">
                      <p className="text-xs uppercase tracking-widest text-muted">
                        {item.date}
                      </p>

                      <h4 className="mt-2 text-lg font-semibold tracking-tight">
                        {item.title}
                      </h4>

                      <p className="mt-2 text-sm leading-6 text-muted">
                        {item.organization}
                      </p>

                      {item.certificateUrl && (
                        <a
                          href={item.certificateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent transition-opacity hover:opacity-70"
                        >
                          View Certificate
                          <span aria-hidden="true">↗</span>
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>


            {/* View All Certifications */}
            <div className="flex justify-start pt-8">
              <Link
                href="/certifications"
                className="inline-flex items-center justify-center rounded-full bg-accent px-7 py-4 text-sm font-medium text-background transition-all duration-300 hover:opacity-85"
              >
                View All Certifications
              </Link>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
