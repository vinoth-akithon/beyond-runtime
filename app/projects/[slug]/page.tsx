import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CircleHelp, GitBranch, Layers3 } from "lucide-react";
import { getProject, projects } from "@/lib/projects";
import { absoluteUrl, brand } from "@/lib/site";
import { ProjectArtwork } from "../../components/ProjectArtwork";
import { ProjectCard } from "../../components/ProjectCard";
import { JsonLd } from "../../components/JsonLd";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  const canonical = absoluteUrl(`/projects/${project.slug}`);
  return {
    title: `${project.name} — Project brief`,
    description: project.shortDescription,
    ...(canonical ? { alternates: { canonical } } : {}),
    openGraph: { type: "website", title: project.name, description: project.shortDescription, ...(brand.siteUrl ? { images: ["/brand/og-image.png"] } : {}) },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const others = projects.filter((item) => item.slug !== project.slug).slice(0, 2);
  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.overview,
    genre: project.category,
    ...(absoluteUrl(`/projects/${project.slug}`) ? { url: absoluteUrl(`/projects/${project.slug}`) } : {}),
  };

  return (
    <>
      <JsonLd data={schema} />
      <div className="project-detail page-frame">
        <div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><Link href="/projects">Projects</Link><span>/</span><span>{project.name}</span></div>
        <header className="project-detail__header">
          <div className="project-detail__eyebrow"><span className="eyebrow"><span className="eyebrow__dash" />{project.category}</span><span className="sample-label">{project.status}</span></div>
          <div className="project-detail__title-row"><div><h1>{project.name}</h1><p>{project.shortDescription}</p></div></div>
        </header>
        <div className="project-detail__art"><ProjectArtwork project={project.artwork} /></div>
        {project.sample ? <div className="article-demo-note"><span className="disclosure-dot" /><span>Sample project brief. This is an illustrative concept—not a claim of a completed, deployed, or open-source project.</span></div> : null}
        <div className="project-overview-grid">
          <div className="project-overview-main">
            <section className="project-detail-section"><span className="project-section-number">01 / THE QUESTION</span><h2>Problem statement</h2><p>{project.problem}</p></section>
            <section className="project-detail-section"><span className="project-section-number">02 / THE APPROACH</span><h2>Designing for clarity.</h2><ul className="approach-list">{project.approach.map((step, index) => <li key={step}><span>0{index + 1}</span><p>{step}</p></li>)}</ul></section>
            <section className="project-detail-section"><span className="project-section-number">03 / THE SHAPE</span><h2>Architecture, at a glance.</h2><div className="architecture-list">{project.architecture.map((item, index) => <div className="architecture-item" key={item.label}><span>0{index + 1}</span><div><h3>{item.label}</h3><p>{item.detail}</p></div><ArrowUpRight size={15} aria-hidden="true" /></div>)}</div></section>
          </div>
          <aside className="project-detail-aside">
            <div className="project-aside-card"><span className="project-aside-icon"><Layers3 size={18} /></span><span className="project-aside-label">ILLUSTRATIVE STACK</span><div className="stack-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div><p>Stack items are part of the example brief and are not a claim of implementation.</p></div>
            <div className="project-aside-card project-aside-card--status"><span className="project-aside-icon"><CircleHelp size={18} /></span><span className="project-aside-label">STATUS</span><h3>{project.status}</h3><p>No repository or live demo has been supplied for this sample entry.</p></div>
            {project.repositoryUrl ? <a className="project-resource-link" href={project.repositoryUrl} target="_blank" rel="noreferrer"><GitBranch size={15} /> Repository <ArrowUpRight size={13} /></a> : null}
            {project.demoUrl ? <a className="project-resource-link" href={project.demoUrl} target="_blank" rel="noreferrer">Live demonstration <ArrowUpRight size={13} /></a> : null}
          </aside>
        </div>
        <div className="project-detail-footer"><Link className="text-link" href="/projects"><ArrowLeft size={14} /> Back to project index</Link><span>DEEPER THINKING / PRACTICAL BUILDS</span></div>
        <section className="related-section" aria-labelledby="more-projects-title"><div className="section-header-row"><div className="section-heading"><span className="eyebrow"><span className="eyebrow__dash" />ANOTHER QUESTION</span><h2 id="more-projects-title">More to explore.</h2></div><Link className="text-link" href="/projects">All projects <ArrowUpRight size={14} /></Link></div><div className="project-grid project-grid--home">{others.map((item, index) => <ProjectCard project={item} index={String(index + 1).padStart(2, "0")} key={item.slug} />)}</div></section>
      </div>
    </>
  );
}
