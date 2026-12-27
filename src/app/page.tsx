import SearchBar from "@/components/SearchBar";
import Link from "next/link";
import { SITE_URL } from "@/data/site";
import ToolCard from "@/components/ToolCard";
import CategoryCard from "@/components/CategoryCard";
import StatsSection from "@/components/StatsSection";
import toolsData from "@/data/tools.json";
import { collections } from "@/data/collections";
import { popularSlugs } from "@/data/curation";
import { Tool, Category } from "@/types";

const faqs = [
  {
    q: "What is FindMyTool?",
    a: "FindMyTool is an independent directory of online tools. Every listing has an overview, a best-for list, pros, cons and alternatives so you can compare options before you sign up.",
  },
  {
    q: "How are tools chosen and described?",
    a: "Tools are added when they are well known or useful in their category. Each listing is drafted from public information on the tool’s official website, and a listing shows a \u201Cpricing checked\u201D note when its pricing model has been compared with the official site. We do not run lab tests, and the editor’s rating is a personal opinion. See the methodology page for the full approach.",
  },
  {
    q: "Are the tools free?",
    a: "Some are, many have a free plan with limits, and some are paid only. Each card shows a Free, Free / Paid or Paid label. Plans change often, so confirm on the official site.",
  },
  {
    q: "Can tools pay to be listed or change what you write?",
    a: "No. Listings are not for sale and tools cannot pay to change what we write. The site may show ads, such as Google AdSense, but ads do not decide what is listed or how it is described.",
  },
  {
    q: "What does the editor’s rating mean?",
    a: "It is a personal rating out of 5 by the site editor, based on public information. It is not an average of user votes and not the result of lab tests, so treat it as a rough guide and read the pros and cons.",
  },
  {
    q: "How do I suggest a tool or report a mistake?",
    a: "Use the contact page. Send the tool name and website, or the page address and what needs fixing.",
  },
];

