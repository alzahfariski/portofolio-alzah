import Link from "next/link";
import HeaderIntro from "@/components/HeaderIntro";
import LanguageToggle from "@/components/LanguageToggle";
import NavIsland from "@/components/NavIsland";
import { SITE } from "@/config/site";
import { localPath, type Lang } from "@/lib/i18n";

export default function Header({ lang }: { lang: Lang }) {
  // The bar itself is transparent and lets clicks through, so the page shows behind the glass pills.
  // Equal side columns keep the island in the true center. On phones it floats at the
  // bottom of the screen like an iOS tab bar.
  return (
    <header className="pointer-events-none sticky top-0 z-30 *:*:pointer-events-auto">
      <div className="container-page grid grid-cols-[1fr_auto] items-center gap-x-6 pt-3 sm:h-20 sm:grid-cols-[1fr_auto_1fr] sm:pt-0">
        <Link
          href={localPath(lang, "/")}
          className="intro-part glass inline-flex min-h-11 items-center justify-self-start rounded-full px-4 sm:-ml-4 text-[1.0625rem] font-semibold tracking-tight whitespace-nowrap"
        >
          {SITE.name}
        </Link>
        <div className="intro-part fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 sm:static sm:translate-x-0">
          <NavIsland lang={lang} />
        </div>
        <div className="intro-part justify-self-end">
          <LanguageToggle key={lang} lang={lang} />
        </div>
      </div>
      <HeaderIntro lang={lang} />
    </header>
  );
}
