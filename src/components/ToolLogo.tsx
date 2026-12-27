"use client";

import { useState } from "react";

type Props = {
  name: string;
  website: string;
  size?: number;
  className?: string;
};

// Logos come from Google's favicon service. If one fails to load,
// we fall back to a coloured letter so the layout never breaks.
export default function ToolLogo({ name, website, size = 48, className = "" }: Props) {
  const [failed, setFailed] = useState(false);

  let host = "";
  try {
    host = new URL(website).hostname.replace(/^www\./, "");
  } catch {
    host = "";
  }

  const box = { width: size, height: size };

  if (!host || failed) {
    return (
      <div
        style={box}
        className={`flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 font-bold text-white ${className}`}
        aria-hidden="true"
      >
        {name.charAt(0)}
      </div>
    );
  }

  return (
    <div
      style={box}
      className={`flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-zinc-100 bg-white shadow-sm ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://www.google.com/s2/favicons?domain=${host}&sz=128`}
        alt={`${name} logo`}
        width={Math.round(size * 0.62)}
        height={Math.round(size * 0.62)}
        loading="lazy"
        ref={(img) => {
          // handles images that already failed before React hydrated
          if (img && img.complete && img.naturalWidth === 0) setFailed(true);
        }}
        onError={() => setFailed(true)}
      />
    </div>
  );
}
