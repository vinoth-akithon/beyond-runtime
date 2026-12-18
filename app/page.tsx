import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { articles } from "@/lib/articles";
import { projects } from "@/lib/projects";
import { brand } from "@/lib/site";
import { ArticleCard } from "./components/ArticleCard";
import { HeroVisual } from "./components/HeroVisual";
import { PillarCard } from "./components/PillarCard";
import { ProjectCard } from "./components/ProjectCard";
import { SectionHeading } from "./components/SectionHeading";
import { NewsletterForm } from "./components/NewsletterForm";
import { JsonLd } from "./components/JsonLd";
import Image from "next/image";

const pillars = [
  {
    number: "01",
    icon: "software" as const,
    title: "Software Engineering",
    description: "Architecture, system design, backend craft, distributed systems, and the fundamentals underneath it all.",
    href: "/articles?category=Systems%20Design",
    label: "Explore software engineering notes",
  },
  {
    number: "02",
    icon: "ai" as const,
    title: "Artificial Intelligence",
    description: "LLMs, agentic AI, MCP, intelligent systems, and the infrastructure that makes them useful.",
    href: "/articles?category=AI%20Engineering",
    label: "Explore AI engineering notes",
  },
  {
    number: "03",
    icon: "research" as const,
    title: "Research & Exploration",
    description: "Research papers, emerging technologies, experiments, and discoveries worth following further.",
    href: "/articles?category=AI%20Infrastructure",
    label: "Explore research and technology notes",
  },
  {
    number: "04",
    icon: "public" as const,
    title: "Building in Public",
    description: "Real-world projects, implementation journeys, engineering decisions, and lessons as they unfold.",
    href: "/projects",
    label: "Explore project examples",
  },
];

const homeArticles = articles.filter((article) => article.featured).slice(0, 3);
const homeProjects = projects.slice(0, 2);

const brandSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: brand.name,
  description: brand.description,
  ...(brand.siteUrl ? { url: brand.siteUrl } : {}),
  sameAs: Object.values(brand.social).filter(Boolean),
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={brandSchema} />
      <section className="hero" aria-labelledby="hero-title">
        <HeroVisual />
        <div className="hero__backdrop" aria-hidden="true" />
        <div className="page-frame hero__inner">
          <div className="hero__copy">
            <div className="eyebrow hero__eyebrow"><span className="eyebrow__dash" />SOFTWARE · AI · SYSTEMS THINKING</div>
            <h1 id="hero-title" className="hero__title">
              <span>Engineering</span>
              <span className="hero__title-last">What&apos;s <em>Next.</em></span>
            </h1>
            <p className="hero__description">
              Exploring the systems behind modern software, understanding artificial intelligence, and building ideas beyond conventional boundaries.
            </p>
            <div className="hero__actions">
              <Link className="button button--primary" href="/articles">
                <span>Explore articles</span><ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link className="button button--outline" href="/projects">
                <span>Explore projects</span><ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
            <div className="hero__footnote">
              <span className="hero__footnote-marker" />
              <span>A field guide to what happens beyond the code.</span>
            </div>
          </div>
        </div>
        <a className="hero-scroll" href="#explore" aria-label="Scroll to what we explore"><ArrowDown size={14} aria-hidden="true" /></a>
      </section>

      <section id="explore" className="explore-section section-space" aria-labelledby="explore-title">
        <div className="page-frame">
          <div className="section-header-row">
            <SectionHeading id="explore-title" eyebrow="THE TERRITORY" title="Beyond the Surface." description="Follow the questions beneath the headlines: how systems work, where intelligence meets software, and what is still possible." />
            <div className="section-aside-note"><span>01 — 04</span><span>FOUR WAYS IN</span></div>
          </div>
          <div className="pillar-grid">
            {pillars.map((pillar) => <PillarCard key={pillar.number} pillar={pillar} />)}
          </div>
          <div className="explore-bottom"><span className="hairline" /><p>One curiosity, several directions.</p><ChevronDown size={15} aria-hidden="true" /></div>
        </div>
      </section>

      <section className="articles-section section-space" aria-labelledby="articles-title">
        <div className="page-frame">
          <div className="section-header-row section-header-row--articles">
            <SectionHeading id="articles-title" eyebrow="NOTES FROM THE EDGE" title="Ideas Worth Exploring." description="Technical notes for the curious: clear thinking, practical context, and room to follow the next question." />
            <Link href="/articles" className="text-link section-more">Enter the article archive <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </div>
          <div className="article-grid">
            {homeArticles.map((article, index) => <ArticleCard key={article.slug} article={article} index={String(index + 1).padStart(2, "0")} featured={index === 0} />)}
          </div>
          <div className="content-disclosure"><span className="disclosure-dot" />Current articles are clearly labeled sample content, included to demonstrate the reading experience.</div>
        </div>
      </section>

      <section className="projects-section section-space" aria-labelledby="projects-title">
        <div className="page-frame">
          <div className="section-header-row">
            <SectionHeading id="projects-title" eyebrow="FROM IDEA TO INTERFACE" title="Ideas Into Implementations." description="Experiments make the invisible tangible. These sample briefs demonstrate how projects will be documented here." />
            <Link href="/projects" className="text-link section-more">Explore project notes <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </div>
          <div className="project-grid project-grid--home">
            {homeProjects.map((project, index) => <ProjectCard key={project.slug} project={project} index={String(index + 1).padStart(2, "0")} />)}
          </div>
          <div className="content-disclosure"><span className="disclosure-dot" />Project entries are concept examples—not claims of completed or deployed work.</div>
        </div>
      </section>

      <section className="manifesto-section" aria-labelledby="manifesto-title">
        <div className="page-frame manifesto-layout">
          <div className="manifesto-side">
            <span className="eyebrow"><span className="eyebrow__dash" />A WORKING MANIFESTO</span>
            <span className="manifesto-line" />
            <span className="manifesto-side-caption">CURIOSITY<br />IS A PRACTICE.</span>
          </div>
          <div className="manifesto-copy">
            <h2 id="manifesto-title">Don&apos;t just write code.<br /><span>Understand what happens</span><br />beyond it.</h2>
            <div className="manifesto-text">
              <p>Technology is more than the code we write. It is the systems we design, the problems we understand, the ideas we challenge, and the possibilities we uncover.</p>
              <p>Beyond Runtime exists to explore those possibilities — one experiment, one system, and one engineering discovery at a time.</p>
            </div>
            <Link className="text-link manifesto-link" href="/about">Read the full philosophy <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </div>
          <span className="manifesto-orbit" aria-hidden="true" />
        </div>
      </section>

      <section className="creator-section section-space" aria-labelledby="creator-title">
        <div className="page-frame creator-layout">
          <div className="creator-art" aria-hidden="true">
            <div className="creator-art__ring creator-art__ring--outer" />
            <div className="creator-art__ring creator-art__ring--inner" />
            <Image src="/brand/beyond-runtime-mark.png" alt="" width={200} height={172} className="creator-art__mark" />
            <span className="creator-art__label">THE MAKER / THE MIND</span>
            <span className="creator-art__coordinates">LEARN · BUILD · SHARE</span>
          </div>
          <div className="creator-copy">
            <span className="eyebrow"><span className="eyebrow__dash" />THE PERSON BEHIND THE PLATFORM</span>
            <h2 id="creator-title">Learning by<br /><span>making sense.</span></h2>
            <p>Beyond Runtime is a creator-led space for a software engineer to explore systems, AI, and emerging technology through research, experiments, and building in public.</p>
            <p className="creator-placeholder">Name, portrait, personal history, and profile links are intentionally left configurable until real details are supplied.</p>
            <div className="creator-actions">
              <Link className="text-link" href="/about">A little more about the idea <ArrowUpRight size={15} aria-hidden="true" /></Link>
              <Link className="text-link text-link--muted" href="/contact">Get in touch <ArrowUpRight size={15} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>

      <section id="newsletter" className="newsletter-section" aria-labelledby="newsletter-title">
        <div className="newsletter-orbit" aria-hidden="true" />
        <div className="page-frame newsletter-layout">
          <div className="newsletter-copy">
            <span className="eyebrow"><span className="eyebrow__dash" />A LETTER FROM THE FRONTIER</span>
            <h2 id="newsletter-title">Stay curious.<br /><span>Keep exploring.</span></h2>
            <p>Thoughtful engineering insights, technical explorations, and ideas worth building—delivered when there is something worth saying.</p>
          </div>
          <div className="newsletter-panel">
            <div className="newsletter-panel__top"><span>THE NEXT FIELD NOTE</span><span>01 / OPEN</span></div>
            <NewsletterForm />
            <div className="newsletter-panel__bottom"><span>PRIVATE BY DESIGN</span><span>NO SPAM. NO NOISE.</span></div>
          </div>
        </div>
        <div className="page-frame newsletter-footnote"><span>We never pretend a subscription is active when delivery is not configured.</span><Link href="/contact">Something else on your mind? <ArrowUpRight size={13} aria-hidden="true" /></Link></div>
      </section>
    </>
  );
}
