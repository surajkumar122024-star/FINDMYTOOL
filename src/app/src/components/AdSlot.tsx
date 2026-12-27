"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

const CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

/**
 * Reusable ad container. Renders NOTHING unless both the AdSense client id
 * (NEXT_PUBLIC_ADSENSE_CLIENT) and a slot id are provided, so there are no
 * empty boxes or fake ads before AdSense approval.
 * Place it between content blocks, never on top of a tool interface.
 */
export default function AdSlot({ slot, className = "" }: { slot?: string; className?: string }) {
  const active = Boolean(CLIENT && slot);

  useEffect(() => {
    if (!active) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // ad blockers or script not ready: ignore
    }
  }, [active]);

  if (!active) return null;

  return (
    <aside aria-label="Advertisement" className={`my-8 text-center ${className}`}>
      <p className="mb-1 text-[11px] uppercase tracking-wide text-slate-400">Advertisement</p>
      <ins
        className="adsbygoogle block"
        style={{ display: "block", minHeight: 100 }}
        data-ad-client={CLIENT}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
