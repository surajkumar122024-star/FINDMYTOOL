"use client";

import { useEffect, useRef, useState } from "react";

export default function StatsSection({
  toolCount,
  categoryCount,
}: {
  toolCount: number;
  categoryCount: number;
}) {
  const stats = [
    { value: String(toolCount), label: "Tools reviewed", color: "text-blue-600" },
    { value: String(categoryCount), label: "Categories", color: "text-indigo-600" },
    { value: "Pros & cons", label: "On every tool", color: "text-violet-600" },
    { value: "Free", label: "To browse", color: "text-blue-600" },
  ];

  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => { if (ref.current) observer.unobserve(ref.current); };
  }, []);

  return (
    <div
      ref={ref}
      className={`mt-16 grid grid-cols-2 gap-6 sm:grid-cols-4 transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
    >
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className="flex flex-col items-center gap-1"
          style={{ transitionDelay: isVisible ? `${i * 80}ms` : "0ms" }}
        >
          <span className={`text-3xl font-extrabold tracking-tight ${stat.color}`}>
            {stat.value}
          </span>
          <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
            {stat.label}
          </span>
        </div>
      ))}
    </div>
  );
}
