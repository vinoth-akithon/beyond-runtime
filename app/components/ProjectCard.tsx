import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";
import { ProjectArtwork } from "./ProjectArtwork";

export function ProjectCard({ project, index = "01" }: { project: Project; index?: string }) {
  return (
    <article className="project-card">
      <Link href={`/projects/${project.slug}`} className="project-card__art-link" aria-label={`View ${project.name} sample project brief`}>
        <ProjectArtwork project={project.artwork} />
        <span className="project-card__art-link-icon"><ArrowUpRight size={17} aria-hidden="true" /></span>
      </Link>
      <div className="project-card__body">
        <div className="project-card__meta"><span>{project.category}</span><span className="sample-label">{project.status}</span></div>
        <h3><Link href={`/projects/${project.slug}`}>{project.name}</Link></h3>
        <p>{project.shortDescription}</p>
        <div className="stack-list" aria-label="Illustrative technology tags">
          {project.stack.map((item) => <span key={item}>{item}</span>)}
        </div>
        <Link className="text-link project-card__link" href={`/projects/${project.slug}`}>
          View sample brief <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </div>
      <span className="project-card__index">{index}</span>
    </article>
  );
}
