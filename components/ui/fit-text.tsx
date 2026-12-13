"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Single-line text that scales its font-size to exactly fill the parent's width.
 * Re-fits on resize and once web fonts (Clash Display) finish loading.
 */
export function FitText({
  children,
  className,
  style,
  id,
  max = 400,
}: {
  children: string;
  className?: string;
  style?: React.CSSProperties;
  id?: string;
  /** Upper bound in px. */
  max?: number;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const [size, setSize] = useState<number | null>(null);

  useEffect(() => {
    const box = boxRef.current;
    const text = textRef.current;
    if (!box || !text) return;
    const fit = () => {
      text.style.fontSize = "100px";
      const ratio = box.clientWidth / text.scrollWidth;
      setSize(Math.min(max, Math.floor(100 * ratio * 0.995)));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    void document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, [children, max]);

  return (
    <div ref={boxRef} className="w-full">
      <span
        ref={textRef}
        id={id}
        className={cn("inline-block whitespace-nowrap", className)}
        // Before measuring, use a vw estimate so there is no layout jump on most screens.
        style={{ ...style, fontSize: size ? `${size}px` : "min(14vw, 13rem)" }}
      >
        {children}
      </span>
    </div>
  );
}
