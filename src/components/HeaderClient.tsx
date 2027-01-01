"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = {
  categories: { name: string; slug: string }[];
  lists: { slug: string; title: string }[];
};

const base = "text-sm font-medium transition-colors hover:text-blue-600";
const idle = "text-zinc-600";
const current = "text-blue-600";

export default function HeaderClient({ categories, lists }: Props) {
  const pathname = usePathname();
  // Menu state remembers the page it was opened on, so it closes by itself after navigation.
  const [menuState, setMenuState] = useState<{ menu: "tools" | "categories" | null; mobile: boolean; path: string }>({
    menu: null,
    mobile: false,
    path: pathname,
  });
  const fresh = menuState.path === pathname;
  const menu = fresh ? menuState.menu : null;
  const mobileOpen = fresh ? menuState.mobile : false;
  const setMenu = (m: "tools" | "categories" | null) => setMenuState({ menu: m, mobile: false, path: pathname });
  const setMobileOpen = (open: boolean) => setMenuState({ menu: null, mobile: open, path: pathname });
  const navRef = useRef<HTMLDivElement>(null);

  // close on outside click / Escape
  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setMenuState((s) => ({ ...s, menu: null }));
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuState((s) => ({ ...s, menu: null, mobile: false }));
    }
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const is = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));
  const toolsActive = pathname === "/tools" || pathname.startsWith("/tools/") || pathname.startsWith("/best/");
  const catsActive = pathname.startsWith("/category/");

  const linkCls = (active: boolean) => `${base} ${active ? current : idle}`;
  const itemCls = "block rounded-lg px-3 py-2 text-sm text-zinc-700 hover:bg-blue-50 hover:text-blue-600";

  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-100 bg-white/90 backdrop-blur-md">
      <div ref={navRef} className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-2.5" aria-label="FindMyTool home">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/20">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </span>
          <span className="text-xl font-black tracking-tight text-slate-900">
            FindMy<span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Tool</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          <Link href="/" className={linkCls(is("/"))} aria-current={is("/") ? "page" : undefined}>
            Home
          </Link>

          {/* All Tools dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-haspopup="true"
              aria-expanded={menu === "tools"}
              onClick={() => setMenu(menu === "tools" ? null : "tools")}
              className={`${linkCls(toolsActive)} inline-flex items-center gap-1`}
            >
              All Tools
              <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden="true"><path d="M5.2 7.5 10 12.3l4.8-4.8-1.1-1.1L10 10.1 6.3 6.4z" /></svg>
            </button>
            {menu === "tools" && (
              <div className="absolute left-0 top-full mt-3 w-64 rounded-2xl border border-zinc-100 bg-white p-2 shadow-xl">
                <Link href="/tools" className={`${itemCls} font-semibold`}>All tools directory</Link>
                <Link href="/#trending" className={itemCls}>Popular tools</Link>
                <Link href="/tools?pricing=Free" className={itemCls}>Free tools</Link>
                <Link href="/compare" className={itemCls}>Compare tools</Link>
                <Link href="/pricing" className={itemCls}>Pricing comparison</Link>
                <p className="px-3 pb-1 pt-3 text-xs font-semibold uppercase tracking-wide text-zinc-400">Best tools for</p>
                {lists.map((l) => (
                  <Link key={l.slug} href={`/best/${l.slug}`} className={itemCls}>{l.title}</Link>
                ))}
              </div>
            )}
          </div>

          {/* Categories dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-haspopup="true"
              aria-expanded={menu === "categories"}
              onClick={() => setMenu(menu === "categories" ? null : "categories")}
              className={`${linkCls(catsActive)} inline-flex items-center gap-1`}
            >
              Categories
              <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden="true"><path d="M5.2 7.5 10 12.3l4.8-4.8-1.1-1.1L10 10.1 6.3 6.4z" /></svg>
            </button>
            {menu === "categories" && (
              <div className="absolute left-0 top-full mt-3 grid w-72 grid-cols-1 rounded-2xl border border-zinc-100 bg-white p-2 shadow-xl">
                {categories.map((c) => (
                  <Link key={c.slug} href={`/category/${c.slug}`} className={itemCls}>{c.name}</Link>
                ))}
              </div>
            )}
          </div>

          <Link href="/guide" className={linkCls(is("/guide"))} aria-current={is("/guide") ? "page" : undefined}>Guide</Link>
          <Link href="/about" className={linkCls(is("/about"))} aria-current={is("/about") ? "page" : undefined}>About Us</Link>
          <Link href="/contact" className={linkCls(is("/contact"))} aria-current={is("/contact") ? "page" : undefined}>Contact Us</Link>

          <Link href="/search" aria-label="Search tools" className="rounded-full p-2 text-zinc-600 transition-colors hover:bg-blue-50 hover:text-blue-600">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </Link>
        </nav>

        {/* Mobile controls */}
        <div className="flex items-center gap-1 md:hidden">
          <Link href="/search" aria-label="Search tools" className="rounded-lg p-2 text-zinc-700 hover:bg-zinc-50">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="rounded-lg p-2 text-zinc-700 hover:bg-zinc-50"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-6 w-6" aria-hidden="true">
              {mobileOpen ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav id="mobile-menu" aria-label="Mobile" className="max-h-[80vh] overflow-y-auto border-t border-zinc-100 bg-white px-4 pb-6 pt-3 md:hidden">
          <Link href="/" className={`${itemCls} text-base font-medium`}>Home</Link>
          <Link href="/tools" className={`${itemCls} text-base font-medium`}>All Tools</Link>
          <Link href="/#trending" className={`${itemCls} text-base font-medium`}>Popular Tools</Link>
          <p className="px-3 pb-1 pt-4 text-xs font-semibold uppercase tracking-wide text-zinc-400">Categories</p>
          {categories.map((c) => (
            <Link key={c.slug} href={`/category/${c.slug}`} className={itemCls}>{c.name}</Link>
          ))}
          <p className="px-3 pb-1 pt-4 text-xs font-semibold uppercase tracking-wide text-zinc-400">Best tools for</p>
          {lists.map((l) => (
            <Link key={l.slug} href={`/best/${l.slug}`} className={itemCls}>{l.title}</Link>
          ))}
          <div className="mt-4 border-t border-zinc-100 pt-3">
            <Link href="/guide" className={`${itemCls} text-base font-medium`}>Guide</Link>
            <Link href="/about" className={`${itemCls} text-base font-medium`}>About Us</Link>
            <Link href="/contact" className={`${itemCls} text-base font-medium`}>Contact Us</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
