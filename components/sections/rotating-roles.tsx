"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

export function RotatingRoles({ roles }: { roles: string[] }) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (roles.length < 2 || reduce) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % roles.length), 2600);
    return () => clearInterval(t);
  }, [roles.length, reduce]);

  if (roles.length === 0) return null;
  return (
    <span
      className="relative inline-flex h-[1.3em] overflow-hidden align-bottom"
      aria-live="polite"
    >
      <span className="sr-only">{roles.join(", ")}</span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={roles[index]}
          aria-hidden="true"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="text-accent block"
        >
          {roles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
