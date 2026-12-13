import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Service } from "@/lib/types";

export function Services({ services }: { services: Service[] }) {
  if (services.length === 0) return null;
  return (
    <section id="services" aria-labelledby="services-title" className="section">
      <div className="container-page">
        <SectionHeading id="services-title" eyebrow="Services" title="How I can help." />
        <ul className="grid gap-4 md:grid-cols-3">
          {services.map((s, i) => (
            <Reveal
              as="li"
              key={s._id}
              delay={i * 0.08}
              className="group glass relative flex h-full flex-col gap-6 overflow-hidden rounded-[var(--radius)] p-8"
            >
              <div
                className="glow bg-accent -top-20 -right-20 size-48 opacity-0 transition-opacity duration-500 group-hover:opacity-[var(--glow-opacity)]"
                aria-hidden="true"
              />
              <span className="border-border bg-card-strong text-accent grid size-14 place-items-center rounded-2xl border">
                <Icon name={s.icon} className="size-6" />
              </span>
              <span className="label">0{i + 1}</span>
              <h3 className="text-2xl font-semibold">{s.title}</h3>
              <p className="text-muted">{s.description}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
