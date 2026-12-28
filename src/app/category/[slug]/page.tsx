import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import toolsData from "@/data/tools.json";
import ToolCard from "@/components/ToolCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import AdSlot from "@/components/AdSlot";
import { pricing, PRICING_AS_OF } from "@/data/pricing";
import { Tool } from "@/types";
import { SITE_URL } from "@/data/site";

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
    description: `${name} compared with pros, cons and alternatives.`,
    alternates: { canonical: `${SITE_URL}/category/${slug}` },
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
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "All Tools", href: "/tools" }, { name }]} />
      <h1 className="mt-6 text-3xl font-extrabold text-slate-900">{name}</h1>
      <p className="mt-2 text-slate-500">
        {list.length} {list.length === 1 ? "tool" : "tools"} listed in this category.
      </p>
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>
      {list.filter((t) => pricing[t.slug]).length >= 2 && (
        <section className="mt-12" aria-labelledby="compare">
          <h2 id="compare" className="text-xl font-bold text-slate-900">Pricing at a glance</h2>
          <div className="mt-3 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full min-w-[420px] text-left text-sm">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Tool</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Pricing model</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Starting price</th>
                </tr>
              </thead>
              <tbody>
                {list.map((t) => (
                  <tr key={t.id} className="border-t border-slate-100">
                    <th scope="row" className="px-4 py-3 font-medium text-slate-900">{t.name}</th>
                    <td className="px-4 py-3 text-slate-700">{t.pricing}</td>
                    <td className="px-4 py-3 text-slate-700">{pricing[t.slug]?.from ?? <span className="text-slate-400">See official site</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-slate-500">US dollars, as of {PRICING_AS_OF}. Confirm on each official site. <Link href="/pricing" className="underline">Full pricing comparison</Link></p>
        </section>
      )}
      <AdSlot slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_INARTICLE} />
    </main>
  );
}
