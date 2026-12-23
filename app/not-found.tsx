import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page py-24 md:py-36">
      <h1 className="text-4xl md:text-6xl">Page not found</h1>
      <p className="mt-6 text-lg text-muted">The link may have changed.</p>
      <Link href="/" className="link mt-8 inline-flex min-h-11 items-center font-medium">
        Back to home
      </Link>
    </div>
  );
}
