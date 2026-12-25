import { Suspense } from "react";
import { PageHeader } from "@/components/site/PageHeader";
import { ProductCard } from "@/components/site/ProductCard";
import { ProductsBrowser } from "@/components/site/ProductsBrowser";
import { productsData } from "@/data/products";
import {
  generateOrganizationStructuredData,
  generateProductsListStructuredData,
  generateProductsPageMetadata,
  generateWebSiteStructuredData,
} from "@/lib/meta";

export const metadata = generateProductsPageMetadata();

export default function ProductsPage() {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.srijayasaktiedibileoils.com").replace(/\/$/, "");
  const structured = [
    generateProductsListStructuredData(productsData),
    generateOrganizationStructuredData(),
    generateWebSiteStructuredData(),
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Products", item: `${siteUrl}/products` },
      ],
    },
  ];

  return (
    <>
      {structured.map((data, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
      ))}
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
        title="Edible oils and bakery fats"
        lead={`${productsData.length} packs across our own brands, from 500 ml pouches for the home to 15 kg tins for kitchens and resellers.`}
      />
      <section className="pb-[var(--section-y)]" aria-label="Product list">
        <div className="wrap">
          <Suspense
            fallback={
              <div className="mt-[124px] grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
                {productsData.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            }
          >
            <ProductsBrowser products={productsData} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
