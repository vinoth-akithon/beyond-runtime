import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/projects";
import { absoluteUrl } from "@/lib/site";
import { ProjectCard } from "../components/ProjectCard";
import { SectionHeading } from "../components/SectionHeading";

export const metadata: Metadata = {
  title: "Projects & Experiments",
  description: "A structured home for engineering projects, AI experiments, prototypes, and technical explorations.",
  ...(absoluteUrl("/projects") ? { alternates: { canonical: absoluteUrl("/projects") } } : {}),
};

export default function ProjectsPage() {
  return (
    <>
      <section className="page-hero page-hero--projects">
        <div className="page-frame page-hero__inner">
          <div className="page-hero__copy">
            <div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><span>Projects</span></div>
            <span className="eyebrow"><span className="eyebrow__dash" />THE BUILD LOG</span>
            <h1>Ideas become<br /><em>something real.</em></h1>
            <p>Prototypes, systems, and questions explored through implementation. The work matters—and so does the reasoning behind it.</p>
          </div>
          <div className="page-hero__aside page-hero__aside--diagram" aria-hidden="true">
            <div className="diagram-grid"><span className="diagram-node diagram-node--one" /><span className="diagram-node diagram-node--two" /><span className="diagram-node diagram-node--three" /><span className="diagram-node diagram-node--four" /><i /><i /><i /></div>
            <span className="page-hero__aside-kicker">IDEA → SYSTEM</span>
            <span className="page-hero__aside-note">Make the question<br />tangible.</span>
          </div>
        </div>
      </section>
      <section className="projects-archive section-space" aria-labelledby="project-archive-title">
        <div className="page-frame">
          <div className="section-header-row">
            <SectionHeading id="project-archive-title" eyebrow="PROJECTS / EXPERIMENTS" title="Built to learn something." description="Project pages are designed to capture the problem, approach, trade-offs, and what remains unknown—not just a list of tools." />
            <div className="archive-count"><span>{String(projects.length).padStart(2, "0")}</span><small>DEMO ENTRIES</small></div>
          </div>
          <div className="project-grid project-grid--archive">
            {projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={String(index + 1).padStart(2, "0")} />)}
          </div>
          <div className="content-disclosure content-disclosure--projects"><span className="disclosure-dot" />All entries are explicitly labeled concept or sample examples. No live repository or deployment is implied.</div>
          <div className="projects-bottom-cta"><span>Have a useful question to explore?</span><Link className="text-link" href="/contact">Start a conversation <ArrowUpRight size={14} /></Link></div>
        </div>
      </section>
    </>
  );
}
