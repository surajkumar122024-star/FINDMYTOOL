import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import toolsData from "@/data/tools.json";
import ToolCard from "@/components/ToolCard";
import { Tool } from "@/types";

const tools = toolsData as Tool[];
const toSlug = (name: string) => name.toLowerCase().replace(/\s+/g, "-");
const categoryNames = Array.from(new Set(tools.map((t) => t.category)));

export const dynamicParams = false;

export function generateStaticParams() {
  return categoryNames.map((name) => ({ slug: toSlug(name) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const name = categoryNames.find((n) => toSlug(n) === slug);
  if (!name) return {};
  return {
    title: name,
    description: `Reviewed ${name.toLowerCase()} with pros, cons and alternatives.`,
    alternates: { canonical: `https://findmytool-eight.vercel.app/category/${slug}` },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const name = categoryNames.find((n) => toSlug(n) === slug);
  if (!name) notFound();
  const list = tools.filter((t) => t.category === name);

  return (
    <main className="max-w-5xl mx-auto px-4 py-16">
      <Link href="/" className="text-indigo-600 text-sm hover:underline">
        ← Back to Home
      </Link>
      <h1 className="mt-6 text-3xl font-extrabold text-slate-900">{name}</h1>
      <p className="mt-2 text-slate-500">
        {list.length} {list.length === 1 ? "tool" : "tools"} reviewed in this category.
      </p>
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>
    </main>
  );
}
