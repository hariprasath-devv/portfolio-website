"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";
import { ProjectCard } from "./project-card";

const ALL = "All";

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-full border px-4 py-2 text-sm transition-colors",
        active
          ? "border-accent bg-accent text-accent-foreground"
          : "border-border bg-card text-muted hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}

export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const [category, setCategory] = useState(ALL);
  const [tech, setTech] = useState(ALL);

  const categories = useMemo(() => [ALL, ...new Set(projects.map((p) => p.category))], [projects]);
  const techs = useMemo(
    () => [ALL, ...[...new Set(projects.flatMap((p) => p.techStack))].sort()],
    [projects],
  );

  const filtered = projects.filter(
    (p) =>
      (category === ALL || p.category === category) && (tech === ALL || p.techStack.includes(tech)),
  );

  return (
    <div>
      <div className="mb-10 flex flex-col gap-5">
        <fieldset>
          <legend className="label mb-3">Category</legend>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <Chip key={c} active={category === c} onClick={() => setCategory(c)}>
                {c}
              </Chip>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="label mb-3">Technology</legend>
          <div className="flex flex-wrap gap-2">
            {techs.map((t) => (
              <Chip key={t} active={tech === t} onClick={() => setTech(t)}>
                {t}
              </Chip>
            ))}
          </div>
        </fieldset>
      </div>
      <p className="sr-only" aria-live="polite">
        {filtered.length} projects shown
      </p>
      <motion.ul layout className="grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filtered.map((p, i) => (
            <motion.li
              key={p._id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
            >
              <ProjectCard project={p} priority={i < 2} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {filtered.length === 0 ? (
        <p className="text-muted py-20 text-center">No projects match these filters.</p>
      ) : null}
    </div>
  );
}
