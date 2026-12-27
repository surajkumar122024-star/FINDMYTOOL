import type { Metadata } from "next";
import Link from "next/link";
import SearchBar from "@/components/SearchBar";
import ToolCard from "@/components/ToolCard";
import { searchTools } from "@/lib/search";

export const metadata: Metadata = {
  title: "Search tools",
  robots: { index: false, follow: true },
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const query = q.trim().slice(0, 80);
  const results = query ? searchTools(query, 24) : [];

  return (
    <main className="mx-auto max-w-5xl px-4 py-16">
      <h1 className="text-3xl font-extrabold text-slate-900">Search tools</h1>
      <div className="mt-6">
        <SearchBar />
      </div>

      {query && (
        <p className="mt-10 text-slate-600">
          {results.length} {results.length === 1 ? "result" : "results"} for &ldquo;{query}&rdquo;
        </p>
      )}

      {results.length > 0 && (
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      )}

      {query && results.length === 0 && (
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 text-slate-600">
          <p>No tools matched your search. Try a shorter word, a category such as &ldquo;PDF&rdquo;, or browse the home page.</p>
          <p className="mt-3">
            Is a tool missing? <Link href="/contact" className="text-indigo-600 underline">Suggest it here</Link>.
          </p>
        </div>
      )}
    </main>
  );
}
