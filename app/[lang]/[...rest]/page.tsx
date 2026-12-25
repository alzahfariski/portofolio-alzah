import { notFound } from "next/navigation";

// Unknown addresses show the site's own 404 page in the right language.
export default function UnknownPage() {
  notFound();
}
