"use client";

import { useEffect, useState } from "react";

// The current time, or null until the browser has it, so it never differs from the server HTML.
export function useNow(): Date | null {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const update = () => setNow(new Date());
    update();
    const id = setInterval(update, 20_000);
    return () => clearInterval(id);
  }, []);

  return now;
}
