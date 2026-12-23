export const LANGS = ["id", "en"] as const;
export type Lang = (typeof LANGS)[number];

// English lives at the root ("/project"), Indonesian under "/id" ("/id/project").
export const DEFAULT_LANG: Lang = "en";

export const LOCALE: Record<Lang, string> = { en: "en_US", id: "id_ID" };

export function toLang(value: string | undefined): Lang {
  return LANGS.find((lang) => lang === value) ?? DEFAULT_LANG;
}

export function langFromPath(pathname: string): Lang {
  return toLang(pathname.split("/")[1]);
}

// "/project" becomes "/id/project" for Indonesian; "/#contact" becomes "/id#contact".
export function localPath(lang: Lang, path: string): string {
  return lang === DEFAULT_LANG ? path : `/${lang}${path.replace(/^\/(?=#|$)/, "")}`;
}

// The same page in another language.
export function switchPath(pathname: string, lang: Lang): string {
  return localPath(lang, pathname.replace(/^\/(?:id|en)(?=\/|$)/, "") || "/");
}

export function alternates(lang: Lang, path: string) {
  return {
    canonical: localPath(lang, path),
    languages: { en: localPath("en", path), id: localPath("id", path), "x-default": localPath(DEFAULT_LANG, path) },
  };
}

const en = {
  nav: { label: "Main", language: "Language", projects: "Projects", experience: "Experience", contact: "Contact" },
  hero: { cv: "View CV (PDF)", portrait: (name: string) => `Portrait of ${name}` },
  featured: { title: "Selected projects", all: (count: number) => `All ${count} projects`, view: "View project" },
  process: {
    title: "One person, from design to maintenance",
    // Every sentence is based on the experience descriptions in Firestore; no figures or result claims.
    steps: [
      { title: "Design", text: "Planning the app's flows and interface (UI/UX) before any code is written." },
      {
        title: "Development",
        text: "Building mobile apps with Flutter and web apps with Next.js or Laravel, including APIs and Firebase.",
      },
      { title: "Release", text: "Publishing apps to the Play Store and App Store, and setting up CI/CD workflows." },
      { title: "Maintenance", text: "Maintaining and fixing apps after release." },
    ],
  },
  background: { experience: "Experience", education: "Education" },
  contact: {
    title: "Have a project to discuss?",
    text: "A short message is enough. I reply by email or WhatsApp.",
  },
  projects: {
    title: "Projects",
    description: (name: string, role: string) =>
      `Projects by ${name}, ${role}: mobile and web apps, from design to maintenance.`,
    all: "All",
    category: "Category",
    placeholder: "Search name or client",
    search: "Search projects",
    count: (count: number) => `${count} ${count === 1 ? "project" : "projects"}`,
    empty: "No matching projects. Try another keyword or category.",
  },
  project: {
    back: "All projects",
    open: "Open project",
    features: "Key features",
    gallery: "Gallery",
    description: (title: string, name: string) => `${title}, a project by ${name}.`,
    preview: (title: string) => `${title} preview`,
    screen: (title: string, number: number) => `${title}, screen ${number}`,
    client: "Client",
    role: "Role",
    category: "Category",
    duration: "Duration",
    year: "Year",
    technology: "Technology",
  },
  notFound: { title: "Page not found", text: "The link may have changed.", back: "Back to home" },
};

const id: typeof en = {
  nav: { label: "Utama", language: "Bahasa", projects: "Proyek", experience: "Pengalaman", contact: "Kontak" },
  hero: { cv: "Lihat CV (PDF)", portrait: (name) => `Foto ${name}` },
  featured: { title: "Proyek pilihan", all: (count) => `Semua ${count} proyek`, view: "Lihat proyek" },
  process: {
    title: "Satu orang, dari rancangan sampai pemeliharaan",
    steps: [
      { title: "Perancangan", text: "Merancang alur dan tampilan aplikasi (UI/UX) sebelum kode ditulis." },
      {
        title: "Pembangunan",
        text: "Membangun aplikasi mobile dengan Flutter dan web dengan Next.js atau Laravel, lengkap dengan API dan Firebase.",
      },
      { title: "Perilisan", text: "Merilis aplikasi ke Play Store dan App Store, dan menyiapkan alur CI/CD." },
      { title: "Pemeliharaan", text: "Merawat dan memperbaiki aplikasi setelah rilis." },
    ],
  },
  background: { experience: "Pengalaman", education: "Pendidikan" },
  contact: {
    title: "Punya proyek untuk dibahas?",
    text: "Tulis singkat saja. Saya jawab lewat email atau WhatsApp.",
  },
  projects: {
    title: "Proyek",
    description: (name, role) =>
      `Kumpulan proyek ${name}, ${role}: aplikasi mobile dan web dari perancangan sampai pemeliharaan.`,
    all: "Semua",
    category: "Kategori",
    placeholder: "Cari nama atau klien",
    search: "Cari proyek",
    count: (count) => `${count} proyek`,
    empty: "Tidak ada proyek yang cocok. Coba kata kunci atau kategori lain.",
  },
  project: {
    back: "Semua proyek",
    open: "Buka proyek",
    features: "Fitur utama",
    gallery: "Galeri",
    description: (title, name) => `${title}, proyek oleh ${name}.`,
    preview: (title) => `Tampilan ${title}`,
    screen: (title, number) => `${title}, tampilan ${number}`,
    client: "Klien",
    role: "Peran",
    category: "Kategori",
    duration: "Durasi",
    year: "Tahun",
    technology: "Teknologi",
  },
  notFound: {
    title: "Halaman tidak ditemukan",
    text: "Tautannya mungkin sudah berubah.",
    back: "Kembali ke beranda",
  },
};

export const TEXT: Record<Lang, typeof en> = { en, id };
