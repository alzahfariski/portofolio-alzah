"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@/lib/i18n";

const formatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: "Asia/Jakarta",
});

// Time in Bengkulu (GMT+7). Filled in by the browser so it never differs from the server HTML.
export default function LocalClock({ lang }: { lang: Lang }) {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const update = () => setTime(formatter.format(new Date()));
    update();
    const id = setInterval(update, 20_000);
    return () => clearInterval(id);
  }, []);

  return <span className="tabular-nums">Bengkulu, {lang === "id" ? `${time.replace(":", ".")} WIB` : `${time} (GMT+7)`}</span>;
}
