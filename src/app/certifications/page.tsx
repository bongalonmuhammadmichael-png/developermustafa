
import Image from "next/image";
import Link from "next/link";
import {
  certifications,
  type Certification,
} from "@/data/certifications";

export const metadata = {
  title: "Certifications | Mustafa",
  description:
    "Professional certifications, courses, and continuous learning achievements.",
};


const previewImages: Record<string, string> = {
  "Google UX Design":
    "/images/certificates/google-ux-design.png",

  "Design a User Experience for Social Good & Prepare for Jobs":
    "/images/certificates/google-ux-design-social-good.png",

  "The Complete 2023 Web Development Bootcamp":
    "/images/certificates/web-development-bootcamp.png",

  "One Week Python":
    "/images/certificates/one-week-python.png",

  "Introduction to SQL":
    "/images/certificates/introduction-to-sql.png",

  "Introduction to Cybersecurity":
    "/images/certificates/introduction-to-cybersecurity.png",

  "Cybersecurity":
    "/images/certificates/adbi-cybersecurity.png",

  "One Million Prompters Initiative":
    "/images/certificates/one-million-prompters.png",

  "English for Science, Technology, Engineering and Mathematics (eSTEM)":
    "/images/certificates/tesda-estem.png",

  "English for Business and Entrepreneurship":
    "/images/certificates/tesda-english-business-entrepreneurship.png",

  "SMART Technopreneurship 101":
    "/images/certificates/tesda-smart-technopreneurship-101.png",
};


const groupedCertifications = certifications.reduce<
  Record<string, Certification[]>
>((groups, item) => {
  const year = item.date.slice(-4);

  if (!groups[year]) {
    groups[year] = [];
  }

  groups[year].push(item);

  return groups;
}, {});

const sortedYears = Object.keys(groupedCertifications).sort(
  (a, b) => Number(b) - Number(a)
);

export default function CertificationsPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-7xl px-6 py-20 sm:px-10 lg:px-16 lg:py-28">

        {/* Back Navigation */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
        >
          <span aria-hidden="true">←</span>
          Back to Home
        </Link>

        {/* Page Heading */}
        <header className="mt-16 border-b border-border pb-12">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
            Professional Development
          </p>

          <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">
            Certifications & Training.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">
            A collection of courses, certifications, and learning
            experiences that reflect my commitment to developing
            my skills in design, technology, communication, and
            professional growth.
          </p>

          <p className="mt-8 text-sm text-muted">
            {certifications.length} certifications and learning achievements
          </p>
        </header>

        {/* Certifications by Year */}
        <div className="mt-16 space-y-20">
          {sortedYears.map((year) => (
            <section key={year}>
              <div className="mb-8 flex items-center justify-between border-b border-border pb-5">
                <h2 className="text-3xl font-semibold tracking-tight">
                  {year}
                </h2>

                <span className="text-sm text-muted">
                  {groupedCertifications[year].length}{" "}
                  {groupedCertifications[year].length === 1
                    ? "Certificate"
                    : "Certificates"}
                </span>
              </div>

              <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {groupedCertifications[year].map((item) => {
                  const preview = previewImages[item.title];

                  return (
                    <article key={item.title} className="group">
                      {/* Certificate Preview */}
                      <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl border border-border bg-surface">
                        {preview ? (
                          <Image
                            src={preview}
                            alt={`${item.title} certificate preview`}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        ) : (
                          <div className="flex flex-col items-center gap-3 text-muted">
                            <span className="text-5xl" aria-hidden="true">
                              ◫
                            </span>
                            <span className="text-xs uppercase tracking-[0.2em]">
                              Certificate
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Certificate Information */}
                      <div className="mt-5">
                        <p className="text-xs uppercase tracking-widest text-muted">
                          {item.date}
                        </p>

                        <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight">
                          {item.title}
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-muted">
                          {item.organization}
                        </p>

                        {item.certificateUrl ? (
                          <a
                            href={item.certificateUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent transition-opacity hover:opacity-70"
                          >
                            View Certificate
                            <span aria-hidden="true">↗</span>
                          </a>
                        ) : (
                          <p className="mt-5 text-xs text-muted">
                            Certificate document not currently available.
                          </p>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        {/* Bottom Navigation */}
        <div className="mt-24 border-t border-border pt-10">
          <Link
            href="/"
            className="inline-flex items-center gap-3 rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:bg-surface"
          >
            <span aria-hidden="true">←</span>
            Return to Homepage
          </Link>
        </div>

      </div>
    </main>
  );
}
