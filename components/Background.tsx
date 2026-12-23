import type { ReactNode } from "react";
import { getEducation, getExperiences } from "@/lib/firestore";
import { formatMonth, formatPeriodText, tidy } from "@/lib/format";

function Group({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-judul`} className="grid gap-6 md:grid-cols-12 md:gap-8">
      <h2 id={`${id}-judul`} className="text-3xl md:col-span-4 md:text-[2.75rem]">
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

export default async function Background() {
  const [experiences, educations] = await Promise.all([getExperiences(), getEducation()]);

  return (
    <div className="container-page space-y-24 pb-24 md:space-y-32 md:pb-36">
      <Group id="pengalaman" title="Pengalaman">
        {experiences.map((item) => (
          <Row key={item.company} title={item.company} meta={item.location}>
            {item.work.map((work) => (
              <div key={`${work.role}-${work.periodStart.seconds}`}>
                <p>{work.role}</p>
                <p className="text-[0.9375rem] text-muted">
                  {formatMonth(work.periodStart)} – {formatMonth(work.periodEnd)}
                </p>
              </div>
            ))}
          </Row>
        ))}
      </Group>
      <Group id="pendidikan" title="Pendidikan">
        {educations.map((item) => (
          <Row key={item.institution} title={tidy(item.institution)} meta={formatPeriodText(item.period)}>
            <p>{tidy(item.degree)}</p>
            {item.activities && item.activities.length > 0 && (
              <ul className="space-y-1 text-[0.9375rem] text-muted">
                {item.activities.map((activity) => (
                  <li key={activity}>{tidy(activity)}</li>
                ))}
              </ul>
            )}
          </Row>
        ))}
      </Group>
    </div>
  );
}
