"use client";

import type { Lang } from "@/lib/i18n";
import { useNow } from "@/lib/useNow";

// The time and battery beside the Dynamic Island, in the text color of the app below it.
export default function StatusBar({ lang }: { lang: Lang }) {
  const now = useNow();
  const time = now?.toLocaleTimeString(lang === "id" ? "id-ID" : "en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Jakarta",
  });

  return (
    <div className="absolute inset-x-7 top-2.5 flex h-6 items-center justify-between text-xs font-semibold">
      <span className="tabular-nums">{time}</span>
      <svg viewBox="0 0 26 12" className="h-3" fill="none">
        <rect x="0.5" y="0.5" width="22" height="11" rx="3.5" stroke="currentColor" opacity="0.45" />
        <rect x="2" y="2" width="17" height="8" rx="2" fill="currentColor" />
        <path d="M24 4v4c.9-.3 1.5-1.1 1.5-2S24.900 4.300 24 4Z" fill="currentColor" opacity="0.5" />
      </svg>
    </div>
  );
}
