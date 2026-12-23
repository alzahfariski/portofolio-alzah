import type { Stamp } from "./types";

// Tanggal di Firestore disimpan sebagai tengah malam WIB, jadi harus dibaca di zona yang sama.
// Bila dibaca sebagai UTC, 1 Januari berubah menjadi 31 Desember tahun sebelumnya.
const monthYear = new Intl.DateTimeFormat("id-ID", {
  month: "short",
  year: "numeric",
  timeZone: "Asia/Jakarta",
});
const yearOnly = new Intl.DateTimeFormat("id-ID", { year: "numeric", timeZone: "Asia/Jakarta" });

export function formatMonth(stamp: Stamp | null | undefined): string {
  return stamp ? monthYear.format(stamp.seconds * 1000) : "sekarang";
}

export function formatYear(stamp: Stamp | null | undefined): string {
  return stamp ? yearOnly.format(stamp.seconds * 1000) : "";
}

const MONTHS_ID: Record<string, string> = { May: "Mei", Aug: "Agu", Oct: "Okt", Dec: "Des" };

// "Aug 2020 - Aug 2024" menjadi "Agu 2020 – Agu 2024".
export function formatPeriodText(period = ""): string {
  return period
    .trim()
    .replace(/\s+[-–—]\s+/g, " – ")
    .replace(/\b(present|now)\b/gi, "sekarang")
    .replace(/\b(May|Aug|Oct|Dec)\b/g, (month) => MONTHS_ID[month]);
}

// Perbaikan ejaan untuk tampilan; data di Firestore tidak diubah.
const SPELLING: [RegExp, string][] = [
  [/\\n/g, "\n"], // "\n" yang tersimpan sebagai teks biasa
  [/\bBengkulu University\b/g, "Universitas Bengkulu"],
  [/\bIos\b/g, "iOS"],
  [/\bFIrebase\b/g, "Firebase"],
  [/\bAttandance\b/g, "Attendance"],
];

export function tidy(text: string): string {
  return SPELLING.reduce((result, [pattern, value]) => result.replace(pattern, value), text.trim());
}

export function firstSentence(text = ""): string {
  return (text.match(/^[\s\S]*?[.!?](?=\s|$)/)?.[0] ?? text).trim();
}
