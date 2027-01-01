import type { Metadata } from "next";
import Link from "next/link";
import toolsData from "@/data/tools.json";
import { comparisons, pairSlug } from "@/data/comparisons";
import { SITE_URL } from "@/data/site";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Tool } from "@/types";

const tools = toolsData as Tool[];
const nameOf = (slug: string) => tools.find((t) => t.slug === slug)?.name ?? slug;
const catOf = (slug: string) => tools.find((t) => t.slug === slug)?.category ?? "Other";

export const metadata: Metadata = {
  title: "Compare online tools side by side",
  description: "Head-to-head comparisons of popular online tools: plans, prices, pros, cons and who each one suits.",
  alternates: { canonical: `${SITE_URL}/compare` },
};

export default function CompareIndex() {
  const groups = new Map<string, typeof comparisons>();
  for (const c of comparisons) {
    const cat = catOf(c.a);
    groups.set(cat, [...(groups.get(cat) ?? []), c]);
  }
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Compare" }]} />
      <h1 className="mt-6 text-3xl font-extrabold text-slate-900 sm:text-4xl">Compare tools side by side</h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-slate-600">
        {comparisons.length} head-to-head comparisons of tools that compete. Each page shows plans and US prices (checked
        December 2026), pros, cons and when to choose which.
      </p>
      {[...groups.entries()].map(([cat, list]) => (
        <section key={cat} className="mt-10">
          <h2 className="text-xl font-bold text-slate-900">{cat}</h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {list.map((c) => (
              <li key={pairSlug(c)}>
                <Link
                  href={`/compare/${pairSlug(c)}`}
                  className="block rounded-xl border border-slate-200 bg-white p-4 font-semibold text-slate-900 transition hover:border-indigo-200 hover:text-indigo-600"
                >
                  {nameOf(c.a)} vs {nameOf(c.b)}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
