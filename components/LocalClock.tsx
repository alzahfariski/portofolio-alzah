"use client";

import { useEffect, useState } from "react";

const formatter = new Intl.DateTimeFormat("id-ID", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: "Asia/Jakarta",
});

// Jam di Bengkulu (WIB). Baru terisi di browser supaya tidak berbeda dengan HTML dari server.
export default function LocalClock() {
  const [time, setTime] = useState("--.--");

  useEffect(() => {
    const update = () => setTime(formatter.format(new Date()));
    update();
    const id = setInterval(update, 20_000);
    return () => clearInterval(id);
  }, []);

  return <span className="tabular-nums">Bengkulu, {time} WIB</span>;
}
