const tagColors: Record<string, string> = {
  engineering: "bg-blue-100 text-blue-800",
  design: "bg-pink-100 text-pink-800",
  product: "bg-green-100 text-green-800",
  devops: "bg-amber-100 text-amber-800",
  culture: "bg-purple-100 text-purple-800",
};

const accents: Record<string, string> = {
  engineering: "bg-gradient-to-r from-blue-500 to-cyan-400",
  design: "bg-gradient-to-r from-pink-500 to-rose-400",
  product: "bg-gradient-to-r from-green-500 to-emerald-400",
  devops: "bg-gradient-to-r from-amber-500 to-orange-400",
  culture: "bg-gradient-to-r from-violet-500 to-purple-400",
};

export function tagClass(category: string) {
  return tagColors[category] || "bg-gray-100 text-gray-700";
}

export function accent(category: string) {
  return accents[category] || "bg-stone-300";
}
