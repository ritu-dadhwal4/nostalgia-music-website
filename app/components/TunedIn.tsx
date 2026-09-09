"use client";

import { useEffect, useState } from "react";

/** Deterministic grouping — `toLocaleString` can disagree across server and client. */
function group(n: number) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export function TunedIn({ seed }: { seed: number }) {
  const [count, setCount] = useState(seed);

  useEffect(() => {
    const id = setInterval(() => {
      setCount((prev) => {
        const drift = Math.round((Math.random() - 0.45) * 9);
        const next = prev + drift;
        return Math.min(seed + 180, Math.max(seed - 140, next));
      });
    }, 4200);
    return () => clearInterval(id);
  }, [seed]);

  return (
    <div className="flex flex-col items-center select-none [text-shadow:0_1px_12px_rgba(0,0,0,0.6)]">
      <div className="flex items-center gap-2">
        <span className="size-1.5 animate-tuned rounded-full bg-accent" />
        <span className="font-display text-[15px] font-semibold leading-none tabular-nums text-cream sm:text-[16px]">
          {group(count)}
        </span>
        <span className="hidden text-[10px] font-medium uppercase tracking-[0.18em] text-cream/65 sm:inline">
          listening
        </span>
        {/* No live listener feed exists, so the number never pretends to be one. */}
        <span className="rounded-full border border-white/15 px-1.5 py-px text-[8px] font-semibold uppercase tracking-[0.18em] text-cream/55">
          demo
        </span>
      </div>
      <div className="mt-1.5 hidden text-[9px] uppercase tracking-[0.28em] text-cream/40 sm:block">
        simulated count · not live
      </div>
    </div>
  );
}
