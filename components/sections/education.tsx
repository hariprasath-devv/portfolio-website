import { Award, ExternalLink, GraduationCap } from "lucide-react";
import { AppImage } from "@/components/ui/app-image";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Certification, Education as EducationItem } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export function Education({
  education,
  certifications,
}: {
  education: EducationItem[];
  certifications: Certification[];
}) {
  if (education.length === 0 && certifications.length === 0) return null;
  return (
    <section id="education" aria-labelledby="education-title" className="section">
      <div className="container-page">
        <SectionHeading
          id="education-title"
          eyebrow="Education & Certifications"
          title="Always learning."
        />
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="label text-foreground mb-6 flex items-center gap-2">
              <GraduationCap className="text-accent size-4" aria-hidden="true" /> Education
            </h3>
            <ul className="flex flex-col gap-4">
              {education.map((e, i) => (
                <Reveal
                  as="li"
                  key={e._id}
                  delay={i * 0.06}
                  className="glass rounded-[var(--radius)] p-6"
                >
                  <p className="label">
                    {e.startYear} — {e.endYear ?? "Present"}
                  </p>
                  <p className="mt-2 text-xl font-semibold">
                    {e.degree}
                    {e.field ? `, ${e.field}` : ""}
                  </p>
                  <p className="text-muted">{e.institution}</p>
                  {e.grade ? <p className="text-accent mt-2 font-mono text-sm">{e.grade}</p> : null}
                  {e.description ? (
                    <p className="text-muted mt-3 text-sm">{e.description}</p>
                  ) : null}
                </Reveal>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="label text-foreground mb-6 flex items-center gap-2">
              <Award className="text-accent-secondary size-4" aria-hidden="true" /> Certifications
            </h3>
            <ul className="flex flex-col gap-4">
              {certifications.map((c, i) => (
                <Reveal
                  as="li"
                  key={c._id}
                  delay={i * 0.06}
                  className="glass flex items-center gap-5 rounded-[var(--radius)] p-6"
                >
                  {c.badgeImage ? (
                    <AppImage
                      image={c.badgeImage}
                      width={56}
                      height={56}
                      className="size-14 rounded-xl object-contain"
                    />
                  ) : (
                    <span className="border-border bg-card-strong grid size-14 shrink-0 place-items-center rounded-xl border">
                      <Award className="text-accent-secondary size-6" aria-hidden="true" />
                    </span>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{c.name}</p>
                    <p className="text-muted text-sm">
                      {c.issuer} · {formatDate(c.date)}
                    </p>
                  </div>
                  {c.credentialUrl ? (
                    <a
                      href={c.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted hover:bg-card-strong hover:text-foreground grid size-10 shrink-0 place-items-center rounded-full"
                      aria-label={`View credential: ${c.name}`}
                    >
                      <ExternalLink className="size-4" aria-hidden="true" />
                    </a>
                  ) : null}
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
