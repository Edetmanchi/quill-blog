"use client";

import { useEffect, useRef, useState } from "react";
import { getArticles, getCached } from "@/lib/api";
import { checkCategoryMismatch } from "@/lib/monitoring";

export function useArticles(category: string) {
  const [articles, setArticles] = useState<any[]>([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const latest = useRef(category);

  useEffect(() => {
    latest.current = category;
    setError(null);

    const cached = getCached(category);
    if (cached) {
      setArticles(cached.articles);
      setCount(cached.count);
    } else {
      setLoading(true);
    }

    getArticles(category)
      .then((data) => {
        // ignore stale responses
        if (data.category !== category) return;

        setArticles(data.articles);
        setCount(data.count);
        setLoading(false);
        checkCategoryMismatch(latest.current, data);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [category]);

  return { articles, count, loading, error };
}
