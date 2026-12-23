"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { switchPath, TEXT, type Lang } from "@/lib/i18n";

const NAMES: Record<Lang, string> = { id: "Bahasa Indonesia", en: "English" };
const SLIDE_MS = 250;

// Looks like an iOS switch (off = English, on = Indonesian) but stays a link, so it works
// without JavaScript and can be opened in a new tab.
export default function LanguageToggle({ lang }: { lang: Lang }) {
  const pathname = usePathname();
  const router = useRouter();
  const [switching, setSwitching] = useState(false);

  const other: Lang = lang === "en" ? "id" : "en";
  const shown = switching ? other : lang;
  const href = switchPath(pathname, other);

  return (
    <Link
      href={href}
      hrefLang={other}
      scroll={false}
      aria-label={`${TEXT[lang].nav.language}: ${NAMES[lang]} → ${NAMES[other]}`}
      onNavigate={(event) => {
        // The new language remounts the page, so let the knob finish sliding first.
        event.preventDefault();
        if (switching) return;
        setSwitching(true);
        setTimeout(() => router.push(href, { scroll: false }), SLIDE_MS);
      }}
      className="group inline-flex min-h-11 items-center rounded-full"
    >
      <span
        data-on={shown === "id"}
        className="flex h-8 w-16 rounded-full bg-[#e9e9ea] p-0.5 transition-colors duration-250 data-[on=true]:bg-[#34c759]"
      >
        <span
          className={`flex h-7 w-9 items-center justify-center rounded-full bg-white text-xs font-semibold text-ink shadow-[0_3px_8px_rgba(0,0,0,0.15),0_1px_1px_rgba(0,0,0,0.16)] transition-transform duration-250 ease-out ${
            shown === "id" ? "translate-x-6" : ""
          }`}
        >
          {shown.toUpperCase()}
        </span>
      </span>
    </Link>
  );
}
