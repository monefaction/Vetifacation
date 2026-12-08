import type { VeterinaryArticle } from "@/app/blog/[slug]/article-types";

/** Calculated only from actually authored article content, never a placeholder duration. */
export function getArticleReadingMinutes(article: VeterinaryArticle): number | undefined {
  const parts: string[] = [];
  for (const section of article.sections) {
    parts.push(section.title);
    for (const block of section.blocks) {
      if (block.type === "paragraph") parts.push(block.text);
      if (block.type === "subheading") parts.push(block.title);
      if (block.type === "list") parts.push(...block.items);
      if (block.type === "table") parts.push(...block.headers, ...block.rows.flat());
    }
  }
  const text = parts.join(" ").trim();
  if (!text) return undefined;
  return Math.max(1, Math.ceil(text.split(/\s+/).length / 220));
}
