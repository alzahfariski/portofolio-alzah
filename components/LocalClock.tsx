"use client";

import { useEffect, useState } from "react";

const formatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: "Asia/Jakarta",
});

// Time in Bengkulu (GMT+7). Filled in by the browser so it never differs from the server HTML.
export default function LocalClock() {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const update = () => setTime(formatter.format(new Date()));
    update();
    const id = setInterval(update, 20_000);
    return () => clearInterval(id);
  }, []);

  return <span className="tabular-nums">Bengkulu, {time} (GMT+7)</span>;
}
