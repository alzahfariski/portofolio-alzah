// Setiap kalimat dirujuk ke deskripsi pengalaman yang sudah ada di situs; tanpa angka dan klaim hasil.
const STEPS = [
  { title: "Perancangan", text: "Merancang alur dan tampilan aplikasi (UI/UX) sebelum kode ditulis." },
  {
    title: "Pembangunan",
    text: "Membangun aplikasi mobile dengan Flutter dan web dengan Next.js atau Laravel, lengkap dengan API dan Firebase.",
  },
  { title: "Perilisan", text: "Merilis aplikasi ke Play Store dan App Store, dan menyiapkan alur CI/CD." },
  { title: "Pemeliharaan", text: "Merawat dan memperbaiki aplikasi setelah rilis." },
];

export default function Process() {
  return (
    <section aria-labelledby="proses-judul" className="container-page pb-24 md:pb-36">
      <h2 id="proses-judul" className="max-w-3xl text-3xl md:text-[2.75rem]">
        Satu orang, dari rancangan sampai pemeliharaan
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
