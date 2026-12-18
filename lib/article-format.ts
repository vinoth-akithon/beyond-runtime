import type { Article } from "./articles";

export function formatPublicationDate(article: Article) {
  if (article.status === "sample" || !article.publishedAt) return "Sample content";
  return new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(`${article.publishedAt}T00:00:00Z`));
}
