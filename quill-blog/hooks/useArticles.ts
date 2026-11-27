"use client";

import { useEffect } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getArticles } from "@/lib/api";
import { checkCategoryMismatch } from "@/lib/monitoring";

export const articlesKey = (category: string) => ["articles", category] as const;

export function useArticles(category: string) {
  const query = useQuery({
    // results are cached per category, so a late response can only ever
    // land in its own cache entry, never in the one currently on screen
    queryKey: articlesKey(category),
    // TanStack aborts the signal when the key changes and nobody needs the old request
    queryFn: ({ signal }) => getArticles(category, signal),
    // keep the previous list on screen (faded) while the new category loads
    placeholderData: keepPreviousData,
  });

  // placeholder data belongs to the previous category, so treat it as loading
  const loading = query.isPending || query.isPlaceholderData;
  const data = query.data;

  useEffect(() => {
    if (data && !loading) checkCategoryMismatch(category, data);
  }, [category, data, loading]);

  return {
    articles: data?.articles ?? [],
    count: data?.count ?? 0,
    loading,
    error: query.error ? query.error.message : null,
  };
}
