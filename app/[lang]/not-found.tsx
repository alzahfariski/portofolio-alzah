"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { langFromPath, localPath, TEXT } from "@/lib/i18n";

// not-found receives no params, so the language is read from the address.
export default function NotFound() {
  const lang = langFromPath(usePathname());
  const t = TEXT[lang].notFound;

  return (
    <div className="container-page py-24 md:py-36">
      <h1 className="text-4xl md:text-6xl">{t.title}</h1>
      <p className="mt-6 text-lg text-muted">{t.text}</p>
      <Link href={localPath(lang, "/")} className="link mt-8 inline-flex min-h-11 items-center font-medium">
        {t.back}
      </Link>
    </div>
  );
}
