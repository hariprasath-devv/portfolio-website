"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { AppImage } from "@/components/ui/app-image";
import type { ImageData } from "@/lib/types";

/** Cross-fading, slowly zooming background images, heavily dimmed for legibility. */
export function HeroBackdrop({
  images,
  interval = 2000,
}: {
  images: ImageData[];
  interval?: number;
}) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (images.length < 2 || reduce) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % images.length), interval);
    return () => clearInterval(t);
  }, [images.length, interval, reduce]);

  if (images.length === 0) return null;
  const image = images[index];

  return (
    <div className="absolute inset-0 -z-20 overflow-hidden" aria-hidden="true">
      <AnimatePresence initial={false}>
        <motion.div
          key={image.url}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: Math.min(1.8, interval / 1000), ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <AppImage
            image={image}
            alt=""
            fill
            priority={index === 0}
            sizes="100vw"
            className="animate-kenburns object-cover"
            style={{ animationDuration: `${interval / 1000 + 3}s` }}
          />
        </motion.div>
      </AnimatePresence>
      {/* Dimming + vignette so text always passes contrast */}
      <div className="bg-background/60 absolute inset-0" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,transparent_0%,var(--bg)_75%)]" />
      <div className="from-background absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t to-transparent" />
    </div>
  );
}
