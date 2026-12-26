import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import toolsData from "@/data/tools.json";
import { collections, getCollection } from "@/data/collections";
import ToolCard from "@/components/ToolCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Tool } from "@/types";
import { SITE_URL } from "@/data/site";

const tools = toolsData as Tool[];

export const dynamicParams = false;

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = getCollection(slug);
  if (!c) return {};
  return {
    title: c.title,
    description: c.blurb,
    alternates: { canonical: `${SITE_URL}/best/${c.slug}` },
  };
}

export default async function BestPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = getCollection(slug);
  if (!c) notFound();
  const list = c.tools
    .map((s) => tools.find((t) => t.slug === s))
    .filter((t): t is Tool => Boolean(t));

  return (
    <main className="mx-auto max-w-5xl px-4 py-16">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "All Tools", href: "/tools" }, { name: c.title }]} />
      <h1 className="mt-6 text-3xl font-extrabold text-slate-900 sm:text-4xl">
        <span className="mr-2">{c.icon}</span>
        {c.title}
      </h1>
      <p className="mt-4 max-w-3xl leading-relaxed text-slate-600">{c.intro}</p>
      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>
      <p className="mt-10 text-sm text-slate-500">
        Not sure how to choose? Read our <Link href="/guide" className="text-indigo-600 underline">guide to picking the right tool</Link>.
      </p>
    </main>
  );
}
