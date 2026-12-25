// The one place for text that is edited often. Texts with en and id appear in that language;
// the other interface texts are in lib/i18n.ts.
// Change the values inside the quotes, save, commit to a branch, then deploy.
// Never put passwords, tokens, or keys in this file: it is public.
export const SITE = {
  url: "https://alzahfariski.vercel.app",
  name: "Alzah Fariski",
  role: "Software Dev",
  lead: {
    en: "I design, build, ship, and maintain mobile and web apps, handling every step from the first design to deployment and maintenance.",
    id: "Saya merancang, membangun, merilis, dan merawat aplikasi mobile dan web, dari perancangan sampai deployment dan pemeliharaan, dalam satu tangan.",
  },
  description: {
    en: "End-to-End Software Developer covering the design, development, deployment, and maintenance of mobile and web apps (Flutter, Next.js, Laravel).",
    id: "End-to-End Software Developer: dari perancangan, pembangunan, deployment, sampai pemeliharaan aplikasi mobile dan web (Flutter, Next.js, Laravel).",
  },
  email: "alzahfariski@gmail.com",
  // WhatsApp number from the founder (decided 20 Nov 2026): display label + wa.me link (international format).
  whatsappLabel: "0822-4328-3356",
  whatsappUrl: "https://wa.me/6282243283356",
  linkedinLabel: "alzah-fariski",
  linkedinUrl: "https://www.linkedin.com/in/alzah-fariski",
  githubLabel: "alzahfariski",
  githubUrl: "https://github.com/alzahfariski",
  instagramUrl: "https://instagram.com/alzahfariski",
  cvUrl: "https://drive.google.com/file/d/1yoZUB135W4-tWO-RI3nFBOJuzWTiAYCa/view?usp=sharing",
  // "Work with me" button: goes to email for now (no decision yet on WhatsApp or a form).
  ctaUrl: "mailto:alzahfariski@gmail.com",
  ctaLabel: { en: "Work with me", id: "Ajak kerja sama" },
} as const;

// Sites that project images may come from. Images from anywhere else are not shown in galleries.
export const IMAGE_HOSTS = [
  "lh3.googleusercontent.com",
  "media.licdn.com",
  "upload.wikimedia.org",
  "firebasestorage.googleapis.com",
];

// Replacements for Firestore images. The originals of these two projects show people's names and emails,
// so crops without personal data are used instead.
export const IMAGE_OVERRIDES: Record<string, string> = {
  elator: "/images/projects/elator.webp",
  selim: "/images/projects/selim.webp",
};

// Logos of employers and schools, by their name in Firestore. Kept in the project because the "imageUrl" links there
// (Google Drive previews, LinkedIn) expire. Names without an entry show no logo.
export const LOGOS: Record<string, string> = {
  "PT Cllarion Ajimat Teknologi": "/images/logos/cllarion.png",
  Diskominfotik: "/images/logos/diskominfotik.png",
  "Polda Bengkulu": "/images/logos/polda-bengkulu.png",
  "Bengkulu University": "/images/logos/universitas-bengkulu.png",
  "harisenin.com": "/images/logos/harisenin.png",
  BuildWithAngga: "/images/logos/buildwithangga.png",
  "jagoflutter.com": "/images/logos/jagoflutter.png",
};
