import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { AppImage } from "@/components/ui/app-image";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  size = "default",
  priority = false,
}: {
  project: Project;
  size?: "default" | "large";
  priority?: boolean;
}) {
  const large = size === "large";
  return (
    <article className="group glass hover:border-accent/40 relative overflow-hidden rounded-[var(--radius)] transition-colors">
      <div
        className={cn(
          "relative overflow-hidden",
          large ? "aspect-[16/10] md:aspect-[21/10]" : "aspect-[16/10]",
        )}
      >
        <AppImage
          image={project.coverImage}
          fill
          priority={priority}
          sizes={large ? "(min-width: 1280px) 1200px, 100vw" : "(min-width: 768px) 50vw, 100vw"}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="from-background via-background/10 absolute inset-0 bg-gradient-to-t to-transparent" />
        <Badge className="bg-background/70 absolute top-4 left-4 backdrop-blur">
          {project.category}
        </Badge>
      </div>
      <div className={cn("relative flex flex-col gap-4 p-6", large && "md:-mt-28 md:p-10")}>
        <div className="flex items-start justify-between gap-4">
          <h3
            className={cn(
              "font-semibold tracking-tight",
              large ? "text-3xl md:text-5xl" : "text-2xl",
            )}
          >
            <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0">
              {project.title}
            </Link>
          </h3>
          <span className="border-border bg-card group-hover:bg-accent group-hover:text-accent-foreground grid size-12 shrink-0 place-items-center rounded-full border transition-all duration-300 group-hover:rotate-45">
            <ArrowUpRight className="size-5" aria-hidden="true" />
          </span>
        </div>
        <p className={cn("text-muted max-w-2xl", large && "md:text-lg")}>
          {project.shortDescription}
        </p>
        <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
          {project.techStack.slice(0, 6).map((t) => (
            <li key={t}>
              <Badge>{t}</Badge>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
