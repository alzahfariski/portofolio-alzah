import ExternalLink from "@/components/ExternalLink";
import { SITE } from "@/config/site";
import { TEXT, type Lang } from "@/lib/i18n";

const CHANNELS = [
  { label: "WhatsApp", text: SITE.whatsappLabel, href: SITE.whatsappUrl },
  { label: "LinkedIn", text: SITE.linkedinLabel, href: SITE.linkedinUrl },
  { label: "GitHub", text: SITE.githubLabel, href: SITE.githubUrl },
];

export default function Contact({ lang }: { lang: Lang }) {
  const t = TEXT[lang].contact;

  return (
    <section id="contact" aria-labelledby="contact-title" className="container-page pb-24 md:pb-36">
      <div className="border-t border-ink pt-12 md:pt-16">
        <h2 id="contact-title" className="text-3xl md:text-[2.75rem]">
          {t.title}
        </h2>
        <p className="mt-4 text-lg text-muted">{t.text}</p>
        <a
          href={SITE.ctaUrl}
          className="link mt-12 inline-block text-[clamp(1.375rem,5vw,4rem)] leading-tight font-medium tracking-[-0.035em]"
        >
          {SITE.email}
        </a>
        <dl className="mt-14 grid gap-6 sm:grid-cols-3 sm:gap-8">
          {CHANNELS.map((channel) => (
            <div key={channel.label}>
              <dt className="text-[0.9375rem] text-muted">{channel.label}</dt>
              <dd>
                <ExternalLink href={channel.href} className="link inline-flex min-h-11 items-center font-medium">
                  {channel.text}
                </ExternalLink>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
