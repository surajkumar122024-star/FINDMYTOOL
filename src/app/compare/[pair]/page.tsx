import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import toolsData from "@/data/tools.json";
import { toolDetails } from "@/data/toolDetails";
import { pricing, PRICING_AS_OF } from "@/data/pricing";
import { comparisons, getComparison, pairSlug, comparisonsFor } from "@/data/comparisons";
import { SITE_URL } from "@/data/site";
import Breadcrumbs from "@/components/Breadcrumbs";
import ToolLogo from "@/components/ToolLogo";
import AdSlot from "@/components/AdSlot";
import { Tool } from "@/types";

const tools = toolsData as Tool[];
const find = (slug: string) => tools.find((t) => t.slug === slug);

export const dynamicParams = false;

export function generateStaticParams() {
  return comparisons.map((c) => ({ pair: pairSlug(c) }));
}

export async function generateMetadata({ params }: { params: Promise<{ pair: string }> }): Promise<Metadata> {
  const { pair } = await params;
  const c = getComparison(pair);
  const a = c && find(c.a);
  const b = c && find(c.b);
  if (!c || !a || !b) return {};
  const title = `${a.name} vs ${b.name}: plans, prices, pros and cons`;
  return {
    title,
    description: c.key,
    alternates: { canonical: `${SITE_URL}/compare/${pair}` },
    openGraph: { title, description: c.key, url: `${SITE_URL}/compare/${pair}` },
  };
}

function Column({ tool, items }: { tool: Tool; items: string[] }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <h3 className="font-bold text-slate-900">Choose {tool.name} if&hellip;</h3>
      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  );
}

