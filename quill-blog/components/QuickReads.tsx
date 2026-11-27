"use client";

import Link from "next/link";
import { useArticles } from "@/hooks/useArticles";

export default function QuickReads({ category, label }: { category: string; label: string }) {
  const { articles, loading } = useArticles(category);

  const quick = [...articles].sort((a, b) => a.readingTime - b.readingTime).slice(0, 3);

  return (
    <aside className="rounded-2xl bg-gradient-to-br from-amber-50 to-rose-50 border border-amber-100 p-5">
      <h4 className="text-xs font-semibold uppercase tracking-wider text-rust mb-4">
        Quick reads · {label}
      </h4>
      {loading && !quick.length ? (
        <p className="text-sm text-gray-400">Loading…</p>
      ) : (
        <ol className={"space-y-4 transition-opacity " + (loading ? "opacity-50" : "opacity-100")}>
          {quick.map((a, i) => (
            <li key={a.id} className="flex gap-3">
              <span className="text-2xl font-bold text-rust/30 leading-none">{i + 1}</span>
              <Link href={`/articles/${a.slug}`} className="group">
                <p className="text-sm font-medium leading-snug group-hover:text-rust">{a.title}</p>
                <p className="text-xs text-gray-500 mt-1">{a.readingTime} min · {a.author}</p>
              </Link>
            </li>
          ))}
        </ol>
      )}
    </aside>
  );
}