export default function Home() {
  const siteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "FindMyTool",
    url: SITE_URL,
  };
  const tools: Tool[] = toolsData as Tool[];

  const categories: Category[] = [
    {
      name: "AI Tools",
      slug: "ai-tools",
      iconName: "ai",
      description: "Chatbots, copywriters, and generative art models.",
      count: tools.filter((t) => t.category === "AI Tools").length,
    },
    {
      name: "Image Tools",
      slug: "image-tools",
      iconName: "image",
      description: "Image compressors, vector editors, background removers.",
      count: tools.filter((t) => t.category === "Image Tools").length,
    },
    {
      name: "PDF Tools",
      slug: "pdf-tools",
      iconName: "pdf",
      description: "PDF editors, converters, compressors, document utilities.",
      count: tools.filter((t) => t.category === "PDF Tools").length,
    },
    {
      name: "Video Tools",
      slug: "video-tools",
      iconName: "video",
      description: "Screen recorders, video editors, production helpers.",
      count: tools.filter((t) => t.category === "Video Tools").length,
    },
    {
      name: "Audio Tools",
      slug: "audio-tools",
      iconName: "audio",
      description: "Text-to-speech generators and voice editors.",
      count: tools.filter((t) => t.category === "Audio Tools").length,
    },
    {
      name: "Writing Tools",
      slug: "writing-tools",
      iconName: "writing",
      description: "AI writing assistants, grammar checkers, translators.",
      count: tools.filter((t) => t.category === "Writing Tools").length,
    },
    {
      name: "Coding Tools",
      slug: "coding-tools",
      iconName: "code",
      description: "AI code editors, prompt-to-UI platforms, environments.",
      count: tools.filter((t) => t.category === "Coding Tools").length,
    },
    {
      name: "SEO Tools",
      slug: "seo-tools",
      iconName: "seo",
      description: "Rank trackers, backlink checkers, content audit tools.",
      count: tools.filter((t) => t.category === "SEO Tools").length,
    },
    {
      name: "Marketing Tools",
      slug: "marketing-tools",
      iconName: "marketing",
      description: "Email automation platforms and digital marketing suites.",
      count: tools.filter((t) => t.category === "Marketing Tools").length,
    },
    {
      name: "Productivity Tools",
      slug: "productivity-tools",
      iconName: "productivity",
      description: "Wiki platforms, workspace layouts, and agile trackers.",
      count: tools.filter((t) => t.category === "Productivity Tools").length,
    },
  ];

  const trendingTools = popularSlugs
    .map((slug) => tools.find((t) => t.slug === slug))
    .filter((t): t is Tool => Boolean(t))
    .slice(0, 4);
  const shown = new Set(trendingTools.map((t) => t.id));
  const take = (list: Tool[], n: number) => {
    const picked = list.filter((t) => !shown.has(t.id)).slice(0, n);
    picked.forEach((t) => shown.add(t.id));
    return picked;
  };
  const freeTools = take(tools.filter((t) => t.pricing === "Free"), 4);
  const featuredAITools = take(tools.filter((t) => t.category === "AI Tools"), 4);
  const recentTools = take([...tools].sort((a, b) => Number(b.id) - Number(a.id)), 8);

  const popularSearches = ["ChatGPT", "Canva", "PDF", "Video editor", "SEO", "Notion", "Cursor"];

  // Category chips with emoji icons
  const categoryChips = [
    { name: "AI Tools", icon: "🤖", slug: "ai-tools" },
    { name: "Image Tools", icon: "🖼️", slug: "image-tools" },
    { name: "PDF Tools", icon: "📄", slug: "pdf-tools" },
    { name: "Video Tools", icon: "🎬", slug: "video-tools" },
    { name: "Audio Tools", icon: "🎵", slug: "audio-tools" },
    { name: "Writing Tools", icon: "✍️", slug: "writing-tools" },
    { name: "Coding Tools", icon: "💻", slug: "coding-tools" },
    { name: "SEO Tools", icon: "📈", slug: "seo-tools" },
    { name: "Marketing", icon: "📣", slug: "marketing-tools" },
    { name: "Productivity", icon: "⚡", slug: "productivity-tools" },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      <main className="flex-1">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }} />
        {/* ─── HERO ─────────────────────────────────────────────────────── */}
        <section
          className="relative overflow-hidden pb-20 pt-20 sm:pb-28 sm:pt-28"
          style={{
            background:
              "linear-gradient(160deg, #EFF6FF 0%, #F5F3FF 40%, #FFFFFF 100%)",
          }}
        >
          {/* Decorative blobs */}
          <div className="pointer-events-none absolute -top-24 -left-24 h-[500px] w-[500px] rounded-full bg-blue-400/10 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 h-[500px] w-[500px] rounded-full bg-violet-400/10 blur-[100px]" />
          <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[300px] w-[600px] rounded-full bg-indigo-300/8 blur-[80px]" />

          <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50/80 px-4 py-1.5 text-xs font-semibold text-blue-700 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-500" />
              A curated directory of online tools
            </div>

            {/* Headline */}
            <h1 className="mt-7 text-[2.6rem] font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
              Find the Right{" "}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
                AI &amp; Online Tools
              </span>
            </h1>

            {/* Sub-headline */}
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-500 sm:text-xl">
              Browse tools for AI, design, coding, video, audio, SEO and
              productivity. Every listing has pros, cons and alternatives.
            </p>

{/* Search Bar */}
<div className="mx-auto mt-10 max-w-2xl">
  <SearchBar />
