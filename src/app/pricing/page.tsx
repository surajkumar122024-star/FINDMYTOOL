import type { Metadata } from "next";
import Link from "next/link";
import toolsData from "@/data/tools.json";
import { pricing, PRICING_AS_OF } from "@/data/pricing";
import { SITE_URL } from "@/data/site";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Tool } from "@/types";

const tools = toolsData as Tool[];

export const metadata: Metadata = {
  title: "Pricing comparison of online tools",
  description:
    "Compare the pricing model and starting price of online tools in one table. Free, Free / Paid and Paid labels with prices where we have checked them.",
  alternates: { canonical: `${SITE_URL}/pricing` },
};

export default function PricingPage() {
  const sorted = [...tools].sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
  const withPrices = tools.filter((t) => pricing[t.slug]).length;

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Pricing comparison" }]} />
      <h1 className="mt-6 text-3xl font-extrabold text-slate-900 sm:text-4xl">Pricing comparison</h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-slate-600">
        Pricing model and starting price for every tool in the directory. Plan details are shown for {withPrices} of{" "}
        {tools.length} tools, as of {PRICING_AS_OF}. A few vendors do not publish clear US dollar prices, so check their
        official site. Prices are in US dollars and change often.
      </p>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full min-w-[560px] text-left text-sm">
          <caption className="sr-only">Pricing comparison of online tools</caption>
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">Tool</th>
              <th scope="col" className="px-4 py-3 font-semibold">Category</th>
              <th scope="col" className="px-4 py-3 font-semibold">Pricing model</th>
              <th scope="col" className="px-4 py-3 font-semibold">Starting price</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((t) => (
              <tr key={t.id} className="border-t border-slate-100">
                <th scope="row" className="px-4 py-3 font-medium">
                  <Link href={`/tools/${t.slug}`} className="text-indigo-600 hover:underline">{t.name}</Link>
                </th>
                <td className="px-4 py-3 text-slate-600">{t.category}</td>
                <td className="px-4 py-3 text-slate-700">{t.pricing}</td>
                <td className="px-4 py-3 text-slate-700">{pricing[t.slug]?.from ?? <span className="text-slate-400">See official site</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-xs text-slate-500">
        &ldquo;Starting price&rdquo; is the lowest listed price, or Free when a free plan exists. Taxes, regional pricing and
        billing period can change what you pay. Read the <Link href="/methodology" className="underline">methodology</Link>.
      </p>
    </main>
  );
}
