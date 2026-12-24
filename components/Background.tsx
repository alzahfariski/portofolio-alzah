import Image from "next/image";
import type { ReactNode } from "react";
import { LOGOS } from "@/config/site";
import { getEducation, getExperiences } from "@/lib/firestore";
import { formatMonth, formatPeriodText, tidy } from "@/lib/format";
import { TEXT, type Lang } from "@/lib/i18n";
import { groupRoles, isCurrent, say, splitActivities, splitEducation } from "@/lib/resume";

const CARD = "rounded-3xl bg-[#f2f2f7] p-6 md:rounded-[1.75rem] md:p-8";
const META = "text-[0.9375rem] text-muted";

// The title stays in view beside its cards.
function Group({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="grid gap-6 md:grid-cols-12 md:gap-8">
      <h2 id={`${id}-title`} className="text-3xl md:sticky md:top-30 md:col-span-4 md:self-start md:text-[2.75rem]">
        {title}
      </h2>
      <div className="md:col-span-8">{children}</div>
    </section>
  );
}

// Decorative: the name is always beside it.
function Logo({ name, className }: { name: string; className: string }) {
  const src = LOGOS[name];
  if (!src) return null;
  return (
    <Image
      src={src}
      alt=""
      width={96}
      height={96}
      className={`shrink-0 rounded-[24%] bg-white object-cover ring-1 ring-black/8 ${className}`}
    />
  );
}

function Points({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5 text-[0.9375rem] leading-relaxed">
      {items.map((item) => (
        <li key={item} className="relative pl-4.5 before:absolute before:top-[0.65em] before:left-0 before:size-1.5 before:rounded-full before:bg-black/25">
          {item}
        </li>
      ))}
    </ul>
  );
}

function TrophyIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className="size-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 4h10v6a5 5 0 0 1-10 0V4ZM7 6H4v1a4 4 0 0 0 3.500 4M17 6h3v1a4 4 0 0 1-3.500 4M12 15v5M8 20h8" />
    </svg>
  );
}

export default async function Background({ lang }: { lang: Lang }) {
  const t = TEXT[lang].background;
  const [experiences, educations] = await Promise.all([getExperiences(lang), getEducation(lang)]);
  const { formal, courses } = splitEducation(educations);
  const schools = formal.map((item) => ({ ...item, ...splitActivities(item, lang, t.national) }));
  const awards = schools.flatMap((school) => school.awards);

  return (
    <div className="container-page space-y-24 pb-24 md:space-y-32 md:pb-36">
      <Group id="experience" title={t.experience}>
        <ul className="space-y-3 md:space-y-4">
          {experiences.map((item) => (
            <li key={item.company} className={CARD}>
              <div className="flex items-center gap-4">
                <Logo name={item.company} className="size-14" />
                <div>
                  <h3 className="text-2xl">{item.company}</h3>
                  <p className={`mt-1 ${META}`}>
                    {[item.location, t.types[item.type] ?? item.type].filter(Boolean).join(" · ")}
                  </p>
                </div>
              </div>
              <div className="mt-6 border-t border-black/10 pt-6">
                {groupRoles(item.work, lang).map((group) => (
                  <div
                    key={group.roles[0].periodStart.seconds}
                    className="group/block relative grid gap-4 pb-8 last:pb-0 lg:grid-cols-[2fr_3fr] lg:gap-8"
                  >
                    {/* A line connects the roles, newest first; the current one is green. */}
                    <span
                      aria-hidden
                      className="absolute top-3 -bottom-3 left-[0.28125rem] w-px bg-[#d1d1d6] group-last/block:hidden"
                    />
                    <ol>
                      {group.roles.map((role) => (
                        <li key={`${role.role}-${role.periodStart.seconds}`} className="group/role relative pb-5 pl-6 last:pb-0">
                          <span
                            aria-hidden
                            className="absolute top-3 bottom-[-0.75rem] left-[0.28125rem] w-px bg-[#d1d1d6] group-last/role:hidden"
                          />
                          <span
                            aria-hidden
                            className={`absolute top-[0.45rem] left-0 size-2.5 rounded-full ${isCurrent(role) ? "bg-[#34c759]" : "bg-[#aeaeb2]"}`}
                          />
                          <p className="leading-snug font-medium">
                            {role.role}
                            {isCurrent(role) && <span className="sr-only"> ({t.current})</span>}
                          </p>
                          <p className={`mt-0.5 ${META}`}>
                            {formatMonth(role.periodStart, lang)} – {formatMonth(role.periodEnd, lang)}
                          </p>
                        </li>
                      ))}
                    </ol>
                    <div className="pl-6 lg:pl-0">
                      <Points items={group.points} />
                      {group.technologies.length > 0 && (
                        <ul className="mt-5 flex flex-wrap gap-2">
                          {group.technologies.map((name) => (
                            <li key={name} className="rounded-full bg-white px-3 py-1 text-sm font-medium">
                              {name}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </Group>
      <Group id="education" title={t.education}>
        <div className="space-y-3 md:space-y-4">
          {schools.map((school) => (
            <div key={school.institution} className={CARD}>
              <div className="flex items-center gap-4">
                <Logo name={school.institution} className="size-14" />
                <div>
                  <h3 className="text-2xl">{tidy(school.institution, lang)}</h3>
                  <p className={`mt-1 ${META}`}>{formatPeriodText(school.period, lang)}</p>
                </div>
              </div>
              <div className="mt-6 grid gap-6 border-t border-black/10 pt-6 lg:grid-cols-[2fr_3fr] lg:gap-8">
                <div>
                  <p className="leading-snug font-medium">{say(school.degree, lang)}</p>
                  {school.description && <p className={`mt-0.5 ${META}`}>{say(school.description, lang)}</p>}
                </div>
                <Points items={school.activities} />
              </div>
            </div>
          ))}
        </div>
        {awards.length > 0 && (
          <>
            <h3 className="mt-12 text-xl">{t.awards}</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 md:gap-4">
              {awards.map((award) => (
                <li key={award.title} className={CARD}>
                  <span className="flex tile tile-green size-10 items-center justify-center text-white">
                    <TrophyIcon />
                  </span>
                  <p className="mt-5 text-lg leading-snug font-medium">{award.title}</p>
                  {award.text && <p className={`mt-1 ${META}`}>{award.text}</p>}
                </li>
              ))}
            </ul>
          </>
        )}
        {courses.length > 0 && (
          <>
            <h3 className="mt-12 text-xl">{t.courses}</h3>
            <ul className="mt-4">
              {courses.map((item) => (
                <li key={item.institution} className="grid gap-x-8 gap-y-2 border-t border-line py-5 lg:grid-cols-[2fr_3fr]">
                  <div className="flex gap-3.5">
                    <Logo name={item.institution} className="size-11" />
                    <div>
                      <p className="font-medium">{tidy(item.institution, lang)}</p>
                      <p className={META}>{say(item.degree, lang)}</p>
                      {item.period && <p className={META}>{formatPeriodText(item.period, lang)}</p>}
                    </div>
                  </div>
                  <ul className={`space-y-1 pl-14.5 lg:pl-0 ${META}`}>
                    {item.activities?.map((activity) => <li key={activity}>{say(activity, lang)}</li>)}
                  </ul>
                </li>
              ))}
            </ul>
          </>
        )}
      </Group>
    </div>
  );
}
