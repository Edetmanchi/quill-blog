"use client";

import { useEffect, useState } from "react";
import CategoryTabs from "@/components/CategoryTabs";
import ArticleList from "@/components/ArticleList";
import QuickReads from "@/components/QuickReads";
import { useArticles } from "@/hooks/useArticles";
import { pluralize } from "@/lib/format";
import { categories } from "@/data/categories";

export default function Home() {
  const [category, setCategory] = useState("all");
  const { articles, count, loading, error } = useArticles(category);

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("category");
    const saved = fromUrl || window.localStorage.getItem("quill:category");
    if (saved && categories.find((c) => c.slug === saved)) {
      setCategory(saved);
    }
  }, []);

  function onSelect(slug: string) {
    setCategory(slug);
    window.localStorage.setItem("quill:category", slug);
    window.history.replaceState(null, "", slug === "all" ? "/" : `/?category=${slug}`);
  }

  const current = categories.find((c) => c.slug === category);

  return (
    <div>
      <section className="relative overflow-hidden mt-8 mb-6 rounded-3xl bg-gradient-to-br from-ink via-stone-800 to-rust px-8 py-12 text-white">
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-rust/40 blur-3xl" />
        <div className="absolute right-24 bottom-0 h-40 w-40 rounded-full bg-amber-400/20 blur-2xl" />
        <p className="relative text-xs uppercase tracking-[0.2em] text-amber-200 mb-3">The Quill blog</p>
        <h1 className="relative text-4xl sm:text-5xl font-bold tracking-tight mb-3">From the Quill team</h1>
        <p className="relative max-w-lg text-stone-300">
          Engineering, design and the occasional opinion. Written by the people building the product.
        </p>
      </section>

      <CategoryTabs active={category} onSelect={onSelect} />

      <div className="flex items-center gap-2 text-sm text-gray-500 mb-5 min-h-6">
        <span className="h-2 w-2 rounded-full" style={{ background: current?.color }} />
        {loading ? (
          <span>Loading {current?.label}…</span>
        ) : (
          <span>
            {pluralize(count, "article")} in{" "}
            <strong className="text-ink">{current?.label}</strong>
          </span>
        )}
      </div>

      {error && <div className="bg-red-50 text-red-700 px-4 py-2.5 rounded-md mb-4">{error}</div>}

      <div className="grid gap-6 lg:grid-cols-[1fr_260px] pb-16">
        <ArticleList articles={articles} faded={loading} />
        <div className="lg:sticky lg:top-6 self-start">
          <QuickReads category={category} label={current?.label} />
        </div>
      </div>
    </div>
  );
}
