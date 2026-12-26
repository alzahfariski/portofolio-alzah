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
| Projects and their details | Firestore: `projects`, `projectDetails` (see [Projects](#projects)) |
| Experience and education | Firestore: `experiences`, `educations` |
| Interface text, both languages | `lib/i18n.ts` |
| English versions of Indonesian Firestore text | `data/translations.json` |
| Colors and typeface | `app/globals.css` |

Pages are regenerated within an hour of a visit after Firestore data changes.

## Projects

Each project is a document in `projects`. Its optional details are in `projectDetails`, in a document with the same id. The id is also the address of the project: `/project/<id>`.

Fields that are not required can be `null` or left out; the site hides what is empty.

### `projects`

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `title` | string | Yes | |
| `imageUrl` | string | | Cover, ideally a 4:5 poster. Without it a default picture is shown |
| `description` | string | | One or two sentences; the home page shows the first |
| `category` | string | | `Mobile App`, `WebApp`, or `Website` |
| `year` | timestamp | | Groups and sorts the projects, newest first. For an ongoing project, the start date |
| `highlight` | boolean | | `true` shows the project on the home page |
| `order` | number | | Position on the home page: `1`, `2`, `3`. Projects without it follow, newest first |
| `status` | string | | `ongoing` while the project is still being built |
| `client` | string | | |
| `linkUrl` | string | | Must start with `https://` |
| `tags` | array of strings | | Not shown on the site |

If no project is highlighted, the home page shows the four newest.

### `projectDetails`

| Field | Type | Notes |
| --- | --- | --- |
| `role` | string | |
| `technologies` | array of strings | |
| `duration` | string | |
| `fullDescription` | string | Paragraphs are separated by an empty line |
| `features` | array of strings | |
| `gallery` | array of strings | More images, besides the cover |
| `videoUrl` | string | A YouTube link: `youtu.be`, `watch`, or Shorts |

### Images

`imageUrl` and `gallery` take links to the sites listed in `IMAGE_HOSTS` (`config/site.ts`), or paths to files in `public/`, such as `/images/projects/habitly/1.webp`.

Google Drive preview links (`lh3.googleusercontent.com/rd-d/...`) can expire. A dead cover is replaced by the default picture, and dead gallery images are left out.

## Languages

English is served at `/`, Indonesian at `/id`. The toggle in the header switches between them on the same page.

Write Firestore text in Indonesian. The Indonesian site shows it as written; the English site shows its translation. `data/translations.json` maps exact Indonesian source text to English, so after adding or editing a text in Firestore, add or update its entry too. Text without an entry appears in Indonesian on the English site.

## Structure

- `app/[lang]/`: home, project list (`/project`), and project details (`/project/[id]`)
- `lib/i18n.ts`: languages, addresses, and interface text
- `components/`: page sections
  - `ProjectStack`, `ProjectMedia`: the stacked project cards on the home page, with their photos and video
  - `ProjectGallery`: the project list, with its filter and search
  - `SafeImage`: an image with the default picture as its fallback
- `lib/firestore.ts`: all data reads, server only
- `lib/youtube.ts`: reads the video id from a YouTube link
- `lib/format.ts`: date formatting (Jakarta time) and spelling fixes

## Deployment

Vercel deploys the `main` branch only (`vercel.json`).

## Local data copy

`data/projects-live.json` (26 Dec 2026) and `fixtures/sample-data.ts` (21 Nov 2026) are copies of the public data. They are used automatically when Firestore cannot be read, or on purpose with `SAMPLE_DATA=1 npm run build`. The copy has no `projectDetails`.
