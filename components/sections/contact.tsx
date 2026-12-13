import { Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SocialLinks } from "@/components/ui/social-links";
import type { Profile } from "@/lib/types";
import { ContactForm } from "./contact-form";

export function Contact({ profile }: { profile: Profile }) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section relative">
      <div className="glow bg-accent-secondary top-1/4 -left-40 size-[30rem]" aria-hidden="true" />
      <div className="container-page relative grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <SectionHeading
            id="contact-title"
            eyebrow="Contact"
            title="Let's work together."
            description="Have a project in mind or just want to say hi? My inbox is always open."
          />
          <Reveal className="flex flex-col gap-4">
            <a href={`mailto:${profile.email}`} className="group flex items-center gap-4 text-lg">
              <span className="glass text-accent grid size-12 place-items-center rounded-full">
                <Mail className="size-5" aria-hidden="true" />
              </span>
              <span className="group-hover:text-accent">{profile.email}</span>
            </a>
            {profile.phone ? (
              <a
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
                className="group flex items-center gap-4 text-lg"
              >
                <span className="glass text-accent grid size-12 place-items-center rounded-full">
                  <Phone className="size-5" aria-hidden="true" />
                </span>
                <span className="group-hover:text-accent">{profile.phone}</span>
              </a>
            ) : null}
            <p className="flex items-center gap-4 text-lg">
              <span className="glass text-accent grid size-12 place-items-center rounded-full">
                <MapPin className="size-5" aria-hidden="true" />
              </span>
              {profile.location}
            </p>
            <SocialLinks links={profile.socialLinks} className="mt-4" />
          </Reveal>
        </div>
        <Reveal delay={0.1} className="relative">
          <ContactForm email={profile.email} />
        </Reveal>
      </div>
    </section>
  );
}
