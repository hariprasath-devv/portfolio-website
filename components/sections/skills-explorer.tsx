"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState } from "react";
import { SkillLogo } from "@/components/ui/skill-logo";
import { techColor } from "@/components/ui/tech-icon";
import { SKILL_CATEGORIES, type Skill } from "@/lib/types";
import { cn } from "@/lib/utils";

const ALL = "All";
const LEVEL_LABEL = ["", "Learning", "Familiar", "Proficient", "Advanced", "Expert"];

export function SkillsExplorer({ skills }: { skills: Skill[] }) {
  const [filter, setFilter] = useState<string>(ALL);
  const gridRef = useRef<HTMLUListElement>(null);

  const tabs = [ALL, ...SKILL_CATEGORIES.filter((c) => skills.some((s) => s.category === c))];
  const count = (t: string) =>
    t === ALL ? skills.length : skills.filter((s) => s.category === t).length;
  const visible = [...skills]
    .filter((s) => filter === ALL || s.category === filter)
    .sort((a, b) => b.level - a.level || a.order - b.order);

  // One listener drives the spotlight on every tile (Linear-style).
  const onPointerMove = (e: React.PointerEvent) => {
    gridRef.current?.querySelectorAll<HTMLElement>("[data-tile]").forEach((el) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--x", `${e.clientX - r.left}px`);
      el.style.setProperty("--y", `${e.clientY - r.top}px`);
    });
  };

  return (
    <div>
      {/* Segmented filter */}
      <div
        role="tablist"
        aria-label="Filter by discipline"
        className="glass mb-8 inline-flex max-w-full [scrollbar-width:none] gap-1 overflow-x-auto rounded-full p-1.5"
      >
        {tabs.map((t) => {
          const active = filter === t;
          return (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls="skills-grid"
              onClick={() => setFilter(t)}
              className={cn(
                "relative flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm transition-colors md:px-5",
                active ? "text-accent-foreground" : "text-muted hover:text-foreground",
              )}
            >
              {active ? (
                <motion.span
                  layoutId="skills-tab"
                  className="bg-accent absolute inset-0 rounded-full shadow-[0_8px_24px_-10px_var(--accent)]"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  aria-hidden="true"
                />
              ) : null}
              <span className="relative">{t}</span>
              <span
                className={cn(
                  "relative font-mono text-[0.65rem]",
                  active ? "text-accent-foreground/80" : "text-muted/70",
                )}
              >
                {String(count(t)).padStart(2, "0")}
              </span>
            </button>
          );
        })}
      </div>

      {/* Tiles */}
      <motion.ul
        ref={gridRef}
        id="skills-grid"
        role="tabpanel"
        layout
        onPointerMove={onPointerMove}
        className="group/grid grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-4 xl:grid-cols-5"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((skill, i) => (
            <motion.li
              key={skill._id}
              layout
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{
                duration: 0.35,
                delay: Math.min(i * 0.02, 0.2),
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Tile skill={skill} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}

function Tile({ skill }: { skill: Skill }) {
  const color = techColor(skill.logo) ?? "var(--accent)";
  const R = 26;
  const C = 2 * Math.PI * R;
  return (
    <div
      data-tile
      className="group bg-border relative h-full rounded-[1.1rem] p-px transition-transform duration-300 hover:-translate-y-1"
      style={{ "--x": "-999px", "--y": "-999px" } as React.CSSProperties}
    >
      {/* Border spotlight */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/grid:opacity-100"
        style={{
          background:
            "radial-gradient(260px circle at var(--x) var(--y), color-mix(in oklab, var(--accent) 75%, transparent), transparent 60%)",
        }}
        aria-hidden="true"
      />
      <div className="relative flex h-full flex-col gap-5 overflow-hidden rounded-[calc(1.1rem-1px)] bg-[color-mix(in_oklab,var(--bg)_94%,var(--fg))] p-5">
        {/* Surface spotlight */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/grid:opacity-100"
          style={{
            background:
              "radial-gradient(220px circle at var(--x) var(--y), color-mix(in oklab, var(--accent) 12%, transparent), transparent 65%)",
          }}
          aria-hidden="true"
        />

        <div className="relative flex items-start justify-between">
          {/* Logo inside a proficiency ring */}
          <span className="relative grid size-16 place-items-center">
            <svg viewBox="0 0 64 64" className="absolute inset-0 -rotate-90" aria-hidden="true">
              <circle cx="32" cy="32" r={R} fill="none" stroke="var(--border)" strokeWidth="2" />
              <circle
                cx="32"
                cy="32"
                r={R}
                fill="none"
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray={`${(skill.level / 5) * C} ${C}`}
                className="opacity-80 transition-opacity group-hover:opacity-100"
              />
            </svg>
            <span
              className="grid size-11 place-items-center rounded-full transition-transform duration-300 group-hover:scale-110"
              style={{
                background: `radial-gradient(circle, color-mix(in oklab, ${color} 22%, transparent), transparent 70%)`,
              }}
            >
              <SkillLogo skill={skill} className="size-6" />
            </span>
          </span>
          <span className="label text-[0.58rem]">{skill.category}</span>
        </div>

        <div className="relative mt-auto">
          <p className="text-base font-semibold tracking-tight md:text-lg">{skill.name}</p>
          <div className="mt-2 flex items-center justify-between gap-3">
            <span className="text-muted text-xs">{LEVEL_LABEL[skill.level] ?? ""}</span>
            <span
              className="flex flex-1 justify-end gap-1"
              role="img"
              aria-label={`Proficiency ${skill.level} of 5`}
            >
              {Array.from({ length: 5 }, (_, i) => (
                <span
                  key={i}
                  className="h-1 w-4 rounded-full transition-colors"
                  style={{ background: i < skill.level ? color : "var(--border)" }}
                />
              ))}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
