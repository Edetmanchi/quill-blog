"use client";

import { categories } from "@/data/categories";

type Props = {
  active: string;
  onSelect: (slug: string) => void;
};

export default function CategoryTabs({ active, onSelect }: Props) {
  return (
    <div className="flex flex-wrap gap-2 my-4" role="tablist">
      {categories.map((c) => {
        const on = active === c.slug;
        return (
          <button
            key={c.slug}
            role="tab"
            aria-selected={on}
            onClick={() => onSelect(c.slug)}
            style={on ? { background: c.color, borderColor: c.color } : undefined}
            className={
              "flex items-center gap-2 pl-3 pr-2 py-1.5 rounded-full text-sm border transition-all " +
              (on ? "text-white shadow-md" : "bg-white border-stone-200 hover:border-stone-400 hover:-translate-y-px")
            }
          >
            {!on && <span className="h-2 w-2 rounded-full" style={{ background: c.color }} />}
            {c.label}
            <span
              className={
                "text-[11px] rounded-full px-1.5 py-px " +
                (on ? "bg-white/25 text-white" : "bg-stone-100 text-stone-500")
              }
            >
              {c.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
