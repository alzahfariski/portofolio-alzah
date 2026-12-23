"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LANGS, switchPath, TEXT, type Lang } from "@/lib/i18n";

const NAMES: Record<Lang, string> = { id: "Bahasa Indonesia", en: "English" };

export default function LanguageToggle({ lang }: { lang: Lang }) {
  const pathname = usePathname();

  return (
    <div role="group" aria-label={TEXT[lang].nav.language} className="flex border border-line text-sm font-medium">
      {LANGS.map((item) => (
        <Link
          key={item}
          href={switchPath(pathname, item)}
          hrefLang={item}
          lang={item}
          scroll={false}
          aria-label={`${item.toUpperCase()}, ${NAMES[item]}`}
          aria-current={item === lang ? "true" : undefined}
          className="inline-flex h-9 min-w-10 items-center justify-center text-muted transition-colors hover:text-ink aria-[current=true]:bg-ink aria-[current=true]:text-white"
        >
          {item.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
