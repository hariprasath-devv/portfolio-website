import { Marquee } from "@/components/ui/marquee";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SkillLogo } from "@/components/ui/skill-logo";
import type { Skill } from "@/lib/types";
import { SkillsExplorer } from "./skills-explorer";

/** "Tech Stack" section (id stays #skills for nav/anchors). */
export function Skills({ skills }: { skills: Skill[] }) {
  if (skills.length === 0) return null;
  const categories = new Set(skills.map((s) => s.category)).size;
  const stats = [
    { value: skills.length, label: "Technologies" },
    { value: categories, label: "Disciplines" },
    { value: skills.filter((s) => s.level >= 5).length, label: "Expert level" },
  ];

  return (
    <section id="skills" aria-labelledby="skills-title" className="section relative">
      <div className="glow bg-accent-secondary top-1/4 -right-40 size-[32rem]" aria-hidden="true" />
      <div className="glow bg-accent bottom-0 -left-40 size-[28rem]" aria-hidden="true" />

      <div className="container-page relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="skills-title"
            index="02"
            eyebrow="Tech Stack"
            title="My full-stack toolkit."
            description="The languages, frameworks and tools I use to take products from idea to production."
            className="lg:mb-16"
          />
          <Reveal className="mb-12 lg:mb-16">
            <dl className="glass divide-border flex divide-x overflow-hidden rounded-2xl">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="flex flex-col-reverse gap-1 px-6 py-4 md:px-8 md:py-5"
                >
                  <dt className="label text-[0.6rem]">{s.label}</dt>
                  <dd
                    className="text-3xl font-semibold tracking-tight md:text-4xl"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {String(s.value).padStart(2, "0")}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <SkillsExplorer skills={skills} />
      </div>

      {/* Slim logo strip */}
      <div className="border-border mt-[var(--block-gap)] border-y py-6">
        <Marquee duration={50} label="Technologies">
          {skills.map((skill) => (
            <span
              key={skill._id}
              className="text-muted hover:text-foreground mr-12 flex items-center gap-3 text-base font-medium whitespace-nowrap grayscale transition hover:grayscale-0"
            >
              <SkillLogo skill={skill} className="size-6" />
              {skill.name}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
