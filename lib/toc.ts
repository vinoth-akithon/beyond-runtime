export type TocItem = { id: string; text: string; depth: number };

function headingId(text: string) {
  return text
    .toLowerCase()
    .replace(/[`*_~]/g, "")
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s+/g, "-");
}

export function extractTableOfContents(source: string): TocItem[] {
  const seen = new Map<string, number>();
  return source
    .split("\n")
    .flatMap((line) => {
      const match = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line);
      if (!match) return [];
      const text = match[2].replace(/\[(.*?)\]\(.*?\)/g, "$1").replace(/[*_`]/g, "");
      const base = headingId(text);
      const count = seen.get(base) ?? 0;
      seen.set(base, count + 1);
      return [{ id: count ? `${base}-${count}` : base, text, depth: match[1].length }];
    });
}
