import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE_URL } from "@/data/site";

export const metadata: Metadata = {
  title: "Methodology: how FindMyTool compares tools",
  description:
    "How FindMyTool researches and describes online tools, what the pricing labels mean, what the editor’s rating is, and how corrections work.",
  alternates: { canonical: `${SITE_URL}/methodology` },
};

const criteria = [
  { t: "Purpose", d: "What the tool is for and which tasks it handles well." },
  { t: "Who it suits", d: "Typical users, such as students, developers, marketers or small teams." },
  { t: "Pricing model", d: "Whether it is free, free with paid upgrades, or paid only, and where the free plan is limited." },
  { t: "Trade-offs", d: "Pros and cons that matter when choosing, such as limits, learning curve or data handling." },
  { t: "Alternatives", d: "Similar tools worth comparing, linked from every listing." },
];

export default function MethodologyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 text-slate-800 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Methodology" }]} />
      <h1 className="mt-6 text-3xl font-extrabold text-slate-900 sm:text-4xl">How FindMyTool compares tools</h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        This page explains how listings are researched and written, what we do not do, and how to tell how much to
        trust a detail. We would rather be clear about the limits than make claims we cannot support.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">What FindMyTool is</h2>
      <p className="mt-3 leading-relaxed">
        FindMyTool is a directory that describes and compares online tools. We do not build the tools, sell them or run
        benchmark tests on them. Our job is to help you shortlist options and then send you to the official website.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">Where the information comes from</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed">
        <li>Each tool&apos;s official website, product pages and documentation.</li>
        <li>The official pricing page or help center, for pricing and trial details.</li>
        <li>Public information only. We do not use private data, paid reviews or insider material.</li>
      </ul>
      <p className="mt-3 leading-relaxed">
        Some listing text is drafted with the help of AI writing tools. Because of that, a detail is only treated as
        verified when the listing says so (see &ldquo;Pricing checks&rdquo; below). If you spot a mistake,{" "}
        <Link href="/contact" className="text-indigo-600 underline">tell us</Link> and we will correct it.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">What every listing covers</h2>
      <dl className="mt-4 grid gap-3 sm:grid-cols-2">
        {criteria.map((c) => (
          <div key={c.t} className="rounded-xl border border-slate-200 bg-white p-4">
            <dt className="font-semibold text-slate-900">{c.t}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-slate-600">{c.d}</dd>
          </div>
        ))}
      </dl>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">Pricing labels</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed">
        <li><strong>Free</strong>: the core product is free to use. Ads or optional extras may still exist.</li>
        <li><strong>Free / Paid</strong>: there is a free plan or free trial, and paid plans unlock more.</li>
        <li><strong>Paid</strong>: a paid plan is needed to use the product. A trial may exist.</li>
      </ul>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">Pricing checks</h2>
      <p className="mt-3 leading-relaxed">
        Vendors change plans often. When we have checked a tool&apos;s pricing model against its published plans, the tool
        page shows &ldquo;Pricing model checked in&rdquo; followed by the month. Listings without that line
        have not been re-checked recently, so treat the label as a starting point and confirm it on the official site
        before you pay. We do not list exact prices because they go out of date quickly.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">About the editor&apos;s rating</h2>
      <p className="mt-3 leading-relaxed">
        Each tool shows an &ldquo;editor&apos;s rating&rdquo; out of 5. It is the site editor&apos;s personal opinion of
        how well the tool fits its category, based on public information. It is <strong>not</strong> an average of user
        votes, it is not the result of lab tests or benchmarks, and it is not a guarantee of quality. Your own needs may
        rank tools differently, so use the rating only as a rough starting point and read the pros and cons.
      </p>
      <p className="mt-3 leading-relaxed">
        Ratings are not for sale. Tools cannot pay to raise a rating, and a rating changes only when the editor changes
        their view.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">Editor&apos;s notes</h2>
      <p className="mt-3 leading-relaxed">
        Some tool pages include an editor&apos;s note. A note headed &ldquo;From the editor&apos;s own use&rdquo; is based on
        the editor actually using the tool. A plain &ldquo;Editor&apos;s note&rdquo; is based on other checked information.
        Pages without a note have not been added to yet.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">Independence</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed">
        <li>Tools cannot pay to be listed or to change what we write.</li>
        <li>Links to tool websites are not affiliate links at the time of writing. If that changes, they will be marked and the <Link href="/disclaimer" className="text-indigo-600 underline">disclaimer</Link> updated.</li>
        <li>The site may show advertising, such as Google AdSense. Ads do not affect the content.</li>
        <li>Popular picks on the home page are editorial choices, not usage statistics.</li>
      </ul>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">Corrections</h2>
      <p className="mt-3 leading-relaxed">
        Factual errors are fixed when reported. We do not remove fair criticism at a vendor&apos;s request. See the{" "}
        <Link href="/contact" className="text-indigo-600 underline">contact page</Link>.
      </p>
    </main>
  );
}
