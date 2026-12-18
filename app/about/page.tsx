import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Braces, Compass, Layers3, Telescope } from "lucide-react";
import { absoluteUrl, brand } from "@/lib/site";
import { SectionHeading } from "../components/SectionHeading";

export const metadata: Metadata = {
  title: "About Beyond Runtime",
  description: "The idea, philosophy, and areas of exploration behind Beyond Runtime.",
  ...(absoluteUrl("/about") ? { alternates: { canonical: absoluteUrl("/about") } } : {}),
};

const areas = [
  { icon: Layers3, number: "01", title: "Software & systems", text: "Architecture, backend engineering, distributed systems, and the decisions that shape reliable software." },
  { icon: Braces, number: "02", title: "AI engineering", text: "LLMs, agentic systems, Model Context Protocol, evaluation, and the infrastructure around intelligent products." },
  { icon: Telescope, number: "03", title: "Research & emerging technology", text: "Papers, new tools, technical discoveries, and the questions that deserve another look." },
  { icon: Compass, number: "04", title: "Building in public", text: "Experiments, implementation notes, the trade-offs along the way, and lessons learned by doing." },
];

export default function AboutPage() {
  return (
    <>
      <section className="page-hero page-hero--about">
        <div className="page-frame page-hero__inner">
          <div className="page-hero__copy">
            <div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><span>About</span></div>
            <span className="eyebrow"><span className="eyebrow__dash" />ABOUT THE IDEA</span>
            <h1>Go beyond<br /><em>the runtime.</em></h1>
            <p>Not just what software does—but how systems come together, where intelligence fits, and what we might build next.</p>
          </div>
          <div className="about-hero-mark" aria-hidden="true"><span className="about-hero-mark__orbit" /><span className="about-hero-mark__line" /><span className="about-hero-mark__caption">BEYOND THE BOUNDARY</span></div>
        </div>
      </section>
      <section className="about-opening section-space">
        <div className="page-frame about-opening__grid">
          <div className="about-opening__label"><span className="eyebrow"><span className="eyebrow__dash" />01 / THE IDEA</span><span className="about-opening__vertical">ENGINEERING WHAT&apos;S NEXT</span></div>
          <div className="about-opening__copy"><h2>Technology doesn&apos;t end<br />at the code we write.</h2><p className="about-opening__lead">{brand.philosophy}</p><p>Beyond Runtime is an independent technology creator platform: part publication, part engineering notebook, and part open invitation to look a little closer.</p></div>
        </div>
      </section>
      <section className="about-why">
        <div className="page-frame about-why__grid">
          <div><span className="eyebrow"><span className="eyebrow__dash" />02 / WHY IT EXISTS</span><h2>Make room for<br /><em>the harder question.</em></h2></div>
          <div className="about-why__copy"><p>The most useful work often begins after the first answer: understand the system behind the feature, test the assumption behind the demo, or follow a promising idea far enough to see its limits.</p><p>This is a place to make that exploration visible. The aim is to explain clearly, build carefully, and share what the process reveals—without pretending every experiment is a finished product.</p><div className="about-why__signature"><span>EXPLORATION OVER HYPE<br />EVIDENCE OVER ASSUMPTION</span></div></div>
        </div>
      </section>
      <section className="about-areas section-space">
        <div className="page-frame">
          <SectionHeading eyebrow="03 / WHAT WE EXPLORE" title="A few threads. One curiosity." description="The boundaries between these disciplines are porous. That is part of the reason to explore them together." />
          <div className="about-area-grid">{areas.map(({ icon: Icon, number, title, text }) => <article className="about-area" key={number}><div className="about-area__top"><span>{number}</span><Icon size={20} strokeWidth={1.5} aria-hidden="true" /></div><h3>{title}</h3><p>{text}</p></article>)}</div>
        </div>
      </section>
      <section className="about-principles">
        <div className="page-frame about-principles__grid">
          <div><span className="eyebrow"><span className="eyebrow__dash" />04 / HOW WE WORK</span><h2>Curiosity with<br /><span>engineering discipline.</span></h2></div>
          <div className="principle-list"><article><span>01</span><div><h3>Understand before optimizing.</h3><p>Build a mental model of the system before reaching for a clever fix.</p></div></article><article><span>02</span><div><h3>Make the boundary explicit.</h3><p>Clarify inputs, permissions, assumptions, failure modes, and what stays unknown.</p></div></article><article><span>03</span><div><h3>Share the learning, not just the result.</h3><p>Document trade-offs and evidence so an idea can be questioned, reused, or improved.</p></div></article></div>
        </div>
      </section>
      <section className="about-creator section-space">
        <div className="page-frame about-creator__grid"><div className="about-creator__index"><span className="eyebrow"><span className="eyebrow__dash" />05 / THE PERSON</span><span className="about-creator__glyph">?</span></div><div><h2>Built by a curious<br />software engineer.</h2><p>Beyond Runtime is shaped by a software engineer who learns by building, researching, experimenting, and sharing. It is intentionally a platform before it is a personal biography.</p><p className="creator-placeholder">A name, portrait, professional history, and social profiles will be added only when the creator supplies them. No credentials or personal achievements are invented here.</p><Link className="text-link" href="/contact">Say hello <ArrowUpRight size={15} /></Link></div></div>
      </section>
      <section className="about-follow">
        <div className="page-frame about-follow__inner"><div><span className="eyebrow"><span className="eyebrow__dash" />06 / FOLLOW THE JOURNEY</span><h2>Start where the<br /><em>question takes you.</em></h2></div><div className="about-follow__links"><Link href="/articles" className="button button--primary">Explore the field notes <ArrowRight size={15} /></Link><Link href="/projects" className="text-link">See the build log <ArrowUpRight size={14} /></Link></div></div>
      </section>
    </>
  );
}
