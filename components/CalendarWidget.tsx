"use client";

import type { Lang } from "@/lib/i18n";
import { useNow } from "@/lib/useNow";

// The calendar widget on the phone's home screen, with today's date in Bengkulu.
export default function CalendarWidget({ lang }: { lang: Lang }) {
  const now = useNow();
  const format = (options: Intl.DateTimeFormatOptions) =>
    now?.toLocaleDateString(lang === "id" ? "id-ID" : "en-GB", { ...options, timeZone: "Asia/Jakarta" });

  return (
    <div className="panel flex h-29 flex-col rounded-3xl p-3.5">
      <p className="text-xs font-semibold text-[#5fe081]">{format({ weekday: "long" })}</p>
      <p className="mt-0.5 text-[2.75rem] leading-none font-medium tracking-tight tabular-nums">{format({ day: "numeric" })}</p>
      <p className="mt-auto text-xs font-medium text-white/65">{format({ month: "short", year: "numeric" })}</p>
    </div>
  );
}
