import Image from "next/image";
import ArticleInlineText from "./ArticleInlineText";
import type { ArticleBlock, VeterinaryArticle } from "../article-types";

const articleText = "text-[17px] leading-[1.85] text-vet-body sm:text-[18px]";

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "image":
      return <Image src={block.src} alt={block.alt} width={block.width} height={block.height} sizes="(max-width: 1023px) calc(100vw - 32px), (max-width: 1279px) calc(100vw - 300px), 940px" className="mb-7 h-auto w-full rounded-xl" />;
    case "paragraph":
      return <p className={`${articleText} mb-5`}>{<ArticleInlineText text={block.text} />}</p>;
    case "subheading":
      return <h3 id={block.id} className="mb-3 mt-7 scroll-mt-36 font-display text-[1.75rem] font-semibold leading-tight text-vet-deepTeal sm:text-[1.95rem]">{block.title}</h3>;
    case "list": {
      const ListTag = block.ordered ? "ol" : "ul";
      return <ListTag className={`${articleText} mb-6 list-outside space-y-3 pl-6 ${block.ordered ? "list-decimal" : "list-disc"}`}>
        {block.items.map((item) => <li key={item}>{<ArticleInlineText text={item} />}</li>)}
      </ListTag>;
    }
    case "table":
      return (
        <div className="mb-7 min-w-0">
          <div role="region" aria-label={block.caption} tabIndex={0} className="max-w-full overflow-x-auto rounded-xl border border-vet-deepTeal/15 bg-white focus-ring">
            <table className="w-full min-w-[460px] border-collapse text-left text-sm leading-6 text-vet-body">
              <caption className="px-4 py-3 text-left font-semibold text-vet-deepTeal">{block.caption}</caption>
              <thead className="bg-vet-sage/45"><tr>{block.headers.map((heading) => <th key={heading} scope="col" className="border-b border-vet-deepTeal/10 px-4 py-3">{heading}</th>)}</tr></thead>
              <tbody>{block.rows.map((row, index) => <tr key={index}>{row.map((cell, column) => <td key={column} className="border-t border-vet-deepTeal/10 px-4 py-3 align-top">{<ArticleInlineText text={cell} />}</td>)}</tr>)}</tbody>
            </table>
          </div>
        </div>
      );
  }
}

export default function ArticleBody({ article }: { article: VeterinaryArticle }) {
  return (
    <div className="min-w-0 w-full">
      {article.sections.map((section) => (
        <section key={section.id} aria-labelledby={section.id} className="mb-10">
          <h2 id={section.id} className="mb-5 scroll-mt-36 font-display text-[2rem] font-semibold leading-[1.14] text-vet-deepTeal sm:text-[2.3rem]">
            {section.title}
          </h2>
          {section.blocks.map((block, index) => <Block key={`${section.id}-${index}`} block={block} />)}
        </section>
      ))}

      {article.faqs.length > 0 ? (
        <section className="mb-10" aria-labelledby="frequently-asked-questions">
          <h2 id="frequently-asked-questions" className="mb-5 scroll-mt-36 font-display text-[2rem] font-semibold leading-tight text-vet-deepTeal sm:text-[2.3rem]">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {article.faqs.map((faq) => (
              <details key={faq.question} className="rounded-xl border border-vet-deepTeal/15 bg-white p-4">
                <summary className="focus-ring cursor-pointer rounded font-semibold leading-relaxed text-vet-deepTeal">{faq.question}</summary>
                <p className={`${articleText} mt-3`}>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      ) : null}

      <section aria-labelledby="medical-references" className="mb-12">
        <h2 id="medical-references" className="mb-5 scroll-mt-36 font-display text-[2rem] font-semibold leading-tight text-vet-deepTeal sm:text-[2.3rem]">References & Medical Notes</h2>
        {article.references.length ? (
          <ol className={`${articleText} list-decimal space-y-3 pl-6`}>
            {article.references.map((reference) => (
              <li key={reference.url}>
                <a className="focus-ring rounded font-semibold text-vet-richTeal underline underline-offset-4" href={reference.url} target="_blank" rel="noopener noreferrer">{reference.title}</a>
                {reference.publisher ? ` — ${reference.publisher}` : ""}
              </li>
            ))}
          </ol>
        ) : article.status === "draft" ? (
          <p className={articleText}>Vetted medical references will be included after clinical review. This local draft is not medical advice.</p>
        ) : null}
        <p className={`${articleText} mt-5 rounded-xl bg-vet-sage/35 p-4`}>
          This educational resource is not a substitute for an individualized veterinary examination or advice. Seek urgent veterinary assistance if your pet is in immediate distress.
        </p>
      </section>
    </div>
  );
}
