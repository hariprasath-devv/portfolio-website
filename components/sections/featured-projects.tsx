import { ArrowRight, ArrowUpRight, ExternalLink, Layers } from "lucide-react";
import Link from "next/link";
import { AppImage } from "@/components/ui/app-image";
import { BrowserFrame } from "@/components/ui/browser-frame";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

/** "Selected work": alternating browser-mockup + copy rows. */
export function FeaturedProjects({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null;
  return (
    <section id="work" aria-labelledby="work-title" className="section relative">
      <div className="glow bg-accent top-1/3 -right-40 size-[30rem]" aria-hidden="true" />
      <div className="container-page relative">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="work-title"
            index="04"
            icon="folder"
            eyebrow="Selected work"
            title="Products built for real users."
          />
          <Button asChild variant="outline" className="mb-12 self-start md:mb-16 md:self-auto">
            <Link href="/projects">
              All projects <ArrowRight />
            </Link>
          </Button>
        </div>

        <ol className="flex flex-col gap-[var(--block-gap)]">
          {projects.map((p, i) => {
            const flip = i % 2 === 1;
            return (
              <li
                key={p._id}
                className={cn(
                  "grid items-center gap-10 lg:gap-16",
                  flip
                    ? "lg:grid-cols-[0.8fr_1.2fr] lg:pl-[6%]"
                    : "lg:grid-cols-[1.2fr_0.8fr] lg:pr-[6%]",
                )}
              >
                {/* Mockup */}
                <Reveal className={cn(flip && "lg:order-2")} y={40}>
                  <Link
                    href={`/projects/${p.slug}`}
                    aria-label={`${p.title} case study`}
                    className="block"
                  >
                    <BrowserFrame title={p.title} href={p.liveUrl}>
                      <AppImage
                        image={p.coverImage}
                        fill
                        priority={i === 0}
                        sizes="(min-width: 1024px) 55vw, 100vw"
                        className="object-cover object-top transition-[object-position] duration-[4000ms] ease-in-out group-hover:object-bottom"
                      />
                    </BrowserFrame>
                  </Link>
                </Reveal>

                {/* Copy */}
                <Reveal delay={0.1}>
                  <p className="text-muted font-mono text-xs">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 flex items-center gap-3 text-3xl font-semibold tracking-tight md:text-4xl">
                    <Icon
                      name={p.icon ?? "code"}
                      className="text-accent size-7 shrink-0 md:size-8"
                    />
                    <Link href={`/projects/${p.slug}`} className="hover:text-accent">
                      {p.title}
                    </Link>
                  </h3>
                  <p className="text-muted mt-5 max-w-lg leading-relaxed">{p.shortDescription}</p>

                  {p.techStack.length ? (
                    <ul className="mt-6 flex max-w-lg flex-wrap gap-2" aria-label="Tech stack">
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
                    <Button asChild variant="outline">
                      <Link href={`/projects/${p.slug}`}>
                        Case Study <ArrowUpRight />
                      </Link>
                    </Button>
                    {p.liveUrl ? (
                      <Button asChild variant="ghost">
                        <a href={p.liveUrl} target="_blank" rel="noopener noreferrer">
                          Visit site <ExternalLink />
                        </a>
                      </Button>
                    ) : null}
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
