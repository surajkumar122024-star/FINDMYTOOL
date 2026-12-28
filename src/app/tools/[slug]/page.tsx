import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import toolsData from "@/data/tools.json";
import { toolDetails } from "@/data/toolDetails";
import { SITE_URL } from "@/data/site";
import { Tool } from "@/types";
import ToolLogo from "@/components/ToolLogo";
import ToolCard from "@/components/ToolCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import AdSlot from "@/components/AdSlot";
import PricingTable from "@/components/PricingTable";
import { pricing } from "@/data/pricing";

const tools = toolsData as Tool[];
const toSlug = (name: string) => name.toLowerCase().replace(/\s+/g, "-");

export const dynamicParams = false;

export function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = tools.find((t) => t.slug === slug);
  if (!tool) return {};
  const title = `${tool.name}: overview, pros, cons and alternatives`;
  return {
    title,
    description: tool.shortDescription,
    alternates: { canonical: `${SITE_URL}/tools/${tool.slug}` },
    openGraph: { title, description: tool.shortDescription, url: `${SITE_URL}/tools/${tool.slug}` },
  };
}

function pricingAnswer(tool: Tool) {
  if (tool.pricing === "Free")
    return `${tool.name} is listed as free to use. Limits or optional extras can still apply, so check the official website for the current terms.`;
  if (tool.pricing === "Paid")
    return `${tool.name} is a paid product. Some vendors offer a trial, so check the official website for current plans and prices.`;
  return `${tool.name} has a free plan or trial, with paid plans that unlock more features or higher limits. Check the official website for what the free plan includes today.`;
}

export default async function ToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = tools.find((t) => t.slug === slug);
  if (!tool) notFound();

  const detail = toolDetails[tool.slug];
  const alternatives = (detail?.alternatives ?? [])
    .map((s) => tools.find((t) => t.slug === s))
    .filter((t): t is Tool => Boolean(t));

  // Related tools: listed alternatives first, then others from the same category.
  const related = [
    ...alternatives,
    ...tools.filter((t) => t.category === tool.category && t.id !== tool.id && !alternatives.some((a) => a.id === t.id)),
  ].slice(0, 3);

  const faqs = detail
    ? [
        { q: `Is ${tool.name} free?`, a: pricingAnswer(tool) },
        { q: `What is ${tool.name} best for?`, a: `${detail.bestFor.join("; ")}.` },
        { q: `What are the downsides of ${tool.name}?`, a: `${detail.cons.join("; ")}.` },
        {
          q: `What are alternatives to ${tool.name}?`,
          a: alternatives.length
            ? `Options we list include ${alternatives.map((a) => a.name).join(", ")}.`
            : `We do not list a close alternative yet. Browse the ${tool.category} category for similar tools.`,
        },
      ]
    : [];

  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: tool.category, href: `/category/${toSlug(tool.category)}` },
          { name: tool.name },
        ]}
      />

      <div className="mt-6 flex items-start gap-4">
        <ToolLogo name={tool.name} website={tool.website} size={64} />
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">{tool.name}</h1>
          <p className="mt-1 text-slate-500">{tool.category}</p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <span className="rounded-full bg-green-50 px-3 py-1 text-sm font-medium text-green-700">{tool.pricing}</span>
        <span className="rounded-full bg-yellow-50 px-3 py-1 text-sm font-medium text-yellow-700">
          Editor&apos;s rating: {tool.rating.toFixed(1)} / 5
        </span>
      </div>

      <p className="mt-6 text-lg leading-relaxed text-slate-700">{tool.shortDescription}</p>

      <dl className="mt-6 grid gap-3 rounded-2xl border border-slate-200 bg-white p-5 text-sm sm:grid-cols-2">
        <div>
          <dt className="font-semibold text-slate-500">Pricing model</dt>
          <dd className="mt-0.5 text-slate-900">{tool.pricing}</dd>
        </div>
        <div>
          <dt className="font-semibold text-slate-500">Category</dt>
          <dd className="mt-0.5 text-slate-900">{tool.category}</dd>
        </div>
        <div>
          <dt className="font-semibold text-slate-500">Official website</dt>
          <dd className="mt-0.5 text-slate-900">{new URL(tool.website).hostname.replace(/^www\./, "")}</dd>
        </div>
        <div>
          <dt className="font-semibold text-slate-500">Pricing check</dt>
          <dd className="mt-0.5 text-slate-900">
            {tool.pricingChecked ? `Pricing model checked in ${tool.pricingChecked}` : "Confirm current plans on the official site"}
          </dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="font-semibold text-slate-500">About the rating</dt>
          <dd className="mt-0.5 leading-relaxed text-slate-700">
            The editor&apos;s rating is a personal opinion. It is not based on user votes or lab tests. See the{" "}
            <Link href="/methodology" className="text-indigo-600 underline">methodology</Link>.
          </dd>
        </div>
        {tool.pricingNote && (
          <div className="sm:col-span-2">
            <dt className="font-semibold text-slate-500">Pricing note</dt>
            <dd className="mt-0.5 leading-relaxed text-slate-700">{tool.pricingNote}</dd>
          </div>
        )}
      </dl>

      {pricing[tool.slug] && <PricingTable info={pricing[tool.slug]} toolName={tool.name} />}

      {detail && (
        <>
          <h2 className="mt-10 text-xl font-bold text-slate-900">Overview</h2>
          <p className="mt-2 leading-relaxed text-slate-700">{detail.overview}</p>

          <h2 className="mt-8 text-xl font-bold text-slate-900">Best for</h2>
          <ul className="mt-2 list-disc space-y-1 pl-6 text-slate-700">
            {detail.bestFor.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Pros</h2>
              <ul className="mt-2 list-disc space-y-1 pl-6 text-slate-700">
                {detail.pros.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">Cons</h2>
              <ul className="mt-2 list-disc space-y-1 pl-6 text-slate-700">
                {detail.cons.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </div>

          <AdSlot slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_INARTICLE} />

          <h2 className="mt-8 text-xl font-bold text-slate-900">Frequently asked questions</h2>
          <div className="mt-3 space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="rounded-xl border border-slate-200 bg-white p-4">
                <summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </>
      )}

      <div className="mt-8 flex flex-wrap gap-2">
        {tool.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
            {tag}
          </span>
        ))}
      </div>

      <a
        href={tool.website}
        target="_blank"
        rel="noopener noreferrer nofollow"
        className="mt-8 inline-block rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 font-semibold text-white transition hover:opacity-90"
      >
        Visit {tool.name}
      </a>
      <p className="mt-4 text-sm text-slate-500">
        Plans and prices change often. Check the official site for current details. See our{" "}
        <Link href="/disclaimer" className="underline">disclaimer</Link>.
      </p>

      {related.length > 0 && (
        <section className="mt-14" aria-labelledby="related">
          <h2 id="related" className="text-xl font-bold text-slate-900">Related tools</h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            {related.map((t) => (
              <ToolCard key={t.id} tool={t} />
            ))}
          </div>
          <p className="mt-6 text-sm">
            <Link href={`/category/${toSlug(tool.category)}`} className="text-indigo-600 hover:underline">
              More {tool.category}
            </Link>
            {" · "}
            <Link href="/tools" className="text-indigo-600 hover:underline">All tools</Link>
          </p>
        </section>
      )}
    </main>
  );
}
