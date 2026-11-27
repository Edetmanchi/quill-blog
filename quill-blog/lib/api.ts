export type ArticlesResponse = {
  category: string;
  count: number;
  articles: any[];
};

export async function getArticles(category: string, signal?: AbortSignal): Promise<ArticlesResponse> {
  const res = await fetch(`/api/articles?category=${encodeURIComponent(category)}`, { signal });
  if (!res.ok) {
    throw new Error("Failed to load articles (" + res.status + ")");
  }
  return res.json();
}