export default async function ComparePage({ params }: { params: Promise<{ pair: string }> }) {
  const { pair } = await params;
  const c = getComparison(pair);
  const a = c && find(c.a);
  const b = c && find(c.b);
  if (!c || !a || !b) notFound();

  const da = toolDetails[a.slug];
  const db = toolDetails[b.slug];
  const pa = pricing[a.slug];
  const pb = pricing[b.slug];
  const host = (t: Tool) => new URL(t.website).hostname.replace(/^www\./, "");

  const rows: { label: string; va: string; vb: string }[] = [
    { label: "Category", va: a.category, vb: b.category },
    { label: "Pricing model", va: a.pricing, vb: b.pricing },
    { label: "Starting price", va: pa?.from ?? "See official site", vb: pb?.from ?? "See official site" },
    { label: "Best for", va: da?.bestFor.join("; ") ?? "", vb: db?.bestFor.join("; ") ?? "" },
    { label: "Official site", va: host(a), vb: host(b) },
  ];

  const related = [...comparisonsFor(a.slug), ...comparisonsFor(b.slug)]
    .filter((x) => pairSlug(x) !== pair)
    .filter((x, i, arr) => arr.findIndex((y) => pairSlug(y) === pairSlug(x)) === i)
    .slice(0, 4);

  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Compare", href: "/compare" },
          { name: `${a.name} vs ${b.name}` },
        ]}
      />

      <h1 className="mt-6 text-3xl font-extrabold text-slate-900 sm:text-4xl">
        {a.name} vs {b.name}
      </h1>
      <p className="mt-2 text-slate-500">Plans, prices, pros and cons. Prices are US dollars, checked {PRICING_AS_OF}.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {[a, b].map((t) => (
          <Link
            key={t.slug}
            href={`/tools/${t.slug}`}
            className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-indigo-200"
          >
            <ToolLogo name={t.name} website={t.website} size={44} />
            <span>
              <span className="block font-bold text-slate-900">{t.name}</span>
              <span className="mt-0.5 block text-sm leading-relaxed text-slate-600">{t.shortDescription}</span>
            </span>
          </Link>
        ))}
      </div>

      <h2 className="mt-10 text-xl font-bold text-slate-900">The key difference</h2>
      <p className="mt-2 leading-relaxed text-slate-700">{c.key}</p>

      <h2 className="mt-10 text-xl font-bold text-slate-900">At a glance</h2>
      <div className="mt-3 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full table-fixed text-left text-sm">
          <caption className="sr-only">{a.name} and {b.name} compared</caption>
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th scope="col" className="w-[22%] px-3 py-3 font-semibold sm:w-[20%] sm:px-4"><span className="sr-only">Feature</span></th>
              <th scope="col" className="px-3 py-3 font-semibold sm:px-4">{a.name}</th>
              <th scope="col" className="px-3 py-3 font-semibold sm:px-4">{b.name}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-t border-slate-100 align-top">
                <th scope="row" className="px-3 py-3 text-xs font-medium text-slate-500 sm:px-4 sm:text-sm">{r.label}</th>
                <td className="break-words px-3 py-3 text-slate-800 sm:px-4">{r.va}</td>
                <td className="break-words px-3 py-3 text-slate-800 sm:px-4">{r.vb}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-10 text-xl font-bold text-slate-900">Plans and prices</h2>
      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        {[
          { t: a, p: pa },
          { t: b, p: pb },
        ].map(({ t, p }) => (
          <div key={t.slug} className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="font-bold text-slate-900">{t.name}</h3>
            {p ? (
              <>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                  {p.plans.map((pl) => (
                    <li key={pl.name}>
                      <span className="font-semibold text-slate-900">{pl.name}:</span> {pl.price}
                    </li>
                  ))}
                </ul>
                {p.note && <p className="mt-3 text-xs leading-relaxed text-slate-500">{p.note}</p>}
              </>
            ) : (
              <p className="mt-2 text-sm text-slate-600">See the official site for current plans.</p>
            )}
          </div>
        ))}
      </div>
      <p className="mt-2 text-xs text-slate-500">
        Taxes, regional pricing and billing period can change what you pay. Always confirm on the official website.
      </p>

      <AdSlot slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_INARTICLE} />

      <h2 className="mt-10 text-xl font-bold text-slate-900">Pros and cons</h2>
      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        {[
          { t: a, d: da },
          { t: b, d: db },
        ].map(({ t, d }) => (
          <div key={t.slug} className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="font-bold text-slate-900">{t.name}</h3>
            {d && (
              <>
                <p className="mt-3 text-sm font-semibold text-green-700">Pros</p>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-slate-700">
                  {d.pros.map((x) => <li key={x}>{x}</li>)}
                </ul>
                <p className="mt-3 text-sm font-semibold text-red-700">Cons</p>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-slate-700">
                  {d.cons.map((x) => <li key={x}>{x}</li>)}
                </ul>
              </>
            )}
          </div>
        ))}
      </div>

      <h2 className="mt-10 text-xl font-bold text-slate-900">Which should you choose?</h2>
      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        <Column tool={a} items={c.chooseA} />
        <Column tool={b} items={c.chooseB} />
      </div>
      <p className="mt-4 text-sm text-slate-500">
        This is an editorial comparison based on public information, not a test. See the{" "}
        <Link href="/methodology" className="text-indigo-600 underline">methodology</Link>.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        {[a, b].map((t) => (
          <a
            key={t.slug}
            href={t.website}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Visit {t.name}
          </a>
        ))}
      </div>

      {related.length > 0 && (
        <section className="mt-12" aria-labelledby="more">
          <h2 id="more" className="text-xl font-bold text-slate-900">More comparisons</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {related.map((x) => (
              <li key={pairSlug(x)}>
                <Link href={`/compare/${pairSlug(x)}`} className="text-indigo-600 hover:underline">
                  {find(x.a)?.name} vs {find(x.b)?.name}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm">
            <Link href="/compare" className="text-indigo-600 hover:underline">All comparisons</Link>
            {" · "}
            <Link href="/pricing" className="text-indigo-600 hover:underline">Pricing comparison</Link>
          </p>
        </section>
      )}
    </main>
  );
}
