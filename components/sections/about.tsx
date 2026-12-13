import { MapPin } from "lucide-react";
import { AppImage } from "@/components/ui/app-image";
import { CountUp } from "@/components/ui/count-up";
import { Reveal } from "@/components/ui/reveal";
import { RichText } from "@/components/ui/rich-text";
import { SectionHeading } from "@/components/ui/section-heading";
import { SkillLogo } from "@/components/ui/skill-logo";
import type { Profile, Skill } from "@/lib/types";
import { JourneyTimeline } from "./journey-timeline";

export function About({ profile, skills }: { profile: Profile; skills: Skill[] }) {
  const coreSkills = [...skills].sort((a, b) => b.level - a.level || a.order - b.order).slice(0, 5);

  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="container-page">
        <SectionHeading
          id="about-title"
          index="01"
          eyebrow="About"
          title="Design-minded engineer."
        />

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Portrait */}
          {profile.profileImage ? (
            <Reveal className="relative">
              <div className="glass relative aspect-[4/5] overflow-hidden rounded-[var(--radius)]">
                <AppImage
                  image={profile.profileImage}
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
                <div className="from-background/70 absolute inset-0 bg-gradient-to-t via-transparent to-transparent" />
              </div>
              <p className="glass absolute bottom-5 left-5 flex items-center gap-2 rounded-full px-4 py-2 text-sm">
                <MapPin className="text-accent size-4" aria-hidden="true" />
                {profile.location}
              </p>
              <div
                className="border-accent/40 absolute -top-4 -right-4 -z-10 size-32 rounded-[var(--radius)] border"
                aria-hidden="true"
              />
            </Reveal>
          ) : null}

          {/* Story + chips + numbers */}
          <div className="flex flex-col gap-8">
            <Reveal delay={0.05}>
              <p className="text-xl leading-relaxed md:text-2xl">{profile.shortBio}</p>
              {profile.longBio.length ? (
                <RichText
                  value={profile.longBio}
                  className="text-muted mt-4 [&_p:last-child]:mb-0"
                />
              ) : null}
            </Reveal>

            {coreSkills.length ? (
              <Reveal delay={0.1}>
                <ul className="flex flex-wrap gap-2" aria-label="Core technologies">
                  {coreSkills.map((s) => (
                    <li
                      key={s._id}
                      className="glass flex items-center gap-2 rounded-full px-4 py-2 text-sm"
                    >
                      <SkillLogo skill={s} className="size-4" />
                      {s.name}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ) : null}

            {profile.aboutStats.length ? (
              <Reveal delay={0.15}>
                <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {profile.aboutStats.map((s) => (
                    <div
                      key={s.label}
                      className="glass flex flex-col-reverse gap-1 rounded-2xl p-5"
                    >
                      <dt className="label text-[0.65rem]">{s.label}</dt>
                      <dd
                        className="text-3xl font-semibold tracking-tight md:text-4xl"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        <CountUp value={s.value} suffix={s.suffix} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            ) : null}
          </div>
        </div>

        {/* Journey timeline */}
        {profile.journey.length ? (
          <div className="mt-[var(--block-gap)]">
            <h3 className="label text-foreground mb-14 text-center">My journey</h3>
            <JourneyTimeline items={profile.journey} />
          </div>
        ) : null}
      </div>
    </section>
  );
}
