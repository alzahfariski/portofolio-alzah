# Alzah Fariski, portfolio

The portfolio site at [alzahfariski.vercel.app](https://alzahfariski.vercel.app), built with Next.js 16, React 19, Tailwind CSS 4, and Firestore.

![Home page](public/img/preview.png)

## Running locally

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Create a `.env` file with the Firebase configuration:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

## Editing content

| What to change | Where |
| --- | --- |
| Name, role, contact details, CV link | `config/site.ts` |
| Featured projects on the home page | Firestore: `highlight` (true) and `order` in `projects` |
| Projects still being built | Firestore: `status` = `ongoing` in `projects` |
| Project images and YouTube video | Firestore: `gallery` and `videoUrl` in `projectDetails` |
| Projects and their details | Firestore: `projects`, `projectDetails` |
| Experience and education | Firestore: `experiences`, `educations` |
| Interface text, both languages | `lib/i18n.ts` |
| English versions of Indonesian Firestore text | `data/translations.json` |
| Colors and typeface | `app/globals.css` |

Pages are regenerated within an hour of a visit after Firestore data changes.

## Languages

English is served at `/`, Indonesian at `/id`. The toggle in the header switches between them on the same page.

The Indonesian site shows Firestore text as written; the English site shows its translation. `data/translations.json` maps exact Indonesian source text to English, so if you edit an Indonesian text in Firestore, update its entry too.

## Structure

- `app/[lang]/`: home, project list (`/project`), and project details (`/project/[id]`)
- `lib/i18n.ts`: languages, addresses, and interface text
- `components/`: page sections
- `lib/firestore.ts`: all data reads, server only
- `lib/format.ts`: date formatting (Jakarta time) and spelling fixes

## Local data copy

`data/projects-live.json` (25 Dec 2026) and `fixtures/sample-data.ts` (21 Nov 2026) are copies of the public data. They are used automatically when Firestore cannot be read, or on purpose with `SAMPLE_DATA=1 npm run build`.
