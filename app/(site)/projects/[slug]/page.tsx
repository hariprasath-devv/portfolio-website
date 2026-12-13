import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ParallaxCover } from "@/components/projects/parallax-cover";
import { AppImage } from "@/components/ui/app-image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { RichText } from "@/components/ui/rich-text";
import { SocialIcon } from "@/components/ui/social-icon";
import { getProjectBySlug, getProjects } from "@/lib/queries";
import { formatDate } from "@/lib/utils";

export const revalidate = 3600;

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const data = await getProjectBySlug((await params).slug);
  if (!data) return {};
  const { project } = data;
  return {
    title: project.title,
    description: project.shortDescription,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.shortDescription,
      images: [{ url: project.coverImage.url }],
    },
  };
}

export default async function ProjectPage({ params }: Params) {
  const data = await getProjectBySlug((await params).slug);
  if (!data) notFound();
  const { project, next } = data;
  const caseStudy = [
    { label: "The problem", text: project.problem },
    { label: "The solution", text: project.solution },
    { label: "The results", text: project.results },
  ].filter((c) => c.text);

  return (
    <article className="pt-32 pb-24">
      <div className="container-page">
        <Link
          href="/projects"
          className="label hover:text-foreground mb-8 inline-flex items-center gap-2"
        >
          <ArrowLeft className="size-4" aria-hidden="true" /> All projects
        </Link>
        <Reveal>
          <p className="label mb-4">
            {project.category} · {formatDate(project.publishedAt, { year: "numeric" })}
          </p>
          <h1 className="text-hero max-w-5xl">{project.title}</h1>
          <p className="text-muted mt-6 max-w-2xl text-lg md:text-xl">{project.shortDescription}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {project.liveUrl ? (
              <Button asChild>
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  Visit live site <ExternalLink />
                </a>
              </Button>
            ) : null}
            {project.githubUrl ? (
              <Button asChild variant="outline">
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <SocialIcon platform="github" className="size-4" /> Source code
                </a>
              </Button>
            ) : null}
          </div>
        </Reveal>
      </div>

      <div className="container-page mt-14">
        <ParallaxCover image={project.coverImage} />
      </div>

      <div className="container-page mt-20 grid gap-12 lg:grid-cols-[16rem_1fr]">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="label mb-4">Tech stack</h2>
          <ul className="flex flex-wrap gap-2">
            {project.techStack.map((t) => (
              <li key={t}>
                <Badge>{t}</Badge>
              </li>
            ))}
          </ul>
        </aside>
        <div className="flex flex-col gap-12">
          {caseStudy.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.05}>
              <section className="glass rounded-[var(--radius)] p-6 md:p-10">
                <h2 className="label text-accent mb-4">
                  0{i + 1} — {c.label}
                </h2>
                <p className="text-lg leading-relaxed md:text-xl">{c.text}</p>
              </section>
            </Reveal>
          ))}
          <RichText value={project.body} className="text-muted max-w-3xl text-lg" />
        </div>
      </div>

      {project.gallery.length ? (
        <section className="container-page mt-20" aria-label="Gallery">
          <ul className="grid gap-4 md:grid-cols-2">
            {project.gallery.map((img, i) => (
              <Reveal
                as="li"
                key={`${img.url}-${i}`}
                delay={i * 0.05}
                className={i % 3 === 0 && project.gallery.length > 2 ? "md:col-span-2" : ""}
              >
                <div className="border-border relative aspect-[16/10] overflow-hidden rounded-[var(--radius)] border">
                  <AppImage
                    image={img}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            ))}
          </ul>
        </section>
      ) : null}

      {next && next.slug !== project.slug ? (
        <nav className="container-page mt-28" aria-label="Next project">
          <Link
            href={`/projects/${next.slug}`}
            className="group glass relative block overflow-hidden rounded-[var(--radius)] p-8 md:p-14"
          >
            <AppImage
              image={next.coverImage}
              fill
              sizes="100vw"
              className="object-cover opacity-20 transition-all duration-700 group-hover:scale-105 group-hover:opacity-35"
            />
            <span className="label relative">Next project</span>
            <span className="relative mt-3 flex items-center justify-between gap-6">
              <span className="text-section">{next.title}</span>
              <span className="bg-accent text-accent-foreground grid size-14 shrink-0 place-items-center rounded-full transition-transform group-hover:translate-x-2">
                <ArrowRight className="size-6" aria-hidden="true" />
              </span>
            </span>
          </Link>
        </nav>
      ) : null}
    </article>
  );
}
