import Link from "next/link";
import { SocialLinks } from "@/components/ui/social-links";
import type { Profile, SiteSettings } from "@/lib/types";
import { FitText } from "@/components/ui/fit-text";
import { BackToTop } from "./back-to-top";

export function Footer({ profile, settings }: { profile: Profile; settings: SiteSettings }) {
  const year = new Date().getFullYear();
  const links = [
    { href: "/projects", label: "Projects" },
    { href: "/resume", label: "Resume" },
    ...(settings.showBlog ? [{ href: "/blog", label: "Blog" }] : []),
    { href: "/#contact", label: "Contact" },
  ];
  return (
    <footer
      className="border-border relative overflow-hidden border-t pt-20 pb-8"
      aria-labelledby="footer-name"
    >
      <div
        className="glow bg-accent -bottom-40 left-1/2 h-80 w-[60rem] -translate-x-1/2"
        aria-hidden="true"
      />
      <div className="container-page relative">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-md space-y-4">
            <p className="label">Let&apos;s build something great</p>
            <a
              href={`mailto:${profile.email}`}
              className="hover:text-accent block text-2xl font-medium underline-offset-8 hover:underline md:text-3xl"
            >
              {profile.email}
            </a>
            <SocialLinks links={profile.socialLinks} />
          </div>
          <nav aria-label="Footer">
            <ul className="text-muted flex flex-wrap gap-x-8 gap-y-3 text-sm">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-foreground">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <BackToTop />
        </div>
        <div className="mt-16 text-center select-none">
          <FitText
            id="footer-name"
            className="text-gradient pb-[0.12em] leading-[0.95] font-semibold tracking-[-0.05em]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {profile.fullName}
          </FitText>
        </div>
        <div className="border-border text-muted mt-8 flex flex-col items-center justify-between gap-2 border-t pt-6 font-mono text-xs sm:flex-row">
          <p>
            {profile.fullName} — {year}
          </p>
          <p>Built with Next.js, Sanity, Framer Motion &amp; Lenis</p>
        </div>
      </div>
    </footer>
  );
}
