/** Limited editorial markdown: React escapes all text; no raw HTML. */
export default function ArticleInlineText({ text }: { text: string }) {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)|\*[^*]+\*)/g).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i}><ArticleInlineText text={part.slice(2, -2)} /></strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link && /^(https:\/\/|tel:|\/(?!\/))/.test(link[2])) return <a key={i} href={link[2]} className="focus-ring rounded font-semibold text-vet-richTeal underline underline-offset-4">{link[1]}</a>;
    if (part.startsWith("*") && part.endsWith("*")) return <em key={i}>{part.slice(1, -1)}</em>;
    return part;
  });
}
