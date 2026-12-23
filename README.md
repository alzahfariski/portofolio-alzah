# Alzah Fariski, portofolio

Situs portofolio [alzahfariski.vercel.app](https://alzahfariski.vercel.app), dibangun dengan Next.js 16, React 19, Tailwind CSS 4, dan Firestore.

![Tampilan beranda](public/img/preview.png)

## Menjalankan

Perlu Node.js 20.9 atau lebih baru.

```bash
npm install
npm run dev
```

Buat berkas `.env` berisi konfigurasi Firebase:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

## Mengubah isi

| Yang diubah | Tempatnya |
| --- | --- |
| Nama, peran, kontak, tautan CV | `config/site.ts` |
| Proyek pilihan di beranda | `FEATURED_IDS` di `config/site.ts` |
| Proyek dan detailnya | Firestore: `projects`, `projectDetails` |
| Pengalaman dan pendidikan | Firestore: `experiences`, `educations` |
| Warna dan huruf | `app/globals.css` |

Halaman dibuat ulang paling lama satu jam setelah data Firestore berubah.

## Struktur

- `app/`: beranda, daftar proyek (`/project`), dan detail proyek (`/project/[id]`)
- `components/`: bagian halaman
- `lib/firestore.ts`: semua pembacaan data, hanya di server
- `lib/format.ts`: format tanggal (WIB) dan perapian ejaan

## Salinan data lokal

`data/projects-live.json` dan `fixtures/sample-data.ts` adalah salinan data publik per 21 Nov 2026. Salinan ini dipakai otomatis bila Firestore gagal dibaca, atau secara sengaja dengan `SAMPLE_DATA=1 npm run build`.
