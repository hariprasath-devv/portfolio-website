"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { Icon } from "@/components/ui/icon";
import type { Milestone } from "@/lib/types";
import { cn } from "@/lib/utils";

/** Vertical, alternating timeline with a centre line that fills as you scroll. */
export function JourneyTimeline({ items }: { items: Milestone[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <ol ref={ref} className="relative">
      {/* Track + animated fill (left on mobile, centred on md+) */}
      <span
        className="bg-border absolute top-2 bottom-2 left-5 w-px md:left-1/2 md:-translate-x-1/2"
        aria-hidden="true"
      />
      <motion.span
        style={{ scaleY: progress }}
        className="from-accent via-accent to-accent-secondary absolute top-2 bottom-2 left-5 w-px origin-top bg-gradient-to-b shadow-[0_0_12px_var(--accent)] md:left-1/2 md:-translate-x-1/2"
        aria-hidden="true"
      />

      {items.map((m, i) => {
        const left = i % 2 === 0;
        return (
          <li
            key={`${m.year}-${i}`}
            className="relative grid pb-16 last:pb-0 md:grid-cols-2 md:gap-24 md:pb-24"
          >
            {/* Node */}
            <motion.span
              initial={{ scale: 0.6, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: "-30% 0px -30% 0px" }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="border-accent/60 bg-background text-accent absolute top-0 left-5 z-10 grid size-10 -translate-x-1/2 place-items-center rounded-full border shadow-[0_0_0_6px_var(--bg),0_0_24px_-4px_var(--accent)] md:left-1/2"
              aria-hidden="true"
            >
              <Icon name={m.icon ?? "flag"} className="size-4" />
            </motion.span>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: left ? -32 : 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "pl-16 md:pl-0",
                left ? "md:col-start-1 md:text-right" : "md:col-start-2 md:mt-24",
              )}
            >
              <p className="text-accent font-mono text-sm tracking-wider">{m.year}</p>
              <h4 className="mt-3 text-xl font-semibold md:text-2xl">{m.title}</h4>
              {m.description ? (
                <p className={cn("text-muted mt-3 max-w-md", left && "md:ml-auto")}>
                  {m.description}
                </p>
              ) : null}
            </motion.div>
          </li>
        );
      })}
    </ol>
  );
}
