"use client";

import type { Lang } from "@/lib/i18n";
import { useNow } from "@/lib/useNow";

const formatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: "Asia/Jakarta",
});

// Time in Bengkulu (GMT+7).
export default function LocalClock({ lang }: { lang: Lang }) {
  const now = useNow();
  const time = now ? formatter.format(now) : "--:--";

  return <span className="tabular-nums">Bengkulu, {lang === "id" ? `${time.replace(":", ".")} WIB` : `${time} (GMT+7)`}</span>;
}
