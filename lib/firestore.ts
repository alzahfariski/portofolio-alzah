import { cache } from "react";
import { collection, doc, getDoc, getDocs, Timestamp } from "firebase/firestore";
import { IMAGE_OVERRIDES } from "@/config/site";
import snapshotProjects from "@/data/projects-live.json";
import { sampleEducations, sampleExperiences } from "@/fixtures/sample-data";
import { db } from "@/firebase/firebase.config";
import type { CompanyExperience, Education, Project, ProjectDetail } from "./types";

const TIMEOUT_MS = 8000;

// SAMPLE_DATA=1 memakai salinan lokal tanpa menyentuh Firestore (untuk pengujian tampilan).
const useSnapshot = process.env.SAMPLE_DATA === "1";

function withTimeout<T>(promise: Promise<T>): Promise<T> {
  let timer: ReturnType<typeof setTimeout>;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(`Firestore timeout setelah ${TIMEOUT_MS} ms`)), TIMEOUT_MS);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

// Timestamp menjadi objek polos supaya bisa dikirim ke Client Component.
function serialize(value: unknown): unknown {
  if (value instanceof Timestamp) return { seconds: value.seconds, nanoseconds: value.nanoseconds };
  if (Array.isArray(value)) return value.map(serialize);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, serialize(item)]));
  }
  return value;
}

// Bila Firestore gagal atau kosong, pakai salinan lokal supaya situs tidak pernah tampil kosong.
async function readCollection<T>(name: string, snapshot: T[]): Promise<T[]> {
  if (useSnapshot) return snapshot;
  try {
    const { docs } = await withTimeout(getDocs(collection(db, name)));
    if (docs.length > 0) return docs.map((item) => serialize({ ...item.data(), id: item.id }) as T);
    console.warn(`Koleksi "${name}" kosong; memakai salinan lokal.`);
  } catch (error) {
    console.error(`Gagal membaca koleksi "${name}"; memakai salinan lokal.`, error);
  }
  return snapshot;
}

// Pengalaman, terbaru dulu (perusahaan dan jabatan di dalamnya).
export async function getExperiences(): Promise<CompanyExperience[]> {
  const byNewest = (a: { periodStart: { seconds: number } }, b: { periodStart: { seconds: number } }) =>
    b.periodStart.seconds - a.periodStart.seconds;
  const experiences = await readCollection("experiences", sampleExperiences);
  return experiences.map((item) => ({ ...item, work: [...item.work].sort(byNewest) })).sort(byNewest);
}

export function getEducation(): Promise<Education[]> {
  return readCollection("educations", sampleEducations);
}

// Semua proyek, terbaru dulu; proyek tanpa tanggal di akhir.
export const getProjects = cache(async (): Promise<Project[]> => {
  const projects = await readCollection("projects", snapshotProjects as Project[]);
  return projects
    .map((project) => ({ ...project, imageUrl: IMAGE_OVERRIDES[project.id] ?? project.imageUrl }))
    .sort((a, b) => (b.year?.seconds ?? 0) - (a.year?.seconds ?? 0));
});

// Tautan gambar Google bisa kedaluwarsa dan berubah menjadi halaman HTML; yang seperti itu tidak ditampilkan.
async function isImage(url: string): Promise<boolean> {
  try {
    const response = await fetch(url, { method: "HEAD", signal: AbortSignal.timeout(TIMEOUT_MS) });
    return response.ok && (response.headers.get("content-type") ?? "").startsWith("image/");
  } catch {
    return false;
  }
}

export const getProjectDetail = cache(async (id: string): Promise<ProjectDetail | null> => {
  if (useSnapshot) return null;
  try {
    const snapshot = await withTimeout(getDoc(doc(db, "projectDetails", id)));
    if (!snapshot.exists()) return null;
    const detail = serialize(snapshot.data()) as ProjectDetail;
    const gallery = detail.gallery ?? [];
    const reachable = await Promise.all(gallery.map(isImage));
    return { ...detail, gallery: gallery.filter((_, index) => reachable[index]) };
  } catch (error) {
    console.error(`Gagal membaca detail proyek "${id}".`, error);
    return null;
  }
});
