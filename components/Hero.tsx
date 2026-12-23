import ExternalLink from "@/components/ExternalLink";
import HeroPhone from "@/components/HeroPhone";
import { SITE } from "@/config/site";
import { TEXT, type Lang } from "@/lib/i18n";

const BUTTON =
  "inline-flex min-h-13 items-center rounded-full px-7 font-medium transition-[background-color,scale] duration-300 ease-spring active:scale-[0.96]";

export default function Hero({ lang }: { lang: Lang }) {
  return (
    <section className="container-page flex flex-col gap-16 pt-10 pb-24 md:flex-row md:items-center md:justify-between md:gap-10 md:pt-8 md:pb-36 lg:pr-24">
      <div>
        <h1 className="text-[clamp(2.625rem,5.3vw,4.75rem)] leading-[1.02] tracking-[-0.04em]">
          {SITE.name}
          <span className="block text-muted">{SITE.role}</span>
        </h1>
        <p className="mt-8 max-w-[34rem] text-lg text-muted md:text-xl md:leading-relaxed">{SITE.lead[lang]}</p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a href={SITE.ctaUrl} className={`${BUTTON} bg-ink text-white hover:bg-black/75`}>
            {SITE.ctaLabel[lang]}
          </a>
          <ExternalLink href={SITE.cvUrl} className={`${BUTTON} bg-[#f2f2f7] hover:bg-[#e5e5ea]`}>
            {TEXT[lang].hero.cv}
          </ExternalLink>
        </div>
      </div>
      <div className="flex w-full justify-center md:w-auto">
        <HeroPhone lang={lang} />
      </div>
    </section>
  );
}
