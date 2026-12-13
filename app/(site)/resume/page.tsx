import { Download, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { SAMPLE_RESUME_URL } from "@/lib/fallback-data";
import { getProfile } from "@/lib/queries";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Resume",
  description: "View and download my resume.",
  alternates: { canonical: "/resume" },
};

export default async function ResumePage() {
  const profile = await getProfile();
  const resumeUrl = profile.resumeUrl || SAMPLE_RESUME_URL;
  return (
    <section className="container-page pt-36 pb-24" aria-labelledby="resume-title">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          id="resume-title"
          eyebrow="Resume"
          title={`${profile.fullName}'s CV.`}
          description={`${profile.role} · ${profile.location}`}
        />
        <div className="mb-12 flex gap-3 md:mb-16">
          <Button asChild>
            <a href={resumeUrl} download target="_blank" rel="noopener noreferrer">
              <Download /> Download PDF
            </a>
          </Button>
          <Button asChild variant="outline">
            <a href={resumeUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink /> Open in new tab
            </a>
          </Button>
        </div>
      </div>
      <div className="glass overflow-hidden rounded-[var(--radius)]">
        <object
          data={`${resumeUrl}#view=FitH`}
          type="application/pdf"
          className="h-[80vh] w-full"
          aria-label={`${profile.fullName} resume PDF`}
        >
          <div className="flex flex-col items-center gap-4 p-12 text-center">
            <p className="text-muted">Your browser can&apos;t display PDFs inline.</p>
            <Button asChild>
              <a href={resumeUrl} download>
                <Download /> Download the resume
              </a>
            </Button>
          </div>
        </object>
      </div>
    </section>
  );
}
