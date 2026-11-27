import { NextResponse } from "next/server";
import { articles } from "@/data/articles";
import { categories } from "@/data/categories";

export const dynamic = "force-dynamic";

// rough numbers taken from prod p95 for each category query
const latency: Record<string, number> = {
  all: 900,
  engineering: 2400,
  design: 350,
  product: 700,
  devops: 1800,
  culture: 250,
};

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category") || "all";

  if (!categories.find((c) => c.slug === category)) {
    return NextResponse.json({ error: "Unknown category" }, { status: 400 });
  }

  if (process.env.ARTICLES_LATENCY !== "off") {
    await wait(latency[category] ?? 500);
  }

  const list =
    category === "all" ? articles : articles.filter((a) => a.category === category);

  return NextResponse.json({
    category,
    count: list.length,
    articles: list,
  });
}
