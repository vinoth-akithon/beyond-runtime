import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import rehypeHighlight from "rehype-highlight";
import rehypeSlug from "rehype-slug";
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock3 } from "lucide-react";
import { articles, getArticle, getArticleSource } from "@/lib/articles";
import { formatPublicationDate } from "@/lib/article-format";
import { brand, absoluteUrl } from "@/lib/site";
import { extractTableOfContents } from "@/lib/toc";
import { ArticleArtwork } from "../../components/ArticleArtwork";
import { ArticleCard } from "../../components/ArticleCard";
import { ShareTools } from "../../components/ShareTools";
import { JsonLd } from "../../components/JsonLd";

export const revalidate = 3600;

type PageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Article not found" };
  const canonical = absoluteUrl(`/articles/${article.slug}`);
  return {
    title: article.title,
    description: article.excerpt,
    ...(canonical ? { alternates: { canonical } } : {}),
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      ...(brand.siteUrl ? { images: [{ url: "/brand/og-image.png", alt: "Beyond Runtime" }] } : {}),
      ...(article.publishedAt ? { publishedTime: article.publishedAt } : {}),
    },
    twitter: { card: "summary_large_image", title: article.title, description: article.excerpt, ...(brand.siteUrl ? { images: ["/brand/og-image.png"] } : {}) },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  const source = await getArticleSource(slug);
  if (!article || !source) notFound();

  const { content } = await compileMDX({
    source,
    options: {
      mdxOptions: {
        rehypePlugins: [rehypeSlug, rehypeHighlight],
      },
    },
  });
  const toc = extractTableOfContents(source);
  const currentIndex = articles.findIndex((item) => item.slug === slug);
  const previous = articles[currentIndex - 1];
  const next = articles[currentIndex + 1];
  const related = articles.filter((item) => item.slug !== slug && (item.category === article.category || item.tags.some((tag) => article.tags.includes(tag)))).slice(0, 2);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    articleSection: article.category,
    keywords: article.tags.join(", "),
    isAccessibleForFree: true,
    ...(article.publishedAt ? { datePublished: article.publishedAt } : {}),
    ...(brand.siteUrl ? { mainEntityOfPage: absoluteUrl(`/articles/${article.slug}`) } : {}),
  };

  return (
    <>
      <JsonLd data={schema} />
      <div className="article-page page-frame">
        <div className="breadcrumbs article-breadcrumbs"><Link href="/">Home</Link><span>/</span><Link href="/articles">Articles</Link><span>/</span><span>{article.category}</span></div>
        <header className="article-header">
          <div className="article-header__meta"><span className="category-label">{article.category}</span><span className="sample-label">{article.status === "sample" ? "Sample · demo content" : "Published"}</span></div>
          <h1>{article.title}</h1>
          <p className="article-header__excerpt">{article.excerpt}</p>
          <div className="article-header__details">
            <span>{formatPublicationDate(article)}</span><span className="detail-separator" />
            <span><Clock3 size={14} aria-hidden="true" />{article.readingTime} min read</span><span className="detail-separator" />
            <span>By Beyond Runtime</span>
          </div>
        </header>
        <div className="article-cover"><ArticleArtwork artwork={article.artwork} index={String(currentIndex + 1).padStart(2, "0")} /></div>
        {article.status === "sample" ? <div className="article-demo-note"><span className="disclosure-dot" /><span>Demonstration draft. This sample is illustrative and has not been published or independently verified.</span></div> : null}
        <div className="article-reading-layout">
          <article className="prose" aria-label="Article text">{content}</article>
          <aside className="article-aside">
            {toc.length ? (
              <nav className="toc" aria-label="Table of contents">
                <span className="toc__label">IN THIS NOTE</span>
                <ol>
                  {toc.map((item) => <li className={item.depth === 3 ? "toc__subitem" : ""} key={item.id}><a href={`#${item.id}`}>{item.text}</a></li>)}
                </ol>
              </nav>
            ) : null}
            <div className="article-aside__quote"><span>“</span><p>Understand the boundary before you cross it.</p><small>BEYOND RUNTIME / FIELD NOTE</small></div>
          </aside>
        </div>
        <div className="article-bottom-meta">
          <div className="article-tags"><span>TOPICS</span>{article.tags.map((tag) => <span className="tag-chip" key={tag}>{tag}</span>)}</div>
          <ShareTools />
        </div>
        <nav className="article-pagination" aria-label="Article navigation">
          {previous ? <Link className="article-pagination__item" href={`/articles/${previous.slug}`}><span><ArrowLeft size={14} /> PREVIOUS NOTE</span><strong>{previous.title}</strong></Link> : <span className="article-pagination__spacer" />}
          <Link href="/articles" className="article-pagination__all">All notes <ArrowUpRight size={14} /></Link>
          {next ? <Link className="article-pagination__item article-pagination__item--next" href={`/articles/${next.slug}`}><span>NEXT NOTE <ArrowRight size={14} /></span><strong>{next.title}</strong></Link> : <span className="article-pagination__spacer" />}
        </nav>
        {related.length ? (
          <section className="related-section" aria-labelledby="related-title">
            <div className="section-header-row"><div className="section-heading"><span className="eyebrow"><span className="eyebrow__dash" />KEEP EXPLORING</span><h2 id="related-title">Related field notes.</h2></div><Link className="text-link" href="/articles">Browse all <ArrowUpRight size={14} /></Link></div>
            <div className="article-grid article-grid--related">{related.map((item, index) => <ArticleCard article={item} index={String(index + 1).padStart(2, "0")} key={item.slug} />)}</div>
          </section>
        ) : null}
      </div>
    </>
  );
}
