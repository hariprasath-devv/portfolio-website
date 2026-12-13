import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";
import { Faq } from "@/components/sections/faq";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { Hero } from "@/components/sections/hero";
import { OwnProjects } from "@/components/sections/own-projects";
import { Services } from "@/components/sections/services";
import { Skills } from "@/components/sections/skills";
import { SAMPLE_RESUME_URL } from "@/lib/fallback-data";
import { getHomeData } from "@/lib/queries";
import { siteUrl } from "@/lib/utils";

export const revalidate = 3600;

export default async function HomePage() {
  const data = await getHomeData();
  const { profile, settings } = data;
  const resumeUrl = profile.resumeUrl || SAMPLE_RESUME_URL;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.fullName,
    jobTitle: profile.role,
    description: profile.shortBio,
    email: `mailto:${profile.email}`,
    url: siteUrl,
    image: profile.profileImage?.url,
    address: { "@type": "PostalAddress", addressLocality: profile.location },
    sameAs: profile.socialLinks.filter((s) => s.platform !== "email").map((s) => s.url),
    knowsAbout: data.skills.map((s) => s.name),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero
        profile={profile}
        settings={settings}
        resumeUrl={resumeUrl}
        chips={[...data.skills]
          .sort((a, b) => b.level - a.level)
          .slice(0, 3)
          .map((s) => s.name)}
      />
      <About profile={profile} skills={data.skills} />
      <Skills skills={data.skills} />
      <Experience experiences={data.experiences} />
      <FeaturedProjects projects={data.featuredProjects} />
      <OwnProjects projects={data.ownProjects} />
      {settings.showServices ? <Services services={data.services} /> : null}
      <Education education={data.education} certifications={data.certifications} />
      {settings.showFaq ? <Faq faqs={data.faqs} /> : null}
      <Contact profile={profile} />
    </>
  );
}
