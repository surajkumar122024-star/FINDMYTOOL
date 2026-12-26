import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import toolsData from "@/data/tools.json";
import ToolsDirectory from "@/components/ToolsDirectory";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE_URL } from "@/data/site";
import { Tool } from "@/types";

const tools = toolsData as Tool[];
const categories = Array.from(new Set(tools.map((t) => t.category)));

export const metadata: Metadata = {
  title: "All Tools Directory",
  description: `Browse all ${tools.length} reviewed online tools. Filter by category or pricing and compare pros, cons and alternatives.`,
  alternates: { canonical: `${SITE_URL}/tools` },
};

export default function ToolsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "All Tools" }]} />
      <h1 className="mt-6 text-3xl font-extrabold text-slate-900 sm:text-4xl">All tools directory</h1>
      <p className="mt-3 max-w-2xl text-slate-600">
        Every tool reviewed on FindMyTool, {tools.length} in total. Filter by category or pricing, then open a tool page to
        see its pros, cons and alternatives.
      </p>
      <div className="mt-8">
        {/* The fallback is real HTML links, so crawlers and no-JS visitors can reach every tool page. */}
        <Suspense
          fallback={
            <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {tools.map((t) => (
                <li key={t.id}>
                  <Link href={`/tools/${t.slug}`} className="text-indigo-600 hover:underline">
                    {t.name}
                  </Link>{" "}
                  <span className="text-sm text-slate-500">({t.category})</span>
                </li>
              ))}
            </ul>
          }
        >
          <ToolsDirectory tools={tools} categories={categories} />
        </Suspense>
      </div>
    </main>
  );
}
