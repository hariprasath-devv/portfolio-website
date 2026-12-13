import { VisualEditing } from "next-sanity/visual-editing";
import { draftMode } from "next/headers";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { Preloader } from "@/components/layout/preloader";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { SAMPLE_RESUME_URL } from "@/lib/fallback-data";
import { getProfile, getSiteSettings, getSkills } from "@/lib/queries";
import { safeHex } from "@/lib/utils";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [settings, profile, skills, draft] = await Promise.all([
    getSiteSettings(),
    getProfile(),
    getSkills(),
    draftMode(),
  ]);
  const accent = safeHex(settings.accentColor);
  const secondary = safeHex(settings.secondaryColor);
  const themeCss =
    accent || secondary
      ? `:root,.dark{${accent ? `--accent:${accent};` : ""}${secondary ? `--accent-secondary:${secondary};` : ""}}`
      : null;

  return (
    <SmoothScroll>
      <div className="grain relative min-h-screen overflow-x-clip">
        <Preloader
          name={profile.fullName}
          role={profile.role}
          skills={[...skills]
            .sort((a, b) => (b.level ?? 0) - (a.level ?? 0))
            .slice(0, 3)
            .map((s) => s.name)}
          location={profile.location}
          email={profile.email}
          timezone={profile.timezone || "Asia/Kolkata"}
          available={settings.availableForWork}
        />
        {settings.showPattern ? <div className="site-pattern" aria-hidden="true" /> : null}
        {themeCss ? <style dangerouslySetInnerHTML={{ __html: themeCss }} /> : null}
        <Navbar
          name={profile.fullName}
          resumeUrl={profile.resumeUrl || SAMPLE_RESUME_URL}
          showBlog={settings.showBlog}
          socialLinks={profile.socialLinks}
        />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer profile={profile} settings={settings} />
        {draft.isEnabled ? (
          <>
            <VisualEditing />
            <a
              href="/api/draft-mode/disable"
              className="bg-accent text-accent-foreground fixed bottom-4 left-4 z-[70] rounded-full px-4 py-2 font-mono text-xs"
            >
              Exit preview
            </a>
          </>
        ) : null}
      </div>
    </SmoothScroll>
  );
}
