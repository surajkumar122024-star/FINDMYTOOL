"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import ToolCard from "@/components/ToolCard";
import { Tool } from "@/types";

const PRICING = ["All", "Free", "Free / Paid", "Paid"];

export default function ToolsDirectory({ tools, categories }: { tools: Tool[]; categories: string[] }) {
  const params = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [category, setCategory] = useState(params.get("category") ?? "All");
  const [pricing, setPricing] = useState(params.get("pricing") ?? "All");
  const [sort, setSort] = useState<"rating" | "name" | "newest">("rating");

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return tools
      .filter((t) => category === "All" || t.category === category)
      .filter((t) => pricing === "All" || t.pricing === pricing)
      .filter(
        (t) =>
          !term ||
          t.name.toLowerCase().includes(term) ||
          t.shortDescription.toLowerCase().includes(term) ||
          t.tags.some((tag) => tag.toLowerCase().includes(term))
      )
      .sort((a, b) => (sort === "name" ? a.name.localeCompare(b.name) : sort === "newest" ? Number(b.id) - Number(a.id) : b.rating - a.rating));
  }, [tools, q, category, pricing, sort]);

  const field =
    "w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100";

  return (
    <div>
      <div className="grid gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
        <label className="sm:col-span-2 lg:col-span-1">
          <span className="mb-1 block text-xs font-semibold text-slate-500">Search</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Name, task or tag" className={field} />
        </label>
        <label>
          <span className="mb-1 block text-xs font-semibold text-slate-500">Category</span>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className={field}>
            <option>All</option>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label>
          <span className="mb-1 block text-xs font-semibold text-slate-500">Pricing</span>
          <select value={pricing} onChange={(e) => setPricing(e.target.value)} className={field}>
            {PRICING.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>
        <label>
          <span className="mb-1 block text-xs font-semibold text-slate-500">Sort by</span>
          <select value={sort} onChange={(e) => setSort(e.target.value as "rating" | "name" | "newest")} className={field}>
            <option value="rating">Editor&apos;s rating</option>
            <option value="name">Name (A to Z)</option>
            <option value="newest">Recently added</option>
          </select>
        </label>
      </div>

      <p className="mt-6 text-sm text-slate-500" aria-live="polite">
        Showing {list.length} of {tools.length} tools
      </p>

      {list.length > 0 ? (
        <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      ) : (
        <p className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 text-slate-600">
          No tools match these filters. Try clearing the search or choosing &ldquo;All&rdquo;.
        </p>
      )}
    </div>
  );
}
