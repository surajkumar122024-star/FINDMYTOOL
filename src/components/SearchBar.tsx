"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { searchTools, Tool } from "@/lib/search";
import ToolLogo from "@/components/ToolLogo";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Tool[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (query.trim()) {
        setResults(searchTools(query));
        setIsOpen(true);
      } else {
        setResults([]);
        setIsOpen(false);
      }
      setActiveIndex(-1);
    }, 200);

    return () => clearTimeout(timer);
  }, [query]);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleSearch() {
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
      setIsOpen(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => Math.min(prev + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => Math.max(prev - 1, -1));
    } else if (e.key === "Enter") {
      if (activeIndex >= 0 && results[activeIndex]) {
        router.push(`/tools/${results[activeIndex].slug}`);
        setIsOpen(false);
      } else {
        handleSearch();
      }
    } else if (e.key === "Escape") {
      setIsOpen(false);
    }
  }

  return (
    <div ref={wrapperRef} className="relative w-full max-w-2xl mx-auto">
      <div className="flex items-center gap-2 rounded-full bg-white py-2 pl-5 pr-2 shadow-lg sm:h-16">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => query.trim() && setIsOpen(true)}
          placeholder="Search tools, e.g. ChatGPT, Canva"
          aria-label="Search tools"
          className="min-w-0 flex-1 bg-transparent py-2 text-base text-gray-800 outline-none"
        />
        <button
          onClick={handleSearch}
          className="shrink-0 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:opacity-90 sm:px-6 sm:text-base"
        >
          Search
        </button>
      </div>

      {isOpen && results.length > 0 && (
        <div className="absolute top-full mt-2 w-full bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50">
          {results.map((tool, index) => (
            <Link
              key={tool.id}
              href={`/tools/${tool.slug}`}
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition ${
                index === activeIndex ? "bg-gray-50" : ""
              }`}
            >
              <ToolLogo name={tool.name} website={tool.website} size={32} />
              <div className="min-w-0">
                <p className="font-medium text-gray-900 truncate">{tool.name}</p>
                <p className="text-xs text-gray-500 truncate">{tool.category}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
