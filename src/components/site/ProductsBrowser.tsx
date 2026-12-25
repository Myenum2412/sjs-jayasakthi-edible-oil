"use client";

import { Search, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import type { Product } from "@/data/products";
import { productGroups } from "@/lib/site";
import { ProductCard } from "./ProductCard";

export function ProductsBrowser({ products }: { products: Product[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [group, setGroup] = useState<string>(params.get("group") ?? "all");
  const [query, setQuery] = useState<string>(params.get("search") ?? "");

  const sync = (nextGroup: string, nextQuery: string) => {
    const sp = new URLSearchParams();
    if (nextGroup !== "all") sp.set("group", nextGroup);
    if (nextQuery.trim()) sp.set("search", nextQuery.trim());
    const qs = sp.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const visible = useMemo(() => {
    const g = productGroups.find((x) => x.id === group);
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (g && !(g.categories as readonly string[]).includes(p.category ?? ""))
        return false;
      if (!q) return true;
      return [p.name, p.category, p.type, p.size].some((v) =>
        v?.toLowerCase().includes(q),
      );
    });
  }, [products, group, query]);

  const choose = (id: string) => {
    setGroup(id);
    sync(id, query);
  };

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="-mx-[var(--gutter)] overflow-x-auto px-[var(--gutter)] lg:mx-0 lg:px-0"
          role="group"
          aria-label="Filter by product line"
        >
          <div className="flex gap-2">
            <button
              type="button"
              className="chip"
              aria-pressed={group === "all"}
              onClick={() => choose("all")}
            >
              All products
            </button>
            {productGroups.map((g) => (
              <button
                key={g.id}
                type="button"
                className="chip"
                aria-pressed={group === g.id}
                onClick={() => choose(g.id)}
              >
                {g.name}
              </button>
            ))}
          </div>
        </div>
        <div className="relative w-full lg:w-80">
          <label htmlFor="product-search" className="sr-only">
            Search products
          </label>
          <Search
            className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <input
            id="product-search"
            type="search"
            className="input !rounded-full !pl-11 !pr-11"
            placeholder="Search by oil, brand or size"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onBlur={() => sync(group, query)}
            onKeyDown={(e) => e.key === "Enter" && sync(group, query)}
          />
          {query ? (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => {
                setQuery("");
                sync(group, "");
              }}
              className="absolute right-1.5 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-bone-2 hover:text-ink"
            >
              <X className="size-4" aria-hidden />
            </button>
          ) : null}
        </div>
      </div>

      <p className="mt-8 text-sm text-muted-foreground" aria-live="polite">
        Showing {visible.length} of {products.length} products
      </p>

      {visible.length ? (
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
          {visible.map((p, i) => (
            <ProductCard key={p.id} product={p} priority={i < 4} />
          ))}
        </div>
      ) : (
        <div className="card mt-4 p-10 text-center">
          <p className="t-h3">No products match &ldquo;{query}&rdquo;.</p>
          <p className="t-muted mt-2">
            Try a brand name such as Gem or Arun Gold, or a size such as 15 kg.
          </p>
        </div>
      )}
    </div>
  );
}
