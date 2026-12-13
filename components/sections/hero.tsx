import { ArrowDownRight, Download, MapPin, Send } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Marquee } from "@/components/ui/marquee";
import { SocialLinks } from "@/components/ui/social-links";
import type { Profile, SiteSettings } from "@/lib/types";
import { HeroBackdrop } from "./hero-backdrop";
import { HeroVisual } from "./hero-visual";
import { RotatingRoles } from "./rotating-roles";

interface Props {
  profile: Profile;
  settings: SiteSettings;
  resumeUrl: string;
  /** Short labels floating around the hero visual (top skills from CMS). */
  chips: string[];
}

export function Hero({ profile, settings, resumeUrl, chips }: Props) {
  const roles = profile.rotatingRoles.length ? profile.rotatingRoles : [profile.role];
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-28"
    >
      <HeroBackdrop
        images={settings.heroBackgrounds}
        interval={settings.heroBackgroundInterval * 1000}
      />
      <div className="glow bg-accent -top-40 -left-40 size-[36rem]" aria-hidden="true" />

      {/* PART 2: replace contents of #hero-visual with the Three.js canvas (when settings.enable3D) */}
      <div
        id="hero-visual"
        data-enable-3d={settings.enable3D}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-full opacity-40 md:w-[60%] md:opacity-100"
      >
        <HeroVisual chips={chips} icons={settings.heroTechIcons} />
      </div>

      <div className="container-page relative flex flex-1 flex-col justify-center pb-16">
        {settings.availableForWork ? (
          <p className="glass mb-8 inline-flex w-fit items-center gap-3 rounded-full px-4 py-2 font-mono text-xs tracking-wide">
            <span className="relative flex size-2.5">
              <span className="animate-pulse-ring absolute inline-flex size-full rounded-full bg-emerald-400" />
              <span className="relative inline-flex size-2.5 rounded-full bg-emerald-400" />
            </span>
            Available for work
          </p>
        ) : null}

        <h1 id="hero-title" className="text-hero max-w-5xl">
          <span className="sr-only">{profile.fullName} — </span>
          <span aria-hidden="true">
            <span className="text-muted block text-[0.42em] font-medium tracking-tight">
              Hi, I&apos;m
            </span>
            <span className="text-gradient">{profile.fullName}</span>
          </span>
        </h1>

        <p className="mt-6 font-[family-name:var(--font-heading)] text-2xl font-medium md:text-4xl">
          <RotatingRoles roles={roles} />
        </p>
        <p className="text-muted mt-6 max-w-xl text-lg md:text-xl">{profile.tagline}</p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Button asChild size="lg">
            <Link href="/#work">
              View Projects <ArrowDownRight />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={resumeUrl} download target="_blank" rel="noopener noreferrer">
              <Download /> Download Resume
            </a>
          </Button>
          <Button asChild size="lg" variant="ghost">
            <Link href="/#contact">
              <Send /> Hire Me
            </Link>
          </Button>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-6">
          <SocialLinks links={profile.socialLinks} />
          <p className="text-muted flex items-center gap-2 font-mono text-xs">
            <MapPin className="size-4" aria-hidden="true" /> {profile.location}
          </p>
        </div>
      </div>

      {/* Role marquee */}
      <div className="border-border bg-background/40 relative border-y py-5 backdrop-blur-md">
        <Marquee duration={35} label="Roles">
          {[...roles, ...roles].map((role, i) => (
            <span
              key={`${role}-${i}`}
              className="text-foreground/80 flex items-center gap-8 pr-8 text-2xl font-semibold tracking-tight whitespace-nowrap md:text-4xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {role}
              <span className="text-accent" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </Marquee>
      </div>

      <a
        href="#about"
        className="text-muted hover:text-foreground absolute right-6 bottom-28 hidden flex-col items-center gap-2 md:flex"
        aria-label="Scroll to About section"
      >
        <span className="flex h-10 w-6 justify-center rounded-full border border-current pt-2">
          <span className="animate-scroll-dot block size-1.5 rounded-full bg-current" />
        </span>
        <span className="label text-[0.65rem]">Scroll</span>
      </a>
    </section>
  );
}
