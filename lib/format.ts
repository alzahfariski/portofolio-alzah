import type { Stamp } from "./types";

// Firestore dates are stored as midnight Jakarta time, so they must be read in the same time zone.
// Read as UTC, 1 January becomes 31 December of the previous year.
const monthYear = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "Asia/Jakarta",
});
const yearOnly = new Intl.DateTimeFormat("en-US", { year: "numeric", timeZone: "Asia/Jakarta" });

export function formatMonth(stamp: Stamp | null | undefined): string {
  return stamp ? monthYear.format(stamp.seconds * 1000) : "Present";
}

export function formatYear(stamp: Stamp | null | undefined): string {
  return stamp ? yearOnly.format(stamp.seconds * 1000) : "";
}

// "Aug 2020 - Aug 2024" becomes "Aug 2020 – Aug 2024".
export function formatPeriodText(period = ""): string {
  return period
    .trim()
    .replace(/\s+[-–—]\s+/g, " – ")
    .replace(/\b(present|now)\b/gi, "Present");
}

// Spelling fixes for display; the data in Firestore is not changed.
const SPELLING: [RegExp, string][] = [
  [/\\n/g, "\n"], // "\n" stored as literal text
  [/\bBengkulu University\b/g, "University of Bengkulu"],
  [/\bIos\b/g, "iOS"],
  [/\bFIrebase\b/g, "Firebase"],
  [/\bAttandance\b/g, "Attendance"],
];

export function tidy(text: string): string {
  return SPELLING.reduce((result, [pattern, value]) => result.replace(pattern, value), text.trim());
}

export function firstSentence(text?: string | null): string {
  if (!text) return "";
  return (text.match(/^[\s\S]*?[.!?](?=\s|$)/)?.[0] ?? text).trim();
}
