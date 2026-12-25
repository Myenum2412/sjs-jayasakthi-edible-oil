"use client";

import { useSearchParams } from "next/navigation";
import { QuoteForm } from "./QuoteForm";

/** Pre-fills the form when the visitor arrives from a product page or the shortlist. */
export function BulkQuoteForm() {
  const product = (useSearchParams().get("product") ?? "").slice(0, 1500);
  const isList = product.includes(", ") || product.length > 70;
  return (
    <QuoteForm
      key={product}
      defaultInterest={isList ? "" : product}
      defaultMessage={isList ? `Please quote for: ${product}` : ""}
    />
  );
}
