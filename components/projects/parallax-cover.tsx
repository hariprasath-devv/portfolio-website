"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { AppImage } from "@/components/ui/app-image";
import type { ImageData } from "@/lib/types";

export function ParallaxCover({ image }: { image: ImageData }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "30%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, reduce ? 1.05 : 1.2]);

  return (
    <div
      ref={ref}
      className="border-border relative h-[55vh] overflow-hidden rounded-[var(--radius)] border md:h-[80vh]"
    >
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <AppImage image={image} fill priority sizes="100vw" className="object-cover" />
      </motion.div>
      <div className="from-background/80 absolute inset-0 bg-gradient-to-t to-transparent" />
    </div>
  );
}
