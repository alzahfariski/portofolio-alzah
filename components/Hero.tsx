import Image from "next/image";
import ExternalLink from "@/components/ExternalLink";
import { SITE } from "@/config/site";
import { TEXT, type Lang } from "@/lib/i18n";
import portrait from "@/public/img/profile.png";

export default function Hero({ lang }: { lang: Lang }) {
  const t = TEXT[lang].hero;

  return (
    <section className="container-page grid items-end gap-12 pt-10 pb-24 md:grid-cols-12 md:gap-8 md:pt-16 md:pb-36">
      <div className="md:col-span-8">
        <h1 className="text-[clamp(2.625rem,5.3vw,4.75rem)] leading-[1.02] tracking-[-0.04em]">
          {SITE.name}
          <span className="block text-muted">{SITE.role}</span>
        </h1>
        <p className="mt-8 max-w-[36rem] text-lg text-muted md:text-xl md:leading-relaxed">{SITE.lead[lang]}</p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a
            href={SITE.ctaUrl}
            className="inline-flex min-h-12 items-center bg-ink px-7 font-medium text-white transition-colors hover:bg-black/75"
          >
            {SITE.ctaLabel[lang]}
          </a>
          <ExternalLink href={SITE.cvUrl} className="link inline-flex min-h-12 items-center font-medium">
            {t.cv}
          </ExternalLink>
        </div>
      </div>
      <Image
        src={portrait}
        alt={t.portrait(SITE.name)}
        preload
        sizes="(max-width: 768px) 60vw, 400px"
        className="aspect-4/5 w-3/5 max-w-sm object-cover md:col-span-4 md:w-full md:max-w-none"
      />
    </section>
  );
}
