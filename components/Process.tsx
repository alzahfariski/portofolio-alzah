import { TEXT, type Lang } from "@/lib/i18n";

export default function Process({ lang }: { lang: Lang }) {
  const t = TEXT[lang].process;

  return (
    <section aria-labelledby="process-title" className="container-page pb-24 md:pb-36">
      <h2 id="process-title" className="max-w-3xl text-3xl md:text-[2.75rem]">
        {t.title}
      </h2>
      <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {t.steps.map((step) => (
          <li key={step.title} className="border-t border-ink pt-5">
            <h3 className="text-xl">{step.title}</h3>
            <p className="mt-3 text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
