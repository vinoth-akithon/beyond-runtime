import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ArticleExplorer } from "../components/ArticleExplorer";
import { SectionHeading } from "../components/SectionHeading";
import { articles, articleCategories } from "@/lib/articles";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Articles & Field Notes",
  description: "Sample technical notes on software engineering, AI infrastructure, agentic systems, and emerging technology.",
  ...(absoluteUrl("/articles") ? { alternates: { canonical: absoluteUrl("/articles") } } : {}),
};

export default async function ArticlesPage({ searchParams }: { searchParams: Promise<{ category?: string | string[] }> }) {
  const params = await searchParams;
  const selectedCategory = Array.isArray(params.category) ? params.category[0] : params.category;
  const initialCategory = selectedCategory && articleCategories.includes(selectedCategory) ? selectedCategory : "All notes";

  return (
    <>
      <section className="page-hero page-hero--articles">
        <div className="page-frame page-hero__inner">
          <div className="page-hero__copy">
            <div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><span>Articles</span></div>
            <span className="eyebrow"><span className="eyebrow__dash" />THE FIELD NOTES</span>
            <h1>Follow the<br /><em>question deeper.</em></h1>
            <p>Ideas, patterns, and technical context for understanding what&apos;s happening beneath the surface of modern technology.</p>
          </div>
          <div className="page-hero__aside">
            <div className="page-hero__orbit" aria-hidden="true"><span /><span /><span /></div>
            <span className="page-hero__aside-kicker">THE ARCHIVE</span>
            <span className="page-hero__count">{String(articles.length).padStart(2, "0")}<small> / NOTES</small></span>
            <span className="page-hero__aside-note">A growing collection<br />of useful questions.</span>
          </div>
          <a className="page-hero__scroll" href="#article-archive" aria-label="Scroll to the article archive"><ArrowDown size={14} /> Browse the archive</a>
        </div>
      </section>
      <section id="article-archive" className="archive-section section-space" aria-labelledby="archive-title">
        <div className="page-frame">
          <div className="archive-heading">
            <SectionHeading id="archive-title" eyebrow="EXPLORE THE ARCHIVE" title="Curiosity, indexed." description="Search a title or tag, or start with a topic. Every current entry is marked as a sample draft." />
            <Link className="text-link" href="/about">What this publication is <ArrowUpRight size={14} /></Link>
          </div>
          <ArticleExplorer articles={articles} categories={articleCategories} initialCategory={initialCategory} />
        </div>
      </section>
    </>
  );
}
