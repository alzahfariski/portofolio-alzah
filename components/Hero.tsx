import ExternalLink from "@/components/ExternalLink";
import HeroPhone from "@/components/HeroPhone";
import PhoneStage from "@/components/PhoneStage";
import Process from "@/components/Process";
import { SITE } from "@/config/site";
import { TEXT, type Lang } from "@/lib/i18n";

const BUTTON =
  "inline-flex min-h-13 items-center rounded-full px-7 font-medium transition-[background-color,scale] duration-300 ease-spring active:scale-[0.96]";

// The hero, with the process steps below it. From tablets up both share the phone: it stays in the left column
// while the text on the right scrolls. On desktops it then glides to the middle of the page and stays there while
// the process steps come out of it (see PhoneStage). On phones everything is one column and the phone scrolls away.
export default function Hero({ lang }: { lang: Lang }) {
  return (
    // The limited text column keeps phone and text centered as one group.
    <PhoneStage className="container-page phone-stage md:grid md:grid-cols-[auto_minmax(0,1fr)] md:gap-x-10 md:pt-8 lg:grid-cols-[var(--phone-w)_minmax(0,min(46vw,41rem))] lg:justify-center lg:gap-x-28 lg:pb-36">
      <section className="pt-10 text-center md:col-start-2 md:row-start-1 md:flex md:min-h-[max(39rem,calc(100dvh-9rem))] md:flex-col md:justify-center md:pt-0 md:text-left">
        <h1 className="text-[clamp(2.625rem,5.3vw,4.75rem)] leading-[1.02] tracking-[-0.04em]">
          {SITE.name}
          <span className="block text-muted">{SITE.role}</span>
        </h1>
        <p className="mx-auto mt-8 max-w-[34rem] md:mx-0 text-lg text-muted md:text-xl md:leading-relaxed">{SITE.lead[lang]}</p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 md:justify-start">
          <a href={SITE.ctaUrl} className={`${BUTTON} bg-ink text-white hover:bg-black/75`}>
            {SITE.ctaLabel[lang]}
          </a>
          <ExternalLink href={SITE.cvUrl} className={`${BUTTON} bg-[#f2f2f7] hover:bg-[#e5e5ea]`}>
            {TEXT[lang].hero.cv}
          </ExternalLink>
        </div>
      </section>
      <div className="flex justify-center py-16 md:col-start-1 md:row-span-2 md:row-start-1 md:block md:pt-0 md:pb-36 lg:pb-0">
        {/* Centered in the window below the header; never behind it. */}
        <div data-phone className="max-w-full md:sticky md:top-(--phone-top) lg:z-10">
          <HeroPhone lang={lang} />
        </div>
      </div>
      {/* On desktops as wide as the page, which is wider than the two columns. */}
      <div className="md:col-start-2 lg:col-span-2 lg:col-start-1 lg:row-start-2 lg:w-[calc(min(100vw,80rem)-2*clamp(1.25rem,4vw,3rem))] lg:justify-self-center">
        <Process lang={lang} />
      </div>
    </PhoneStage>
  );
}
