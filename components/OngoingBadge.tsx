import { TEXT, type Lang } from "@/lib/i18n";

export default function OngoingBadge({ lang }: { lang: Lang }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-sm font-medium text-ink ring-1 ring-black/8">
      <span aria-hidden className="size-2 rounded-full bg-[#34c759]" />
      {TEXT[lang].project.ongoing}
    </span>
  );
}
