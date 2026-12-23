import type { ReactNode } from "react";
import { getEducation, getExperiences } from "@/lib/firestore";
import { formatMonth, formatPeriodText, tidy } from "@/lib/format";
import { TEXT, type Lang } from "@/lib/i18n";

function Group({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="grid gap-6 md:grid-cols-12 md:gap-8">
      <h2 id={`${id}-title`} className="text-3xl md:col-span-4 md:text-[2.75rem]">
        {title}
      </h2>
      <ul className="md:col-span-8">{children}</ul>
    </section>
  );
}

function Row({ title, meta, children }: { title: string; meta?: string; children: ReactNode }) {
  return (
    <li className="grid gap-x-8 gap-y-3 border-t border-line py-7 sm:grid-cols-2">
      <div>
        <h3 className="text-xl leading-snug">{title}</h3>
        {meta && <p className="mt-1 text-[0.9375rem] text-muted">{meta}</p>}
      </div>
      <div className="space-y-3">{children}</div>
    </li>
  );
}

export default async function Background({ lang }: { lang: Lang }) {
  const t = TEXT[lang].background;
  const [experiences, educations] = await Promise.all([getExperiences(lang), getEducation(lang)]);

  return (
    <div className="container-page space-y-24 pb-24 md:space-y-32 md:pb-36">
      <Group id="experience" title={t.experience}>
        {experiences.map((item) => (
          <Row key={item.company} title={item.company} meta={item.location}>
            {item.work.map((work) => (
              <div key={`${work.role}-${work.periodStart.seconds}`}>
                <p>{work.role}</p>
                <p className="text-[0.9375rem] text-muted">
                  {formatMonth(work.periodStart, lang)} – {formatMonth(work.periodEnd, lang)}
                </p>
              </div>
            ))}
          </Row>
        ))}
      </Group>
      <Group id="education" title={t.education}>
        {educations.map((item) => (
          <Row key={item.institution} title={tidy(item.institution, lang)} meta={formatPeriodText(item.period, lang)}>
            <p>{tidy(item.degree, lang)}</p>
            {item.activities && item.activities.length > 0 && (
              <ul className="space-y-1 text-[0.9375rem] text-muted">
                {item.activities.map((activity) => (
                  <li key={activity}>{tidy(activity, lang)}</li>
                ))}
              </ul>
            )}
          </Row>
        ))}
      </Group>
    </div>
  );
}
