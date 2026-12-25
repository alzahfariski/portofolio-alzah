import { cache } from "react";
import { collection, doc, getDoc, getDocs, Timestamp } from "firebase/firestore";
import { IMAGE_HOSTS, IMAGE_OVERRIDES } from "@/config/site";
import snapshotProjects from "@/data/projects-live.json";
import translations from "@/data/translations.json";
import { sampleEducations, sampleExperiences } from "@/fixtures/sample-data";
import { db } from "@/firebase/firebase.config";
import type { Lang } from "./i18n";
import type { CompanyExperience, Education, Project, ProjectDetail } from "./types";

const TIMEOUT_MS = 8000;

// SAMPLE_DATA=1 uses the local copy without touching Firestore (for visual testing).
const useSnapshot = process.env.SAMPLE_DATA === "1";

function withTimeout<T>(promise: Promise<T>): Promise<T> {
  let timer: ReturnType<typeof setTimeout>;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(`Firestore timed out after ${TIMEOUT_MS} ms`)), TIMEOUT_MS);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

// Some Firestore text is in Indonesian. Each entry maps the exact source text to English,
// so text edited in Firestore later shows as written until a new translation is added.
const english = new Map(Object.entries(translations));

function localize<T>(value: T, lang: Lang): T {
  if (lang === "id") return value;
  const translate = (item: unknown): unknown => {
    if (typeof item === "string") return english.get(item.trim()) ?? item;
    if (Array.isArray(item)) return item.map(translate);
    if (item && typeof item === "object") {
      return Object.fromEntries(Object.entries(item).map(([key, child]) => [key, translate(child)]));
    }
    return item;
  };
  return translate(value) as T;
}

// Turns Timestamps into plain objects that can be passed to Client Components, and drops stray spaces and line breaks
// around texts pasted into the Firestore console.
function serialize(value: unknown): unknown {
  if (value instanceof Timestamp) return { seconds: value.seconds, nanoseconds: value.nanoseconds };
  if (typeof value === "string") return value.trim();
  if (Array.isArray(value)) return value.map(serialize);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, serialize(item)]));
  }
  return value;
}

// If Firestore fails or is empty, use the local copy so the site never renders empty.
async function readCollection<T>(name: string, snapshot: T[]): Promise<T[]> {
  if (useSnapshot) return snapshot;
  try {
    const { docs } = await withTimeout(getDocs(collection(db, name)));
    if (docs.length > 0) return docs.map((item) => serialize({ ...item.data(), id: item.id }) as T);
    console.warn(`Collection "${name}" is empty; using the local copy.`);
  } catch (error) {
    console.error(`Failed to read collection "${name}"; using the local copy.`, error);
  }
  return snapshot;
}

// Experience, newest first (companies and the roles within them).
export async function getExperiences(lang: Lang): Promise<CompanyExperience[]> {
  const byNewest = (a: { periodStart: { seconds: number } }, b: { periodStart: { seconds: number } }) =>
    b.periodStart.seconds - a.periodStart.seconds;
  const experiences = localize(await readCollection<CompanyExperience>("experiences", sampleExperiences), lang);
  return experiences.map((item) => ({ ...item, work: [...item.work].sort(byNewest) })).sort(byNewest);
}

export async function getEducation(lang: Lang): Promise<Education[]> {
  return localize(await readCollection<Education>("educations", sampleEducations), lang);
}

// The category filter needs one spelling for each category.
const CATEGORIES = ["Mobile App", "WebApp", "Website"];

function fixCategory(category?: string | null) {
  const key = category?.replace(/\s/g, "").toLowerCase();
  return CATEGORIES.find((item) => item.replace(/\s/g, "").toLowerCase() === key) ?? category;
}

const isLocal = (url: string) => /^\/(?!\/)/.test(url);

// Only these can be shown by next/image; for anything else the default picture is shown (see SafeImage).
function isAllowed(url: string): boolean {
  return isLocal(url) || (URL.canParse(url) && new URL(url).protocol === "https:" && IMAGE_HOSTS.includes(new URL(url).hostname));
}

// All projects, newest first; projects without a date go last.
export const getProjects = cache(async (lang: Lang): Promise<Project[]> => {
  const projects = localize(await readCollection("projects", snapshotProjects as Project[]), lang);
  return projects
    .map((project) => {
      const imageUrl = IMAGE_OVERRIDES[project.id] ?? project.imageUrl ?? "";
      return { ...project, category: fixCategory(project.category), imageUrl: isAllowed(imageUrl) ? imageUrl : "" };
    })
    .sort((a, b) => (b.year?.seconds ?? 0) - (a.year?.seconds ?? 0));
});

// The highlighted projects, for the home page; the newest ones if none is highlighted.
export async function getFeaturedProjects(lang: Lang): Promise<Project[]> {
  const projects = await getProjects(lang);
  const highlights = projects.filter((project) => project.highlight === true);
  if (highlights.length === 0) return projects.slice(0, 4);
  return highlights.sort((a, b) => (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER));
}

// Google image links can expire and turn into HTML pages; those are not shown. Paths in public/ always are.
async function isImage(url: string): Promise<boolean> {
  if (!isAllowed(url)) return false;
  if (isLocal(url)) return true;
  try {
    const response = await fetch(url, { method: "HEAD", signal: AbortSignal.timeout(TIMEOUT_MS) });
    return response.ok && (response.headers.get("content-type") ?? "").startsWith("image/");
  } catch {
    return false;
  }
}

export const getProjectDetail = cache(async (id: string, lang: Lang): Promise<ProjectDetail | null> => {
  if (useSnapshot) return null;
  try {
    const snapshot = await withTimeout(getDoc(doc(db, "projectDetails", id)));
    if (!snapshot.exists()) return null;
    const detail = localize(serialize(snapshot.data()) as ProjectDetail, lang);
    const gallery = detail.gallery ?? [];
    const reachable = await Promise.all(gallery.map(isImage));
    return { ...detail, gallery: gallery.filter((_, index) => reachable[index]) };
  } catch (error) {
    console.error(`Failed to read details for project "${id}".`, error);
    return null;
  }
});
