const cache: Record<string, any> = {};

export function getCached(category: string) {
  return cache[category];
}

export async function getArticles(category: string) {
  const res = await fetch(`/api/articles?category=${category}`);
  if (!res.ok) {
    throw new Error("Failed to load articles (" + res.status + ")");
  }
  const data = await res.json();
  cache[category] = data;
  return data;
}
