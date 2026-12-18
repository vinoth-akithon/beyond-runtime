import { readFile } from "node:fs/promises";
import path from "node:path";
import articleIndex from "@/content/articles/index.json";

export type ArticleStatus = "sample" | "published";
export type ArticleArtwork = "agents" | "mcp" | "systems" | "research";

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  readingTime: number;
  status: ArticleStatus;
  artwork: ArticleArtwork;
  featured?: boolean;
  publishedAt?: string;
  updatedAt?: string;
};

/** Metadata is maintained in content/articles/index.json; prose lives in per-article MDX files. */
export const articles = articleIndex as Article[];
export const articleCategories = Array.from(new Set(articles.map((article) => article.category)));

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export async function getArticleSource(slug: string) {
  const article = getArticle(slug);
  if (!article) return null;
  const filePath = path.join(process.cwd(), "content", "articles", `${slug}.mdx`);
  try {
    return await readFile(filePath, "utf8");
  } catch {
    return null;
  }
}

export function formatPublicationDate(article: Article) {
  if (article.status === "sample" || !article.publishedAt) return "Sample content";
  return new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(`${article.publishedAt}T00:00:00Z`));
}
