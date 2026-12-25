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
  nav: { label: "Main", language: "Language", process: "Process", projects: "Projects", experience: "Experience", contact: "Contact" },
  hero: {
    cv: "View CV (PDF)",
    status: "Open to projects",
    contact: "Contact Alzah",
    notifications: "Messages from Alzah",
    now: "now",
    messages: ["Hi, I'm Alzah, a software dev. How can I help you?", "Have an app or web idea? Just tell me about it."],
    calendar: { app: "Calendar", title: "Talk about your project", text: "Pick a time that suits you.", subject: "Time to talk about a project" },
  },
  featured: {
    title: "Selected projects",
    all: (count: number) => `View all ${count} projects`,
    view: "View project",
    play: "Play video",
    media: "Photos or video",
    photos: "Photos",
    video: "Video",
    videoTitle: (title: string) => `${title} video`,
    previous: "Previous",
    next: "Next",
  },
  process: {
    title: "One person, from design to maintenance",
    apps: ["Design", "Code", "Release", "App"],
    screens: {
      process: "Process",
      flow: "Flow",
      interface: "Interface",
      connected: "Connected",
      version: "Version 1.0",
      stores: "Stores",
      published: "Published",
      today: "Today",
      progress: "2 of 3 done",
      tasks: ["Morning walk", "Read 10 pages", "Drink water"],
      bug: { title: "Bug reported", text: "A button does not respond" },
      fix: { title: "Update installed", text: "Bug fixed, app running" },
    },
    // Every sentence is based on the experience descriptions in Firestore; no figures or result claims.
    steps: [
      {
        title: "Design",
        text: "Planning the app's flows and interface (UI/UX) before any code is written.",
        details: [
          { title: "Technical roadmap", text: "Business needs turned into a plan" },
          { title: "UI/UX flow", text: "The screens and how they connect" },
          { title: "MVP prototype", text: "Modular parts, ready to grow" },
        ],
      },
      {
        title: "Development",
        text: "Building mobile apps with Flutter and web apps with Next.js or Laravel, including APIs and Firebase.",
        details: [
          { title: "Mobile apps", text: "Flutter for Android and iOS" },
          { title: "Web apps", text: "Next.js and Laravel" },
          { title: "Backend", text: "REST APIs, secure sign-in, and Firebase" },
        ],
      },
      {
        title: "Release",
        text: "Publishing apps to the Play Store and App Store, and setting up CI/CD workflows.",
        details: [
          { title: "App stores", text: "Play Store and App Store" },
          { title: "CI/CD", text: "Workflows for building and releasing" },
          { title: "Web deployment", text: "Websites and web apps online" },
        ],
      },
      {
        title: "Maintenance",
        text: "Maintaining and fixing apps after release.",
        details: [
          { title: "Performance", text: "Loading time and responsiveness" },
          { title: "Memory and battery", text: "Lighter use on the device" },
          { title: "App updates", text: "Fixes released to the stores" },
        ],
      },
    ],
  },
  background: {
    experience: "Experience",
    education: "Education",
    awards: "Awards",
    courses: "Courses",
    national: "National event",
    current: "Current role",
    types: { Remote: "Remote", Hybrid: "Hybrid", Office: "On-site" },
  },
  contact: {
    title: "Have a project to discuss?",
    text: "A short message is enough. I reply by email or WhatsApp.",
  },
  projects: {
    title: "Projects",
    description: (name: string, role: string) =>
      `Projects by ${name}, ${role}: mobile and web apps, from design to maintenance.`,
    all: "All",
    other: "Other",
    lead: "Mobile and web apps, from design to maintenance.",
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
    ongoing: "In progress",
    ongoingNote: "This project is still being built. Its screens and features may change before release.",
    started: "Started",
    plannedFeatures: "Features in the works",
    noImage: "Image coming soon",
    about: "About",
    video: "Video",
    watch: "Watch video",
    gallery: "Gallery",
    next: "Next project",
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
  nav: { label: "Utama", language: "Bahasa", process: "Proses", projects: "Proyek", experience: "Pengalaman", contact: "Kontak" },
  hero: {
    cv: "Lihat CV (PDF)",
    status: "Terbuka untuk proyek",
    contact: "Hubungi Alzah",
    notifications: "Pesan dari Alzah",
    now: "sekarang",
    messages: ["Halo, saya Alzah, software dev. Ada yang bisa dibantu?", "Punya ide aplikasi atau web? Ceritakan saja dulu."],
    calendar: { app: "Kalender", title: "Ngobrol soal proyek", text: "Pilih waktu yang cocok.", subject: "Jadwal ngobrol proyek" },
  },
  featured: {
    title: "Proyek pilihan",
    all: (count) => `Lihat semua ${count} proyek`,
    view: "Lihat proyek",
    play: "Putar video",
    media: "Foto atau video",
    photos: "Foto",
    video: "Video",
    videoTitle: (title) => `Video ${title}`,
    previous: "Sebelumnya",
    next: "Berikutnya",
  },
  process: {
    title: "Satu orang, dari rancangan sampai pemeliharaan",
    apps: ["Desain", "Kode", "Rilis", "Aplikasi"],
    screens: {
      process: "Proses",
      flow: "Alur",
      interface: "Tampilan",
      connected: "Terhubung",
      version: "Versi 1.0",
      stores: "Toko aplikasi",
      published: "Sudah terbit",
      today: "Hari ini",
      progress: "2 dari 3 selesai",
      tasks: ["Jalan pagi", "Baca 10 halaman", "Minum air"],
      bug: { title: "Laporan bug", text: "Tombol tidak merespons" },
      fix: { title: "Pembaruan terpasang", text: "Bug diperbaiki, aplikasi berjalan" },
    },
    steps: [
      {
        title: "Perancangan",
        text: "Merancang alur dan tampilan aplikasi (UI/UX) sebelum kode ditulis.",
        details: [
          { title: "Roadmap teknis", text: "Kebutuhan bisnis menjadi rencana kerja" },
          { title: "Alur UI/UX", text: "Susunan layar dan hubungannya" },
          { title: "Prototipe MVP", text: "Komponen modular, siap dikembangkan" },
        ],
      },
      {
        title: "Pembangunan",
        text: "Membangun aplikasi mobile dengan Flutter dan web dengan Next.js atau Laravel, lengkap dengan API dan Firebase.",
        details: [
          { title: "Aplikasi mobile", text: "Flutter untuk Android dan iOS" },
          { title: "Aplikasi web", text: "Next.js dan Laravel" },
          { title: "Backend", text: "REST API, login aman, dan Firebase" },
        ],
      },
      {
        title: "Perilisan",
        text: "Merilis aplikasi ke Play Store dan App Store, dan menyiapkan alur CI/CD.",
        details: [
          { title: "Toko aplikasi", text: "Play Store dan App Store" },
          { title: "CI/CD", text: "Alur build dan rilis" },
          { title: "Deployment web", text: "Website dan aplikasi web online" },
        ],
      },
      {
        title: "Pemeliharaan",
        text: "Merawat dan memperbaiki aplikasi setelah rilis.",
        details: [
          { title: "Performa", text: "Waktu muat dan responsivitas" },
          { title: "Memori dan baterai", text: "Lebih ringan di perangkat" },
          { title: "Pembaruan aplikasi", text: "Perbaikan dirilis ke toko aplikasi" },
        ],
      },
    ],
  },
  background: {
    experience: "Pengalaman",
    education: "Pendidikan",
    awards: "Penghargaan",
    courses: "Kursus",
    national: "Tingkat nasional",
    current: "Peran saat ini",
    types: { Remote: "Remote", Hybrid: "Hybrid", Office: "Di kantor" },
  },
  contact: {
    title: "Punya proyek untuk dibahas?",
    text: "Tulis singkat saja. Saya jawab lewat email atau WhatsApp.",
  },
  projects: {
    title: "Proyek",
    description: (name, role) =>
      `Kumpulan proyek ${name}, ${role}: aplikasi mobile dan web dari perancangan sampai pemeliharaan.`,
    all: "Semua",
    other: "Lainnya",
    lead: "Aplikasi mobile dan web, dari perancangan sampai pemeliharaan.",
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
    ongoing: "Sedang dikerjakan",
    ongoingNote: "Proyek ini masih dalam pengerjaan. Tampilan dan fiturnya bisa berubah sebelum rilis.",
    started: "Mulai",
    plannedFeatures: "Fitur yang disiapkan",
    noImage: "Gambar segera hadir",
    about: "Tentang",
    video: "Video",
    watch: "Tonton video",
    gallery: "Galeri",
    next: "Proyek berikutnya",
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
