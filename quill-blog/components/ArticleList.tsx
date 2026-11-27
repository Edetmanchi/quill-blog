import ArticleCard from "./ArticleCard";

export default function ArticleList({ articles, faded }: { articles: any[]; faded?: boolean }) {
  if (!articles.length && !faded) {
    return <p className="text-gray-400 py-10">Nothing here yet.</p>;
  }

  return (
    <div
      className={
        "grid gap-4 sm:grid-cols-2 self-start transition-opacity " +
        (faded ? "opacity-50" : "opacity-100")
      }
    >
      {articles.map((a) => (
        <ArticleCard key={a.id} article={a} />
      ))}
    </div>
  );
}
