// SATU TEMPAT TEKS YANG SERING DIEDIT FOUNDER.
// Ubah nilai di dalam tanda kutip, simpan, commit ke cabang, lalu deploy (oleh founder).
// Jangan menaruh sandi, token, atau kunci di berkas ini: berkas ini ikut publik.
export const SITE = {
  url: "https://alzahfariski.vercel.app",
  name: "Alzah Fariski",
  role: "End-to-End Software Developer",
  lead: "Saya merancang, membangun, merilis, dan merawat aplikasi mobile dan web, dari perancangan sampai deployment dan pemeliharaan, dalam satu tangan.",
  description:
    "End-to-End Software Developer: dari perancangan, pembangunan, deployment, sampai pemeliharaan aplikasi mobile dan web (Flutter, Next.js, Laravel).",
  email: "alzahfariski@gmail.com",
  // Nomor WA dari founder (keputusan 20 Nov 2026): tampilan tertulis + tautan wa.me (format internasional).
  whatsappLabel: "0822-4328-3356",
  whatsappUrl: "https://wa.me/6282243283356",
  linkedinLabel: "alzah-fariski",
  linkedinUrl: "https://www.linkedin.com/in/alzah-fariski",
  githubLabel: "alzahfariski",
  githubUrl: "https://github.com/alzahfariski",
  instagramUrl: "https://instagram.com/alzahfariski",
  cvUrl: "https://drive.google.com/file/d/1yoZUB135W4-tWO-RI3nFBOJuzWTiAYCa/view?usp=sharing",
  // Tombol "Ajak kerja sama": sementara ke email (belum ada keputusan founder soal WhatsApp/formulir).
  ctaUrl: "mailto:alzahfariski@gmail.com",
  ctaLabel: "Ajak kerja sama",
} as const;

// Proyek yang tampil besar di beranda, berurutan. Nilainya id dokumen di koleksi "projects" Firestore.
export const FEATURED_IDS = ["habitly", "VazkwOHOyfRXpk5CM5qP", "elator", "selim"];

// Pengganti gambar dari Firestore. Gambar asli kedua proyek ini memuat email dan nama orang,
// jadi yang dipakai adalah potongan tanpa data pribadi.
export const IMAGE_OVERRIDES: Record<string, string> = {
  elator: "/images/projects/elator.webp",
  selim: "/images/projects/selim.webp",
};
