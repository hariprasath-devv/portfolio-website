import { Briefcase, MapPin } from "lucide-react";
import { AppImage } from "@/components/ui/app-image";
import { Reveal } from "@/components/ui/reveal";
import { RichText } from "@/components/ui/rich-text";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Experience as ExperienceItem, ExperienceProject } from "@/lib/types";
import { formatRange } from "@/lib/utils";
import { CompanyProjects } from "./company-projects";

export function Experience({ experiences }: { experiences: ExperienceItem[] }) {
  if (experiences.length === 0) return null;
  return (
    <section id="experience" aria-labelledby="experience-title" className="section overflow-x-clip">
      <div className="container-page">
        <SectionHeading
          id="experience-title"
          index="03"
          eyebrow="Experience"
          title="Where I've made an impact."
        />
      </div>

      <div className="flex flex-col gap-[var(--block-gap)]">
        {experiences.map((exp) => {
          // Companies without projects still get one card built from their description.
          const projects: ExperienceProject[] = exp.projects.length
            ? exp.projects
            : [
                {
                  title: exp.role,
                  description: "",
                  highlights: [],
                  techUsed: exp.techUsed,
                  metrics: exp.metrics,
                },
              ];
          return (
            <article key={exp._id} aria-labelledby={`company-${exp._id}`}>
              {!exp.projects.length && exp.description.length ? (
                <div className="container-page mb-6">
                  <RichText
                    value={exp.description}
                    className="text-muted max-w-3xl [&_ul]:space-y-2"
                  />
                </div>
              ) : null}

              <CompanyProjects
                company={exp.company}
                projects={projects}
                header={
                  <Reveal className="container-page mb-2 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                      <p className="label text-accent mb-4">
                        {exp.isCurrent ? "Currently at" : exp.employmentType}
                      </p>
                      <div className="flex items-start gap-4 md:gap-5">
                        {exp.companyLogo ? (
                          <AppImage
                            image={exp.companyLogo}
                            width={56}
                            height={56}
                            className="border-border mt-2 size-12 shrink-0 rounded-xl border object-contain md:size-14"
                          />
                        ) : (
                          <Briefcase
                            className="text-accent mt-2 size-9 shrink-0 md:mt-3 md:size-11"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        )}
                        <h3
                          id={`company-${exp._id}`}
                          className="max-w-3xl text-4xl leading-none font-semibold tracking-tight md:text-5xl"
                          style={{ fontFamily: "var(--font-display)" }}
                        >
                          {exp.company}
                        </h3>
                      </div>
                      <p className="text-muted mt-5 font-mono text-sm">
                        <span className="text-foreground">{exp.role}</span> ·{" "}
                        {formatRange(exp.startDate, exp.endDate, exp.isCurrent)}
                      </p>
                      <p className="text-muted mt-2 flex items-center gap-2 font-mono text-xs">
                        <MapPin className="size-3.5" aria-hidden="true" /> {exp.location}
                      </p>
                    </div>

                    {exp.metrics.length ? (
                      <dl className="flex gap-8">
                        {exp.metrics.map((m) => (
                          <div key={m.label} className="flex flex-col-reverse">
                            <dt className="label text-[0.65rem]">{m.label}</dt>
                            <dd
                              className="text-gradient text-3xl font-semibold md:text-4xl"
                              style={{ fontFamily: "var(--font-display)" }}
                            >
                              {m.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    ) : null}
                  </Reveal>
                }
              />
            </article>
          );
        })}
      </div>
    </section>
  );
}
