import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import toolsData from "@/data/tools.json";
import { toolDetails } from "@/data/toolDetails";
import { Tool } from "@/types";

const tools = toolsData as Tool[];
const SITE_URL = "https://findmytool-eight.vercel.app";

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

  return (
    <main className="max-w-3xl mx-auto px-4 py-16">
      <Link href="/" className="text-indigo-600 text-sm hover:underline">
        ← Back to Home
      </Link>

      <div className="mt-6 flex items-start gap-4">
        <div className="w-16 h-16 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-2xl shrink-0">
          {tool.name.charAt(0)}
        </div>
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">{tool.name}</h1>
          <p className="text-slate-500 mt-1">{tool.category}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mt-6">
        <span className="px-3 py-1 rounded-full bg-green-50 text-green-700 text-sm font-medium">
          {tool.pricing}
        </span>
        <span className="px-3 py-1 rounded-full bg-yellow-50 text-yellow-700 text-sm font-medium">
          Editor&apos;s score: {tool.rating}
        </span>
      </div>

      <p className="mt-6 text-lg text-slate-700 leading-relaxed">{tool.shortDescription}</p>

      {detail && (
        <>
          <h2 className="mt-10 text-xl font-bold text-slate-900">Overview</h2>
          <p className="mt-2 text-slate-700 leading-relaxed">{detail.overview}</p>

          <h2 className="mt-8 text-xl font-bold text-slate-900">Best for</h2>
          <ul className="mt-2 list-disc pl-6 text-slate-700 space-y-1">
            {detail.bestFor.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Pros</h2>
              <ul className="mt-2 list-disc pl-6 text-slate-700 space-y-1">
                {detail.pros.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">Cons</h2>
              <ul className="mt-2 list-disc pl-6 text-slate-700 space-y-1">
                {detail.cons.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </div>

          {alternatives.length > 0 && (
            <>
              <h2 className="mt-8 text-xl font-bold text-slate-900">Alternatives</h2>
              <ul className="mt-2 list-disc pl-6 text-slate-700 space-y-1">
                {alternatives.map((a) => (
                  <li key={a.slug}>
                    <Link href={`/tools/${a.slug}`} className="text-indigo-600 hover:underline">
                      {a.name}
                    </Link>
                    : {a.shortDescription}
                  </li>
                ))}
              </ul>
            </>
          )}
        </>
      )}

      <div className="flex flex-wrap gap-2 mt-8">
        {tool.tags.map((tag) => (
          <span key={tag} className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs">
            {tag}
          </span>
        ))}
      </div>

      <a
        href={tool.website}
        target="_blank"
        rel="noopener noreferrer nofollow"
        className="inline-block mt-8 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition"
      >
        Visit {tool.name}
      </a>
      <p className="mt-4 text-sm text-slate-500">
        Plans and prices change often. Check the official site for current details.
      </p>
    </main>
  );
}
