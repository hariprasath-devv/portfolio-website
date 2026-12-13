import { ArrowUpRight, CircleCheck, ExternalLink, Layers } from "lucide-react";
import Link from "next/link";
import { AppImage } from "@/components/ui/app-image";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { BrowserFrame } from "@/components/ui/browser-frame";
import { SocialIcon } from "@/components/ui/social-icon";
import type { Project } from "@/lib/types";

export function OwnProjects({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null;
  return (
    <section id="own-projects" aria-labelledby="own-projects-title" className="section relative">
      <div className="glow bg-accent top-1/4 -left-40 size-[30rem]" aria-hidden="true" />
      <div className="container-page relative">
        <SectionHeading
          id="own-projects-title"
          index="05"
          eyebrow="Own projects"
          title="Built for fun & learning."
          description="Side projects where I explore new ideas, tools and patterns end-to-end."
        />

        <ul className="flex flex-col gap-[var(--block-gap)]">
          {projects.map((p, i) => (
            <li
              key={p._id}
              className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16"
            >
              {/* Copy */}
              <Reveal>
                <h3 className="flex items-center gap-3 text-2xl font-semibold tracking-tight md:text-3xl">
                  <Icon
                    name={p.icon ?? "code"}
                    className="text-accent-secondary size-6 shrink-0 md:size-7"
                  />
                  <Link href={`/projects/${p.slug}`} className="hover:text-accent">
                    {p.title}
                  </Link>
                </h3>
                {p.tagline ? <p className="text-muted mt-2">{p.tagline}</p> : null}
                <p className="text-muted mt-5 max-w-xl leading-relaxed">{p.shortDescription}</p>

                {p.highlights.length ? (
                  <ul className="mt-6 flex flex-col gap-3">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-[0.95rem] leading-relaxed">
                        <CircleCheck
                          className="text-accent-secondary mt-1 size-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {p.techStack.length ? (
                  <ul className="mt-7 flex flex-wrap gap-2" aria-label="Tech stack">
                    {p.techStack.map((t) => (
                      <li
                        key={t}
                        className="border-border bg-card text-foreground/80 flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-xs"
                      >
                        <Layers className="text-muted size-3.5" aria-hidden="true" />
                        {t}
                      </li>
                    ))}
                  </ul>
                ) : null}

                <div className="mt-8 flex flex-wrap gap-3">
                  {p.liveUrl ? (
                    <Button asChild size="sm">
                      <a href={p.liveUrl} target="_blank" rel="noopener noreferrer">
                        Visit site <ExternalLink />
                      </a>
                    </Button>
                  ) : null}
                  {p.githubUrl ? (
                    <Button asChild size="sm" variant="outline">
                      <a href={p.githubUrl} target="_blank" rel="noopener noreferrer">
                        <SocialIcon platform="github" className="size-4" /> Code
                      </a>
                    </Button>
                  ) : null}
                  <Button asChild size="sm" variant="ghost">
                    <Link href={`/projects/${p.slug}`}>
                      Details <ArrowUpRight />
                    </Link>
                  </Button>
                </div>
              </Reveal>

              {/* Browser mockup */}
              <Reveal delay={0.1}>
                <BrowserFrame title={p.title} href={p.liveUrl}>
                  {p.coverImage?.url ? (
                    <AppImage
                      image={p.coverImage}
                      fill
                      priority={i === 0}
                      sizes="(min-width: 1024px) 45vw, 100vw"
                      className="object-cover object-top transition-[object-position] duration-[4000ms] ease-in-out group-hover:object-bottom"
                    />
                  ) : (
                    <div className="bg-card-strong grid size-full place-items-center">
                      <Icon name={p.icon ?? "code"} className="text-muted size-14" />
                    </div>
                  )}
                </BrowserFrame>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
