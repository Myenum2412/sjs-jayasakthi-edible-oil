"use client";

import { ArrowRight, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ProductCard } from "@/components/site/ProductCard";
import { type Product, productsData } from "@/data/products";

const read = (): string[] => {
  try {
    return JSON.parse(localStorage.getItem("wishlist") || "[]");
  } catch {
    return [];
  }
};

export function ShortlistView() {
  const [items, setItems] = useState<Product[] | null>(null);

  useEffect(() => {
    const load = () => {
      const ids = read();
      setItems(productsData.filter((p) => ids.includes(String(p.id))));
    };
    load();
    window.addEventListener("wishlist-updated", load);
    return () => window.removeEventListener("wishlist-updated", load);
  }, []);

  const remove = (id: number) => {
    localStorage.setItem(
      "wishlist",
      JSON.stringify(read().filter((x) => x !== String(id))),
    );
    window.dispatchEvent(new Event("wishlist-updated"));
  };

  if (items === null) return <div className="min-h-[40vh]" aria-busy="true" />;

  if (!items.length) {
    return (
      <div className="card flex flex-col items-start gap-4 p-8 md:p-12">
        <p className="t-h3">Your shortlist is empty.</p>
        <p className="t-muted max-w-[36rem]">
          Use &ldquo;Save to shortlist&rdquo; on any product page to collect the
          packs you want priced, then send them to us in one quote request.
        </p>
        <Link href="/products" className="btn btn-primary mt-2">
          Browse products
          <ArrowRight className="btn-arrow size-4" aria-hidden />
        </Link>
      </div>
    );
  }

  const quote = `/bulk-order?product=${encodeURIComponent(items.map((p) => `${p.name} (${p.size})`).join(", "))}#quote`;

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="t-muted" aria-live="polite">
          {items.length} {items.length === 1 ? "product" : "products"} saved on
          this device
        </p>
        <Link href={quote} className="btn btn-primary">
          Request a quote for these
          <ArrowRight className="btn-arrow size-4" aria-hidden />
        </Link>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
        {items.map((p) => (
          <div key={p.id} className="relative">
            <ProductCard product={p} />
            <button
              type="button"
              onClick={() => remove(p.id)}
              aria-label={`Remove ${p.name} from shortlist`}
              className="absolute right-4 top-4 inline-flex size-11 items-center justify-center rounded-full border border-line bg-bone/95 text-ink transition-colors hover:bg-ink hover:text-bone"
            >
              <X className="size-4" aria-hidden />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
