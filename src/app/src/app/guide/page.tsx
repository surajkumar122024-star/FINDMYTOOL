import type { Metadata } from "next";
import Link from "next/link";
import { collections } from "@/data/collections";
import { SITE_URL } from "@/data/site";

export const metadata: Metadata = {
  title: "How to choose the right online tool",
  description:
    "A plain guide to choosing online tools: how to compare options, what Free and Paid labels mean, how FindMyTool researches tools and what to watch out for.",
  alternates: { canonical: `${SITE_URL}/guide` },
};

const steps = [
  {
    title: "Write down the job first",
    text: "Start with the task, not the tool. \u201CCompress 20 photos for my website\u201D leads you to a different tool than \u201Cedit a photo in detail\u201D. A clear job makes comparing options much easier.",
  },
  {
    title: "Shortlist two or three",
    text: "Use the search box or a category page to find a few options. More than three makes comparing slow. Each tool page lists alternatives so you can see the neighbours.",
  },
  {
    title: "Check what is free",
    text: "Many tools are free to start but limit files, exports or daily use. Look for the limits before you build a habit around a tool, and check whether the free plan allows commercial use.",
  },
  {
    title: "Try it on a real task",
    text: "Test your shortlist on something you actually need to do. Ten minutes with a real file tells you more than any feature list.",
  },
  {
    title: "Read the pros and cons",
    text: "Every listing here has a short pros and cons section. Pay attention to the cons: they are often the deciding factor, such as a limit you will hit quickly or a learning curve.",
  },
  {
    title: "Confirm on the official site",
    text: "Prices, plans and features change often. Before you pay or sign up, confirm the details on the tool\u2019s own website. Use the Visit button on any tool page.",
  },
];

const labels = [
  { label: "Free", text: "The tool is free to use. Some free tools still show ads or ask for donations." },
  { label: "Free / Paid", text: "There is a free plan or free trial, and paid plans unlock more features or higher limits." },
  { label: "Paid", text: "You need to pay to use it, though there may be a short trial. Check the official site for current plans." },
];

const redFlags = [
  "It asks for more permissions or personal details than the job needs.",
  "It has no privacy policy, or the policy does not say what happens to files you upload.",
  "It promises unrealistic results, such as guaranteed rankings or income.",
  "You cannot find out the price without entering payment details.",
  "It is hard to cancel, or the cancellation steps are hidden.",
];

export default function GuidePage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 text-slate-800 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">How to choose the right online tool</h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        There are thousands of online tools and most do roughly the same few things. This guide shows how to pick one
        without wasting time, and explains how the listings on FindMyTool are written.
      </p>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">A six-step way to decide</h2>
      <ol className="mt-6 space-y-5">
        {steps.map((s, i) => (
          <li key={s.title} className="flex gap-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
              {i + 1}
            </span>
            <div>
              <h3 className="font-semibold text-slate-900">{s.title}</h3>
              <p className="mt-1 leading-relaxed text-slate-600">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">What the pricing labels mean</h2>
      <dl className="mt-6 space-y-4">
        {labels.map((l) => (
          <div key={l.label} className="rounded-xl border border-slate-200 bg-white p-4">
            <dt className="font-semibold text-slate-900">{l.label}</dt>
            <dd className="mt-1 text-slate-600">{l.text}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-sm text-slate-500">
        Labels are a snapshot when the listing was written. Vendors change plans without notice.
      </p>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">How we review a tool</h2>
      <p className="mt-4 leading-relaxed text-slate-600">
        Each listing is drafted from public information on the tool&apos;s official website and, for pricing, its
        official pricing or help pages. We do not run lab tests or collect user votes. The editor’s rating on each tool is a personal opinion out of 5, not an average of user votes. When a
        listing&apos;s pricing model has been compared with the official site, the tool page shows the month it was
        checked. Listings cannot be bought, and tools cannot pay to change what we write. Read the full{" "}
        <Link href="/methodology" className="text-indigo-600 underline">methodology</Link>, the{" "}
        <Link href="/about" className="text-indigo-600 underline">about page</Link> and the{" "}
        <Link href="/disclaimer" className="text-indigo-600 underline">disclaimer</Link>.
      </p>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">Warning signs to watch for</h2>
      <ul className="mt-4 list-disc space-y-2 pl-6 text-slate-600">
        {redFlags.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>
      <p className="mt-4 leading-relaxed text-slate-600">
        When you upload files to an online converter or editor, assume the file leaves your device. Avoid uploading
        documents with passwords, ID numbers, medical or financial details.
      </p>

      <h2 className="mt-12 text-2xl font-bold text-slate-900">Start with a list for your goal</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {collections.map((c) => (
          <li key={c.slug}>
            <Link
              href={`/best/${c.slug}`}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-indigo-200 hover:shadow-sm"
            >
              <span className="text-xl">{c.icon}</span>
              <span className="text-sm font-semibold text-slate-900">{c.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
