import lines from "@/data/resume-lines.json";
import { tidy } from "./format";
import type { Lang } from "./i18n";
import type { Award, Education, WorkExperience } from "./types";

const MAX_POINTS = 4;

// Firestore mixes English and Indonesian. Each line in data/resume-lines.json maps the exact source text to both;
// a line edited in Firestore later shows as written until it is added there.
const known = new Map<string, Record<Lang, string>>(Object.entries(lines));

export function say(text: string, lang: Lang): string {
  const line = tidy(text, lang);
  return known.get(line)?.[lang] ?? line;
}

function points(work: WorkExperience, lang: Lang): string[] {
  const source = work.highlights?.length ? work.highlights : tidy(work.description ?? "", lang).split(/\n+/);
  return source
    .map((line) => say(line.replace(/^\s*•\s*/, ""), lang))
    .filter(Boolean)
    .slice(0, MAX_POINTS);
}

// Roles in a row with the same points share them, so the text is not repeated.
export function groupRoles(work: WorkExperience[], lang: Lang) {
  const groups: { roles: WorkExperience[]; points: string[]; technologies: string[] }[] = [];
  for (const role of work) {
    const next = { roles: [role], points: points(role, lang), technologies: (role.technologies ?? []).map((name) => tidy(name, lang)) };
    const last = groups.at(-1);
    const same =
      last && last.points.join() === next.points.join() && last.technologies.join() === next.technologies.join();
    if (same) last.roles.push(role);
    else groups.push(next);
  }
  return groups;
}

export function isCurrent({ periodEnd }: WorkExperience): boolean {
  return !periodEnd || periodEnd.seconds * 1000 > Date.now();
}

// Until the documents have "type" and "awards", both are read from the existing texts.
const NATIONAL = /\s*National Event$/i;

export function splitEducation(items: Education[]) {
  const isFormal = ({ type, degree }: Education) => (type ? type === "formal" : /bachelor|sarjana/i.test(degree));
  return { formal: items.filter(isFormal), courses: items.filter((item) => !isFormal(item)) };
}

export function splitActivities(item: Education, lang: Lang, national: string) {
  const activities = (item.activities ?? []).map((text) => text.trim());
  const stored = item.awards?.map(({ title, organizer, year }: Award) => ({
    title: say(title, lang),
    text: [organizer && say(organizer, lang), year].filter(Boolean).join(", "),
  }));
  return {
    awards:
      stored ??
      activities
        .filter((text) => NATIONAL.test(text))
        .map((text) => ({ title: say(text.replace(NATIONAL, ""), lang), text: national })),
    activities: activities.filter((text) => !NATIONAL.test(text)).map((text) => say(text, lang)),
  };
}
