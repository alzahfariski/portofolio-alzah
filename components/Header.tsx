import Link from "next/link";
import LanguageToggle from "@/components/LanguageToggle";
import { SITE } from "@/config/site";
import { localPath, TEXT, type Lang } from "@/lib/i18n";

export default function Header({ lang }: { lang: Lang }) {
  const t = TEXT[lang].nav;
  const links = [
    { label: t.projects, href: "/project" },
    { label: t.experience, href: "/#experience" },
    { label: t.contact, href: "/#contact" },
  ];

  // On phones the menu moves to a second row so the language toggle fits.
  return (
    <header className="sticky top-0 z-30 bg-white">
      <div className="container-page flex flex-wrap items-center justify-between gap-x-8 pt-2 sm:h-16 sm:flex-nowrap sm:pt-0">
        <Link
          href={localPath(lang, "/")}
          className="inline-flex min-h-11 items-center text-[1.0625rem] font-semibold tracking-tight whitespace-nowrap sm:mr-auto"
        >
          {SITE.name}
        </Link>
        <nav aria-label={t.label} className="order-last w-full sm:order-none sm:w-auto">
          <ul className="flex gap-6 text-[0.9375rem] sm:gap-8">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={localPath(lang, link.href)}
                  className="inline-flex min-h-11 items-center text-muted transition-colors hover:text-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <LanguageToggle lang={lang} />
      </div>
    </header>
  );
}
