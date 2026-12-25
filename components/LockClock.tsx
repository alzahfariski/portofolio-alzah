"use client";

import type { Lang } from "@/lib/i18n";
import { useNow } from "@/lib/useNow";

const LOCALES: Record<Lang, string> = { en: "en-GB", id: "id-ID" };
const timeZone = "Asia/Jakarta";

// Lock screen date and time in Bengkulu (GMT+7). Keeps its height while the time is not known yet.
export default function LockClock({ lang }: { lang: Lang }) {
  const now = useNow();
  const format = (options: Intl.DateTimeFormatOptions) =>
    now ? new Intl.DateTimeFormat(LOCALES[lang], { ...options, timeZone }).format(now) : "\u00a0";

  return (
    <div
      className={`text-center text-white transition-opacity duration-500 [text-shadow:0_1px_12px_rgb(0_0_0/0.3)] ${now ? "" : "opacity-0"}`}
    >
      <p className="text-sm font-medium">Bengkulu, {format({ weekday: "short", day: "numeric", month: "short" })}</p>
      <p className="text-[5rem] leading-none font-medium tracking-[-0.04em] tabular-nums">
        {format({ hour: "2-digit", minute: "2-digit", hour12: false })}
      </p>
    </div>
  );
}
