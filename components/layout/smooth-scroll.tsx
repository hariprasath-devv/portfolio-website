"use client";

import { useReducedMotion } from "framer-motion";
import { ReactLenis } from "lenis/react";

/** Lenis smooth scrolling for the public site (disabled for reduced-motion users). */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;
  return (
    <ReactLenis root options={{ lerp: 0.1, anchors: { offset: -80 }, autoRaf: true }}>
      {children}
    </ReactLenis>
  );
}
