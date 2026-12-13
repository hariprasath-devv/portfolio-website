import type { Metadata } from "next";
import { ProjectsExplorer } from "@/components/projects/projects-explorer";
import { SectionHeading } from "@/components/ui/section-heading";
import { getProjects } from "@/lib/queries";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected projects and case studies.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <section className="container-page pt-36 pb-24" aria-labelledby="projects-title">
      <SectionHeading
        id="projects-title"
        eyebrow={`${projects.length} projects`}
        title="All work."
        description="Filter by category or technology to explore products, experiments and open-source work."
      />
      <ProjectsExplorer projects={projects} />
    </section>
  );
}
