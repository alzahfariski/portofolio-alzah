// Every sentence is based on the experience descriptions in Firestore; no figures or result claims.
const STEPS = [
  { title: "Design", text: "Planning the app's flows and interface (UI/UX) before any code is written." },
  {
    title: "Development",
    text: "Building mobile apps with Flutter and web apps with Next.js or Laravel, including APIs and Firebase.",
  },
  { title: "Release", text: "Publishing apps to the Play Store and App Store, and setting up CI/CD workflows." },
  { title: "Maintenance", text: "Maintaining and fixing apps after release." },
];

export default function Process() {
  return (
    <section aria-labelledby="process-title" className="container-page pb-24 md:pb-36">
      <h2 id="process-title" className="max-w-3xl text-3xl md:text-[2.75rem]">
        One person, from design to maintenance
      </h2>
      <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step) => (
          <li key={step.title} className="border-t border-ink pt-5">
            <h3 className="text-xl">{step.title}</h3>
            <p className="mt-3 text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
