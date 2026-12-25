import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="pb-[var(--section-y)] pt-[calc(var(--nav-h)+96px)]">
      <div className="wrap" data-enter>
        <p className="t-label">Page not found</p>
        <h1 className="t-display mt-4 max-w-[14ch]">
          We couldn&rsquo;t find that page.
        </h1>
        <p className="t-lead mt-6">
          It may have moved. Our products and contact details are one click
          away.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/products" className="btn btn-primary">
            Browse products
            <ArrowRight className="btn-arrow size-4" aria-hidden />
          </Link>
          <Link href="/contact" className="btn btn-secondary">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
