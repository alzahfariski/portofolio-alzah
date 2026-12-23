import ExternalLink from "@/components/ExternalLink";
import LocalClock from "@/components/LocalClock";
import { SITE } from "@/config/site";
import type { Lang } from "@/lib/i18n";

const LINKS = [
  { label: "LinkedIn", href: SITE.linkedinUrl },
  { label: "GitHub", href: SITE.githubUrl },
  { label: "Instagram", href: SITE.instagramUrl },
];

export default function Footer({ lang }: { lang: Lang }) {
  return (
    <footer className="container-page">
      <div className="flex flex-col gap-3 border-t border-line py-8 text-[0.9375rem] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {SITE.name}
        </p>
        <LocalClock lang={lang} />
        <ul className="flex gap-6">
          {LINKS.map((link) => (
            <li key={link.href}>
              <ExternalLink
                href={link.href}
                className="inline-flex min-h-11 items-center transition-colors hover:text-ink"
              >
                {link.label}
              </ExternalLink>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
