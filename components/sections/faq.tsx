"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Faq as FaqItem } from "@/lib/types";
import { cn } from "@/lib/utils";

export function Faq({ faqs }: { faqs: FaqItem[] }) {
  const [open, setOpen] = useState<string | null>(faqs[0]?._id ?? null);
  if (faqs.length === 0) return null;

  return (
    <section id="faq" aria-labelledby="faq-title" className="section">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading
          id="faq-title"
          eyebrow="FAQ"
          title="Questions, answered."
          description="Can't find what you're looking for? Send me a message below."
        />
        <ul className="flex flex-col gap-3">
          {faqs.map((f, i) => {
            const isOpen = open === f._id;
            return (
              <li
                key={f._id}
                className={cn(
                  "glass overflow-hidden rounded-2xl transition-colors",
                  isOpen && "border-accent/40",
                )}
              >
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${f._id}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${f._id}`}
                    onClick={() => setOpen(isOpen ? null : f._id)}
                    className="flex w-full items-center gap-4 px-6 py-5 text-left md:text-lg"
                  >
                    <span className="text-accent font-mono text-xs">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 font-medium">{f.question}</span>
                    <Plus
                      className={cn(
                        "size-5 shrink-0 transition-transform duration-300",
                        isOpen && "text-accent rotate-45",
                      )}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={`faq-a-${f._id}`}
                      role="region"
                      aria-labelledby={`faq-q-${f._id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="text-muted px-6 pb-6 pl-14">{f.answer}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
