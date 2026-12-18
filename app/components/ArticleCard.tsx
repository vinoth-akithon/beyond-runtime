import Link from "next/link";
import { ArrowUpRight, Clock3 } from "lucide-react";
import type { Article } from "@/lib/articles";
import { formatPublicationDate } from "@/lib/article-format";
import { ArticleArtwork } from "./ArticleArtwork";

export function ArticleCard({ article, index = "01", featured = false }: { article: Article; index?: string; featured?: boolean }) {
  return (
    <article className={`article-card${featured ? " article-card--featured" : ""}`}>
      <Link className="article-card__media" href={`/articles/${article.slug}`} aria-label={`Read ${article.title}`}>
        <ArticleArtwork artwork={article.artwork} index={index} />
        <span className="article-card__media-arrow"><ArrowUpRight size={18} aria-hidden="true" /></span>
      </Link>
      <div className="article-card__body">
        <div className="article-card__meta-row">
          <span className="category-label">{article.category}</span>
          <span className="sample-label">{article.status === "sample" ? "Sample" : "Article"}</span>
        </div>
        <h3><Link href={`/articles/${article.slug}`}>{article.title}</Link></h3>
        <p>{article.excerpt}</p>
        <div className="article-card__footer">
          <span>{formatPublicationDate(article)}</span>
          <span className="reading-time"><Clock3 size={13} aria-hidden="true" />{article.readingTime} min read</span>
        </div>
        <div className="article-card__tags" aria-label="Tags">
          {article.tags.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}
        </div>
      </div>
    </article>
  );
}
