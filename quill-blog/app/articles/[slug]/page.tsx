import Link from "next/link";
import { notFound } from "next/navigation";
import { articles } from "@/data/articles";
import { formatDate } from "@/lib/format";
import { tagClass } from "@/lib/tags";

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = articles.find((a) => a.slug === params.slug);
  if (!article) notFound();

  return (
    <article className="max-w-2xl mx-auto pt-10 pb-20">
      <Link href="/" className="block mb-6 text-sm text-gray-500 hover:text-ink">← All articles</Link>
      <span className={`text-[11px] uppercase tracking-wide px-2 py-0.5 rounded ${tagClass(article.category)}`}>
        {article.category}
      </span>
      <h1 className="mt-4 mb-2 text-4xl font-bold tracking-tight">{article.title}</h1>
      <div className="mb-6 text-sm text-gray-500">
        {article.author} · {formatDate(article.publishedAt)} · {article.readingTime} min read
      </div>
      <p className="text-lg leading-relaxed text-gray-700">{article.excerpt}</p>
      <p className="mt-4 text-gray-600">
        Full post coming soon. This page is a placeholder until the CMS migration is
        finished.
      </p>
    </article>
  );
}
