import Link from "next/link";
import { formatDate, initials } from "@/lib/format";
import { tagClass, accent } from "@/lib/tags";

export default function ArticleCard({ article }: { article: any }) {
  return (
    <Link
      href={`/articles/${article.slug}`}
      data-category={article.category}
      className="group relative flex flex-col overflow-hidden bg-white border border-line rounded-2xl p-5 pt-6 hover:shadow-lg hover:-translate-y-0.5 transition-all"
    >
      <span className={`absolute inset-x-0 top-0 h-1 ${accent(article.category)}`} />
      <span className={`self-start text-[11px] font-medium uppercase tracking-wide px-2 py-0.5 rounded ${tagClass(article.category)}`}>
        {article.category}
      </span>
      <h3 className="mt-3 mb-1.5 text-lg font-semibold leading-snug group-hover:text-rust">{article.title}</h3>
      <p className="flex-1 mb-4 text-sm text-gray-600 leading-relaxed">{article.excerpt}</p>
      <div className="flex items-center gap-2 text-xs text-gray-400">
        <span className={`grid place-items-center h-6 w-6 rounded-full text-[10px] font-semibold ${tagClass(article.category)}`}>
          {initials(article.author)}
        </span>
        <span className="text-gray-600">{article.author}</span>
        <span className="ml-auto">{formatDate(article.publishedAt)} · {article.readingTime} min</span>
      </div>
    </Link>
  );
}
