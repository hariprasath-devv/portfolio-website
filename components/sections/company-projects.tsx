"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useLenis } from "lenis/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { guessTechKey, TechIcon } from "@/components/ui/tech-icon";
import { useMediaQuery } from "@/hooks/use-media-query";
import type { ExperienceProject } from "@/lib/types";
import { cn } from "@/lib/utils";

const pad = (n: number) => String(n).padStart(2, "0");
/** Vertical scroll distance (in vh) that advances one card. */
const STEP_VH = 50;
/** Minimum pinned offset from the top (clears the navbar), px. */
const MIN_TOP = 88;
const EDGE = "max(1.25rem, calc((100vw - 80rem) / 2 + 2.5rem))";

/**
 * Per-company project carousel.
 * Desktop: the block pins while you scroll; every scroll step slides in the next card.
 * Mobile / short screens / reduced motion: native swipe carousel with snap.
 */
export function CompanyProjects({
  company,
  projects,
  header,
}: {
  company: string;
  projects: ExperienceProject[];
  header: React.ReactNode;
}) {
  const pinnedMode = useMediaQuery(
    "(min-width: 768px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)",
  );
  const count = projects.length;
  if (count > 1 && pinnedMode)
    return <Pinned company={company} projects={projects} header={header} />;
  return <Swipe company={company} projects={projects} header={header} />;
}

/* ------------------------------------------------------------------ pinned (scroll-driven) */

function Pinned({
  company,
  projects,
  header,
}: {
  company: string;
  projects: ExperienceProject[];
  header: React.ReactNode;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [step, setStep] = useState(0);
  /** Pinned block is vertically centred in the viewport (never under the navbar). */
  const [stickTop, setStickTop] = useState(MIN_TOP);
  const lenis = useLenis();
  const count = projects.length;

  // Progress 0→1 while the (content-height) sticky block is pinned below the navbar.
  const { scrollY } = useScroll();
  const update = useCallback(() => {
    const wrap = wrapRef.current;
    const sticky = stickyRef.current;
    if (!wrap || !sticky) return;
    const range = Math.max(1, wrap.offsetHeight - sticky.offsetHeight);
    const p = (stickTop - wrap.getBoundingClientRect().top) / range;
    setActive(Math.min(count - 1, Math.max(0, Math.floor(p * count))));
  }, [count, stickTop]);
  useMotionValueEvent(scrollY, "change", update);
  useEffect(update, [update]);

  // Card step (width + gap) and centred pin offset
  useEffect(() => {
    const measure = () => {
      const cards = trackRef.current?.querySelectorAll<HTMLElement>("[data-card]");
      if (cards && cards.length > 1) setStep(cards[1].offsetLeft - cards[0].offsetLeft);
      const h = stickyRef.current?.offsetHeight ?? 0;
      setStickTop(Math.max(MIN_TOP, Math.round((window.innerHeight - h) / 2 + MIN_TOP / 3)));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const goTo = useCallback(
    (i: number) => {
      const wrap = wrapRef.current;
      if (!wrap) return;
      const index = Math.max(0, Math.min(count - 1, i));
      const range = wrap.offsetHeight - (stickyRef.current?.offsetHeight ?? 0);
      const top =
        wrap.getBoundingClientRect().top +
        window.scrollY +
        ((index + 0.5) / count) * range -
        stickTop;
      if (lenis) lenis.scrollTo(top, { duration: 0.9 });
      else window.scrollTo({ top, behavior: "smooth" });
    },
    [count, lenis, stickTop],
  );

  return (
    <div ref={wrapRef} className="relative">
      <div ref={stickyRef} className="sticky overflow-x-clip" style={{ top: stickTop }}>
        {header}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label={`Projects at ${company}`}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              goTo(active + 1);
            }
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              goTo(active - 1);
            }
          }}
          className="py-5"
          style={{ paddingInline: EDGE }}
        >
          <motion.div
            ref={trackRef}
            className="flex gap-8"
            animate={{ x: -active * step }}
            transition={{ type: "spring", stiffness: 90, damping: 20, mass: 0.9 }}
          >
            {projects.map((p, i) => (
              <Card
                key={`${p.title}-${i}`}
                project={p}
                index={i}
                count={count}
                active={i === active}
                compact
              />
            ))}
          </motion.div>
        </div>
      </div>
      {/* Scroll distance the pinned block travels through (sticky cannot move into padding) */}
      <div aria-hidden="true" style={{ height: `${(count - 1) * STEP_VH}vh` }} />
    </div>
  );
}

/* ------------------------------------------------------------------ swipe (native scroll-snap) */

