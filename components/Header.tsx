import Link from "next/link";
import { SITE } from "@/config/site";

const LINKS = [
  { label: "Projects", href: "/project" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-30 bg-white">
      <div className="container-page flex h-16 items-center justify-between gap-3">
        <Link href="/" className="inline-flex min-h-11 items-center text-[0.9375rem] font-semibold tracking-tight whitespace-nowrap sm:text-[1.0625rem]">
          {SITE.name}
        </Link>
        <nav aria-label="Main">
          <ul className="flex gap-3 text-sm sm:gap-8 sm:text-[0.9375rem]">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-11 items-center text-muted transition-colors hover:text-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
