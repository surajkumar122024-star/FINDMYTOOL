import Link from "next/link";
import toolsData from "@/data/tools.json";
import { collections } from "@/data/collections";
import { CONTACT_EMAIL, HAS_CONTACT_EMAIL } from "@/data/site";
import { Tool } from "@/types";

const tools = toolsData as Tool[];
const categories = Array.from(new Set(tools.map((t) => t.category)));
const toSlug = (name: string) => name.toLowerCase().replace(/\s+/g, "-");

const linkClass = "text-sm text-zinc-500 transition-colors hover:text-blue-600";
const headClass = "mb-4 text-sm font-semibold text-zinc-950";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-100 bg-zinc-50/60">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-3 lg:grid-cols-7">
          {/* Column 1: brand */}
          <div className="col-span-2 space-y-4 md:col-span-3 lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5" aria-label="FindMyTool home">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-600 text-white shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
              </span>
              <span className="text-xl font-black tracking-tight text-slate-900">
                FindMy<span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Tool</span>
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-zinc-500">
              An independent directory of online tools. Each listing has an overview, pros, cons and alternatives,
              written to help you compare options before you sign up.
            </p>
            {HAS_CONTACT_EMAIL && (
              <p className="text-sm text-zinc-500">
                Email:{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-blue-600 hover:text-blue-700">
                  {CONTACT_EMAIL}
                </a>
              </p>
            )}
          </div>

          {/* Column 2: tools */}
          <nav aria-label="Tools">
            <h3 className={headClass}>Tools</h3>
            <ul className="space-y-2.5">
              <li><Link href="/#trending" className={linkClass}>Popular Tools</Link></li>
              <li><Link href="/tools" className={linkClass}>All Tools</Link></li>
              <li><Link href="/tools?pricing=Free" className={linkClass}>Free Tools</Link></li>
              <li><Link href="/pricing" className={linkClass}>Pricing Comparison</Link></li>
              <li><Link href="/compare" className={linkClass}>Compare Tools</Link></li>
              <li><Link href="/search" className={linkClass}>Search</Link></li>
            </ul>
          </nav>

          <nav aria-label="Tool categories">
            <h3 className={headClass}>Categories</h3>
            <ul className="space-y-2.5">
              {categories.map((c) => (
                <li key={c}>
                  <Link href={`/category/${toSlug(c)}`} className={linkClass}>{c}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Best tools lists">
            <h3 className={headClass}>Best tools for</h3>
            <ul className="space-y-2.5">
              {collections.map((c) => (
                <li key={c.slug}>
                  <Link href={`/best/${c.slug}`} className={linkClass}>{c.title.replace("Best Tools for ", "")}</Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3: company */}
          <nav aria-label="Company">
            <h3 className={headClass}>Company</h3>
            <ul className="space-y-2.5">
              <li><Link href="/about" className={linkClass}>About Us</Link></li>
              <li><Link href="/contact" className={linkClass}>Contact Us</Link></li>
              <li><Link href="/methodology" className={linkClass}>Methodology</Link></li>
              <li><Link href="/guide" className={linkClass}>How to choose a tool</Link></li>
              <li><Link href="/contact#suggest" className={linkClass}>Suggest a tool</Link></li>
            </ul>
          </nav>

          {/* Column 4: legal */}
          <nav aria-label="Legal">
            <h3 className={headClass}>Legal</h3>
            <ul className="space-y-2.5">
              <li><Link href="/privacy" className={linkClass}>Privacy Policy</Link></li>
              <li><Link href="/terms" className={linkClass}>Terms &amp; Conditions</Link></li>
              <li><Link href="/disclaimer" className={linkClass}>Disclaimer</Link></li>
              <li><Link href="/cookies" className={linkClass}>Cookie Policy</Link></li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 space-y-3 border-t border-zinc-200 pt-8 text-xs leading-relaxed text-zinc-400">
          <p>
            &copy; {year} FindMyTool. All rights reserved. ·{" "}
            <Link href="/sitemap.xml" className="hover:text-blue-600">Sitemap</Link>
          </p>
          <p>
            FindMyTool is not affiliated with the tools it lists. All product names, logos and trademarks belong to
            their respective owners and are used only for identification. Descriptions and the editor’s ratings are editorial opinions and may contain errors.
            Prices and features change, so confirm details on each tool&apos;s official website. This site may show
            advertising, including Google AdSense.
          </p>
        </div>
      </div>
    </footer>
  );
}
