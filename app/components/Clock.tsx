"use client";

import { useEffect, useState } from "react";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export function Clock() {
  // Null until mounted: the server has no business guessing the visitor's clock.
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const hours24 = now?.getHours() ?? 0;
  const hours = now ? String(hours24 % 12 || 12).padStart(2, "0") : "--";
  const minutes = now ? String(now.getMinutes()).padStart(2, "0") : "--";
  const meridiem = hours24 < 12 ? "am" : "pm";
  const evenSecond = (now?.getSeconds() ?? 0) % 2 === 0;
  const date = now
    ? `${DAYS[now.getDay()]} · ${now.getDate()} ${MONTHS[now.getMonth()]}`
    : "";

  return (
    <div className="select-none [text-shadow:0_1px_12px_rgba(0,0,0,0.6)]">
      <div className="flex items-baseline gap-1.5">
        <span
          className="font-display text-[22px] font-semibold leading-none tabular-nums text-cream sm:text-[27px]"
          suppressHydrationWarning
        >
          {hours}
          <span
            className="transition-opacity duration-300"
            style={{ opacity: now && !evenSecond ? 0.3 : 1 }}
          >
            :
          </span>
          {minutes}
        </span>
        {now ? (
          <span
            className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cream/60"
            suppressHydrationWarning
          >
            {meridiem}
          </span>
        ) : null}
      </div>
      <div
        className="mt-1 h-[12px] text-[9px] uppercase tracking-[0.16em] text-cream/55 sm:text-[10px] sm:tracking-[0.2em]"
        suppressHydrationWarning
      >
        {date}
      </div>
    </div>
  );
}
