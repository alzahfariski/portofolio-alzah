import type { Lang } from "./i18n";
import type { Project, Stamp } from "./types";

// Firestore dates are stored as midnight Jakarta time, so they must be read in the same time zone.
// Read as UTC, 1 January becomes 31 December of the previous year.
const monthFormat = (locale: string) =>
  new Intl.DateTimeFormat(locale, { month: "short", year: "numeric", timeZone: "Asia/Jakarta" });
const monthYear: Record<Lang, Intl.DateTimeFormat> = { en: monthFormat("en-US"), id: monthFormat("id-ID") };
const PRESENT: Record<Lang, string> = { en: "Present", id: "sekarang" };
const yearOnly = new Intl.DateTimeFormat("en-US", { year: "numeric", timeZone: "Asia/Jakarta" });

export function formatMonth(stamp: Stamp | null | undefined, lang: Lang): string {
  return stamp ? monthYear[lang].format(stamp.seconds * 1000) : PRESENT[lang];
}

export function formatYear(stamp: Stamp | null | undefined): string {
  return stamp ? yearOnly.format(stamp.seconds * 1000) : "";
}

const MONTHS_ID: Record<string, string> = { May: "Mei", Aug: "Agu", Oct: "Okt", Dec: "Des" };

// "Aug 2020 - Aug 2024" becomes "Aug 2020 – Aug 2024", or "Agu 2020 – Agu 2024" in Indonesian.
export function formatPeriodText(period = "", lang: Lang): string {
  const text = period
    .trim()
    .replace(/\s+[-–—]\s+/g, " – ")
    .replace(/\b(present|now)\b/gi, PRESENT[lang]);
  return lang === "id" ? text.replace(/\b(May|Aug|Oct|Dec)\b/g, (month) => MONTHS_ID[month]) : text;
}

// Spelling fixes for display; the data in Firestore is not changed.
const SPELLING: [RegExp, string][] = [
  [/\\n/g, "\n"], // "\n" stored as literal text
  [/\bIos\b/g, "iOS"],
  [/\bFIrebase\b/g, "Firebase"],
  [/\bNextJS\b/gi, "Next.js"],
  [/\bflutter\b/g, "Flutter"],
  [/\bRest API\b/g, "REST API"],
  [/\bAttandance\b/g, "Attendance"],
];

const UNIVERSITY: Record<Lang, string> = { en: "University of Bengkulu", id: "Universitas Bengkulu" };

export function tidy(text: string, lang: Lang): string {
  return SPELLING.reduce((result, [pattern, value]) => result.replace(pattern, value), text.trim()).replace(
    /\bBengkulu University\b/g,
    UNIVERSITY[lang],
  );
}

export function isOngoing(project: Pick<Project, "status">): boolean {
  return project.status?.toLowerCase() === "ongoing";
}

export function firstSentence(text?: string | null): string {
  if (!text) return "";
  return (text.match(/^[\s\S]*?[.!?](?=\s|$)/)?.[0] ?? text).trim();
}
