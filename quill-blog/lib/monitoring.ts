import * as Sentry from "@sentry/nextjs";

export function checkCategoryMismatch(selected: string, data: any) {
  if (!data || selected === "all") return;
  const wrong = (data.articles || []).filter((a: any) => a.category !== selected);
  if (wrong.length > 0) {
    Sentry.captureMessage("Article list does not match selected category", {
      level: "warning",
      tags: { selected_category: selected, response_category: data.category },
      extra: { wrongCount: wrong.length, total: data.articles.length },
    });
  }
}
