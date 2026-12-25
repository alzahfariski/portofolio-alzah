import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { SITE } from "@/config/site";
import { alternates, LANGS, LOCALE, localPath, toLang } from "@/lib/i18n";
import "../globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const title = `${SITE.name} | ${SITE.role}`;
const ogImage = {
  url: "/og/alzah-fariski-og.png",
  width: 1200,
  height: 630,
  alt: `${SITE.name}, ${SITE.role}`,
};

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = toLang((await params).lang);
  const description = SITE.description[lang];
  return {
    metadataBase: new URL(SITE.url),
    title: { default: title, template: `%s | ${SITE.name}` },
    description,
    alternates: alternates(lang, "/"),
    openGraph: {
      title,
      description,
      url: localPath(lang, "/"),
      siteName: SITE.name,
      locale: LOCALE[lang],
      type: "website",
      images: [ogImage],
    },
    twitter: { card: "summary_large_image" },
  };
}

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  jobTitle: SITE.role,
  url: SITE.url,
  sameAs: [SITE.linkedinUrl, SITE.githubUrl, SITE.instagramUrl],
};

export default async function RootLayout({ children, params }: Props) {
  const lang = toLang((await params).lang);

  return (
    <html lang={lang} className={instrumentSans.variable}>
      <body className="flex min-h-screen flex-col pb-20 font-sans sm:pb-0 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
        <Header lang={lang} />
        <main className="grow">{children}</main>
        <Footer lang={lang} />
      </body>
    </html>
  );
}
