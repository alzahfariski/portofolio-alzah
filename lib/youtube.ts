// Accepts the usual YouTube links: watch?v=, youtu.be/, /shorts/, /embed/, and /live/.
export function youtubeId(url?: string | null): string | null {
  return (
    url?.match(
      /^https:\/\/(?:(?:www\.|m\.)?youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})(?![\w-])/,
    )?.[1] ?? null
  );
}
