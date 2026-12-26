import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/data/site";

export const metadata: Metadata = {
  title: "About FindMyTool",
  description: "What FindMyTool is, who runs it, how tools are reviewed and how the site is funded.",
  alternates: { canonical: `${SITE_URL}/about` },
};

const principles = [
  { t: "Plain language", d: "Every listing explains what a tool does and who it suits without hype." },
  { t: "Pros and cons", d: "We always include the downsides, such as limits on free plans." },
  { t: "Honest labels", d: "Free, Paid and Free / Paid labels, with a reminder to confirm on the official site." },
  { t: "Independent", d: "Companies cannot pay to be listed or to change their score." },
];

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 text-slate-800 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">About FindMyTool</h1>
      <p className="mt-5 text-lg leading-relaxed text-slate-600">
        FindMyTool is a small, independent directory of online tools for writing, design, coding, video, audio, SEO and
        productivity. The goal is simple: help you compare options quickly and pick a tool that fits your task.
      </p>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">Who runs it</h2>
      <p className="mt-3 leading-relaxed">
        FindMyTool is created and maintained by Suraj Kumar, who writes and edits the listings. It is a one-person
        project, which is why the directory is small and grows steadily rather than listing thousands of tools.
      </p>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">What you will find</h2>
      <p className="mt-3 leading-relaxed">
        Each tool has its own page with an overview, a best-for list, pros, cons and alternatives. You can browse by
        category, use curated lists for specific goals, or use search. New to choosing tools? Read the{" "}
        <Link href="/guide" className="text-indigo-600 underline">guide</Link>.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {principles.map((p) => (
          <div key={p.t} className="rounded-xl border border-slate-200 bg-white p-5">
            <h3 className="font-semibold text-slate-900">{p.t}</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">{p.d}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">How tools are chosen</h2>
      <p className="mt-3 leading-relaxed">
        Tools are added when they are useful, well known or well regarded in their category. Each listing is written
        from the official website and, where a free plan exists, from trying the product. Editor&apos;s scores are a
        personal rating, not a user vote.
      </p>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">How the site is funded</h2>
      <p className="mt-3 leading-relaxed">
        The site may show advertising, including Google AdSense, to cover running costs. Ads are not part of the
        reviews, and tools cannot buy a listing or a better score. Read the{" "}
        <Link href="/disclaimer" className="text-indigo-600 underline">disclaimer</Link> and{" "}
        <Link href="/privacy" className="text-indigo-600 underline">privacy policy</Link> for details.
      </p>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">Get in touch</h2>
      <p className="mt-3 leading-relaxed">
        Want to suggest a tool or report a mistake? Visit the{" "}
        <Link href="/contact" className="text-indigo-600 underline">contact page</Link>.
      </p>
    </main>
  );
}