function Swipe({
  company,
  projects,
  header,
}: {
  company: string;
  projects: ExperienceProject[];
  header: React.ReactNode;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const count = projects.length;
  const cards = () =>
    Array.from(trackRef.current?.querySelectorAll<HTMLElement>("[data-card]") ?? []);

  const goTo = (i: number) => {
    const track = trackRef.current;
    const card = cards()[Math.max(0, Math.min(count - 1, i))];
    if (!track || !card) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({
      left: card.offsetLeft - parseFloat(getComputedStyle(track).paddingLeft),
      behavior: reduce ? "auto" : "smooth",
    });
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const pl = parseFloat(getComputedStyle(track).paddingLeft);
      let best = 0;
      let bestDist = Infinity;
      cards().forEach((c, i) => {
        const d = Math.abs(c.offsetLeft - pl - track.scrollLeft);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      if (track.scrollLeft >= track.scrollWidth - track.clientWidth - 4) best = cards().length - 1;
      setActive(best);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div>
      {header}
      <div
        ref={trackRef}
        role="region"
        aria-roledescription="carousel"
        aria-label={`Projects at ${company}`}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") goTo(active + 1);
          if (e.key === "ArrowLeft") goTo(active - 1);
        }}
        className="relative flex snap-x snap-mandatory [scrollbar-width:none] gap-5 overflow-x-auto py-6 [&::-webkit-scrollbar]:hidden"
        style={{ paddingInline: EDGE, scrollPaddingInline: EDGE }}
      >
        {projects.map((p, i) => (
          <Card key={`${p.title}-${i}`} project={p} index={i} count={count} active={i === active} />
        ))}
        <div className="w-px shrink-0" aria-hidden="true" />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ shared */

function Card({
  project: p,
  index,
  count,
  active,
}: {
  project: ExperienceProject;
  index: number;
  count: number;
  active: boolean;
  compact?: boolean;
}) {
  return (
    <div
      data-card
      role="group"
      aria-roledescription="slide"
      aria-label={`${pad(index + 1)} of ${pad(count)}: ${p.title}`}
      className={cn(
        "relative w-[88vw] shrink-0 snap-start rounded-[1.75rem] p-px transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-[80vw] lg:w-[min(64rem,72vw)]",
        active ? "opacity-100" : "scale-[0.94] opacity-30 blur-[1px]",
      )}
      style={{
        background: active
          ? "linear-gradient(140deg, color-mix(in oklab, var(--accent) 80%, transparent), transparent 32%, transparent 62%, color-mix(in oklab, var(--accent-secondary) 55%, transparent))"
          : "var(--border)",
        boxShadow: "0 40px 80px -40px rgb(0 0 0 / 0.7)",
      }}
    >
      <div className="relative grid h-full overflow-hidden rounded-[calc(1.75rem-1px)] bg-[color-mix(in_oklab,var(--bg)_93%,var(--fg))] lg:grid-cols-[0.95fr_1.05fr]">
        {/* top highlight + corner glows */}
        <span
          className="pointer-events-none absolute inset-x-16 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
          aria-hidden="true"
        />
        <span
          className="bg-accent pointer-events-none absolute -top-40 -left-40 size-80 rounded-full opacity-[0.12] blur-3xl transition-opacity duration-700"
          style={{ opacity: active ? undefined : 0 }}
          aria-hidden="true"
        />
        <span
          className="bg-accent-secondary pointer-events-none absolute -right-32 -bottom-40 size-72 rounded-full opacity-[0.08] blur-3xl"
          aria-hidden="true"
        />

        {/* Left: story + numbers */}
        <div className="border-border relative flex flex-col border-b p-6 md:p-8 lg:border-r lg:border-b-0 lg:p-9">
          <h4 className="text-2xl leading-tight font-semibold tracking-tight md:text-[1.9rem]">
            {p.title}
          </h4>
          {p.description ? (
            <p className="text-muted mt-3 text-sm leading-relaxed md:text-[0.95rem]">
              {p.description}
            </p>
          ) : null}

          {p.metrics.length ? (
            <dl className="mt-6 grid grid-cols-2 gap-3 pt-2 lg:mt-auto">
              {p.metrics.map((m) => (
                <div
                  key={m.label}
                  className="border-border bg-card flex flex-col-reverse gap-1 rounded-2xl border px-4 py-3"
                >
                  <dt className="label text-[0.58rem]">{m.label}</dt>
                  <dd
                    className="text-gradient text-2xl font-semibold md:text-3xl"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>

        {/* Right: contributions + stack */}
        <div className="relative flex flex-col p-6 md:p-8 lg:p-9">
          {p.highlights.length ? (
            <>
              <p className="label mb-2 text-[0.62rem]">Key contributions</p>
              <ol>
                {p.highlights.map((h, i) => (
                  <li
                    key={h}
                    className="border-border/70 flex gap-4 border-b py-2.5 text-sm leading-relaxed last:border-0 md:text-[0.92rem]"
                  >
                    <span className="text-accent mt-0.5 font-mono text-[0.7rem]">{pad(i + 1)}</span>
                    <span className="text-foreground/90">{h}</span>
                  </li>
                ))}
              </ol>
            </>
          ) : null}

          {p.techUsed.length ? (
            <div className="mt-6 pt-2 lg:mt-auto">
              <p className="label mb-3 text-[0.62rem]">Stack</p>
              <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
                {p.techUsed.map((t) => {
                  const key = guessTechKey(t);
                  return (
                    <li
                      key={t}
                      className="border-border bg-card flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium"
                    >
                      {key ? (
                        <TechIcon
                          icon={{ name: t, preset: key, image: null }}
                          className="size-3.5"
                        />
                      ) : (
                        <span className="bg-accent size-1.5 rounded-full" aria-hidden="true" />
                      )}
                      {t}
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