</div>

              {/* Colorful Category Chips with icons */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                {categoryChips.map((chip) => (
                  <Link
                    key={chip.slug}
                    href={`/category/${chip.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/70 bg-white/80 px-3.5 py-1.5 text-[11px] font-semibold text-slate-600 shadow-sm backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 hover:shadow-md"
                  >
                    <span>{chip.icon}</span>
                    {chip.name}
                  </Link>
                ))}
              </div>

            <p className="mt-6 text-sm text-slate-500">
              Popular searches:{" "}
              {popularSearches.map((term, i) => (
                <span key={term}>
                  <Link href={`/search?q=${encodeURIComponent(term)}`} className="font-medium text-blue-600 hover:underline">
                    {term}
                  </Link>
                  {i < popularSearches.length - 1 ? ", " : ""}
                </span>
              ))}
            </p>

            {/* Animated Stats */}
            <StatsSection toolCount={tools.length} categoryCount={categories.length} />
          </div>
        </section>

        {/* ─── CATEGORIES ──────────────────────────────────────────────── */}
        <section
          id="categories"
          className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
        >
          <div className="mb-8 flex flex-col gap-1 text-center md:text-left">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Browse by Category
            </h2>
            <p className="text-sm text-slate-500 sm:text-base">
              Explore tools across 10 categories.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {categories.map((cat) => (
              <CategoryCard key={cat.slug} category={cat} />
            ))}
          </div>
        </section>

        {/* ─── TRENDING TOOLS ──────────────────────────────────────────── */}
        <section
          id="trending"
          className="border-t border-slate-100 bg-gradient-to-b from-slate-50/60 to-white py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-1 md:flex-row md:items-end md:justify-between">
              <div>
                <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-orange-600">
                  ⭐ Popular picks
                </div>
                <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  Popular tools
                </h2>
                <p className="mt-1 text-sm text-slate-500 sm:text-base">
                  Well-known tools, picked by the editor.
                </p>
              </div>
              <Link
                href="/tools"
                className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
              >
                View all tools →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {trendingTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          </div>
        </section>

        {/* ─── FEATURED AI TOOLS ───────────────────────────────────────── */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-1 md:flex-row md:items-end md:justify-between">
              <div>
                <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-violet-50 px-3 py-1 text-xs font-bold text-violet-600">
                  🤖 AI Spotlight
                </div>
                <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  Featured AI Tools
                </h2>
                <p className="mt-1 text-sm text-slate-500 sm:text-base">
                  AI assistants and generators in the directory.
                </p>
              </div>
              <Link
                href="/category/ai-tools"
                className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
              >
                Browse AI tools →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featuredAITools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          </div>
        </section>

        {/* ─── FIND BY GOAL ────────────────────────────────────────────── */}
        <section id="goals" className="border-t border-slate-100 bg-gradient-to-b from-slate-50/60 to-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-1">
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">Find tools by goal</h2>
              <p className="text-sm text-slate-500 sm:text-base">Short, curated lists for the way you work.</p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {collections.map((c) => (
                <Link
                  key={c.slug}
                  href={`/best/${c.slug}`}
                  className="group flex items-start gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-blue-100 hover:shadow-md"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-2xl">{c.icon}</span>
                  <span>
                    <span className="block text-base font-bold text-slate-900 group-hover:text-blue-600">{c.title.replace("Best Tools for ", "")}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-slate-500">{c.blurb}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ─── FREE TOOLS ──────────────────────────────────────────────── */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-1">
              <div className="mb-2 inline-flex w-fit items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-600">
                Free
              </div>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">Completely free tools</h2>
              <p className="text-sm text-slate-500 sm:text-base">No paid plan needed for the core product.</p>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {freeTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          </div>
        </section>

        {/* ─── RECENTLY ADDED ──────────────────────────────────────────── */}
        <section id="featured" className="border-t border-slate-100 bg-gradient-to-b from-slate-50/60 to-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-1">
              <div className="mb-2 inline-flex w-fit items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-orange-600">
                New
              </div>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">Recently added</h2>
              <p className="text-sm text-slate-500 sm:text-base">The newest listings in the directory.</p>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {recentTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          </div>
        </section>

        <div className="pb-4 text-center">
          <Link href="/tools" className="inline-block rounded-xl bg-slate-900 px-6 py-3 text-sm font-bold text-white transition hover:bg-slate-700">
            Browse all {tools.length} tools
          </Link>
        </div>

        {/* ─── HOW IT WORKS ────────────────────────────────────────────── */}
        <section className="py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">How FindMyTool works</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {[
                { n: "1", t: "Search or browse", d: "Type what you need or pick a category or goal." },
                { n: "2", t: "Compare options", d: "Read the overview, pros, cons and alternatives on each tool page." },
                { n: "3", t: "Visit the official site", d: "Confirm current plans and prices, then sign up with confidence." },
              ].map((step) => (
                <div key={step.n} className="rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-sm">
                  <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">{step.n}</span>
                  <h3 className="mt-4 font-bold text-slate-900">{step.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">{step.d}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-center text-sm text-slate-500">
              New to this? Read the <Link href="/guide" className="font-semibold text-blue-600 hover:underline">guide to choosing the right tool</Link>.
            </p>
          </div>
        </section>

        {/* ─── WHY FINDMYTOOL ──────────────────────────────────────────── */}
        <section id="about" className="border-t border-slate-100 bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Why Choose{" "}
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  FindMyTool?
                </span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-500 sm:text-lg">
                Every listing is written for people choosing between tools: what it does, who it suits and what to watch out for.
              </p>
            </div>

            <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  icon: "✅",
                  bg: "bg-blue-50",
                  title: "Sourced from official sites",
                  desc: "Listings draw on each tool’s own website and pricing page, with pros, cons and alternatives.",
                },
                {
                  icon: "⚡",
                  bg: "bg-emerald-50",
                  title: "Easy to compare",
                  desc: "Every tool page links to similar tools so you can compare options quickly.",
                },
                {
                  icon: "💰",
                  bg: "bg-violet-50",
                  title: "Pricing Transparency",
                  desc: "Free, Paid and Free / Paid labels, with a reminder to confirm current plans on the official site.",
                },
              ].map((f) => (
                <div
                  key={f.title}
                  className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-md"
                >
                  <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl text-xl ${f.bg}`}>
                    {f.icon}
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── METHODOLOGY ─────────────────────────────────────────────── */}
        <section id="methodology" className="border-t border-slate-100 py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">How we compare tools</h2>
            <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-slate-500 sm:text-base">
              No paid placements. Each listing answers the same questions so tools are easy to compare. Ratings are the editor’s personal opinion.
            </p>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { t: "What it does", d: "A plain description of the tool’s main job and who it suits." },
                { t: "What it costs", d: "Free, Free / Paid or Paid, checked against the official pricing page where we say so." },
                { t: "Trade-offs", d: "Pros and cons, including free-plan limits and learning curve." },
                { t: "Alternatives", d: "Similar tools to compare before you decide." },
              ].map((m) => (
                <div key={m.t} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                  <h3 className="font-bold text-slate-900">{m.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">{m.d}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-center text-sm">
              <Link href="/methodology" className="font-semibold text-blue-600 hover:underline">Read the full methodology</Link>
            </p>
          </div>
        </section>

        {/* ─── FAQ ─────────────────────────────────────────────────────── */}
        <section id="faq" className="border-t border-slate-100 bg-slate-50/60 py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">Frequently asked questions</h2>
            <div className="mt-8 space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="group rounded-xl border border-slate-200 bg-white p-5">
                  <summary className="cursor-pointer list-none font-semibold text-slate-900 marker:hidden">
                    {f.q}
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ─── SUGGEST A TOOL ──────────────────────────────────────────── */}
        <section className="py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-12 text-center text-white sm:px-12">
              <h2 className="text-2xl font-extrabold sm:text-3xl">Missing a tool?</h2>
              <p className="mx-auto mt-3 max-w-xl text-blue-100">
                Tell us which tool you would like to see listed. Every suggestion is read.
              </p>
              <Link
                href="/contact#suggest"
                className="mt-6 inline-block rounded-xl bg-white px-6 py-3 text-sm font-bold text-blue-700 transition hover:bg-blue-50"
              >
                Suggest a tool
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
