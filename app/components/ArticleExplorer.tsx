"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import type { Article } from "@/lib/articles";
import { ArticleCard } from "./ArticleCard";

export function ArticleExplorer({ articles, categories, initialCategory = "All notes" }: { articles: Article[]; categories: string[]; initialCategory?: string }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return articles.filter((article) => {
      const matchesCategory = category === "All notes" || article.category === category;
      const searchable = [article.title, article.excerpt, article.category, ...article.tags].join(" ").toLowerCase();
      return matchesCategory && (!normalized || searchable.includes(normalized));
    });
  }, [articles, category, query]);

  return (
    <div className="article-explorer">
      <div className="article-explorer__toolbar">
        <div className="filter-tabs" aria-label="Filter articles by category">
          {["All notes", ...categories].map((item) => (
            <button type="button" key={item} className={`filter-tab${category === item ? " is-active" : ""}`} aria-pressed={category === item} onClick={() => setCategory(item)}>
              {item === "All notes" ? "All notes" : item}
            </button>
          ))}
        </div>
        <label className="search-field">
          <Search size={16} aria-hidden="true" />
          <span className="sr-only">Search articles and tags</span>
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the archive" />
          {query ? <button type="button" className="search-clear" onClick={() => setQuery("")} aria-label="Clear search"><X size={14} /></button> : null}
        </label>
      </div>
      <div className="article-results" aria-live="polite">
        <p className="results-count">{filtered.length} {filtered.length === 1 ? "note" : "notes"} <span>·</span> all entries marked sample are illustrative</p>
      </div>
      {filtered.length ? (
        <div className="article-grid article-grid--archive">
          {filtered.map((article, index) => <ArticleCard key={article.slug} article={article} index={String(index + 1).padStart(2, "0")} />)}
        </div>
      ) : (
        <div className="empty-state"><span>NO MATCHES</span><h2>Nothing in this part of the map.</h2><p>Try another phrase or clear the filters to see all sample notes.</p><button className="button button--quiet" type="button" onClick={() => { setQuery(""); setCategory("All notes"); }}>Reset filters</button></div>
      )}
    </div>
  );
}
