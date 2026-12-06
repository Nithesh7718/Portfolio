import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/chrome/Navbar";
import { Footer } from "@/components/sections/Footer";
import { CaseStudyView } from "@/components/work/CaseStudyView";
import { FLAGSHIP_PROJECTS } from "@/data/portfolio";
import { getSiteUrl } from "@/lib/site";

export function buildProjectMetadata(slug: string): Metadata {
  const project = FLAGSHIP_PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};
  const siteUrl = getSiteUrl();

  return {
    title: `${project.name} (${project.year}) — Nithesh B S`,
    description: `${project.before} ${project.built}`,
    alternates: {
      canonical: `${siteUrl}${project.route}`,
    },
    openGraph: {
      title: `${project.name} — Case Study | Nithesh B S`,
      description: project.summary,
      url: `${siteUrl}${project.route}`,
      type: "article",
    },
  };
}

export function renderProjectPage(slug: string) {
  const idx = FLAGSHIP_PROJECTS.findIndex((p) => p.slug === slug);
  const project = FLAGSHIP_PROJECTS[idx];
  if (!project) notFound();

  const total = FLAGSHIP_PROJECTS.length;
  const prevProject = FLAGSHIP_PROJECTS[(idx - 1 + total) % total] ?? project;
  const nextProject = FLAGSHIP_PROJECTS[(idx + 1) % total] ?? project;

  return (
    <>
      <Navbar isProjectPage />
      <CaseStudyView
        project={project}
        prevProject={prevProject}
        nextProject={nextProject}
      />
      <Footer />
    </>
  );
}
