import { ArrowRight, Phone } from "lucide-react";
import Image from "next/image";
import { Suspense } from "react";
import { BrandIcon } from "@/components/site/BrandIcon";
import { BulkQuoteForm } from "@/components/site/BulkQuoteForm";
import { PageHeader } from "@/components/site/PageHeader";
import { QuoteForm } from "@/components/site/QuoteForm";
import { productsData } from "@/data/products";
import { generateMetadata as generateBaseMetadata } from "@/lib/meta";
import { brandOf, productGroups, site } from "@/lib/site";

export const metadata = generateBaseMetadata({
  title: "Wholesale Edible Oils in Salem | Bulk Order Sri Jayasakthi",
  description:
    "Bulk cooking oil, castor oil and bakery vanaspati direct from our Salem plant. 15 kg tins and cartons of pouches for distributors, hotels, caterers and bakeries. Request a quote.",
  keywords:
    "bulk order, wholesale edible oils Salem, bulk oil suppliers Salem, cooking oil distributor Tamil Nadu, vanaspati wholesale, 15 kg oil tin price",
  url: "/bulk-order",
});

const sizeOrder = (s: string) => {
  const n = parseFloat(s);
  return /ml/i.test(s) ? n / 1000 : n;
};

const steps = [
  {
    title: "Send your requirement",
    text: "The product, the pack size and roughly how much you need each order. The form below or a phone call both work.",
  },
  {
    title: "We confirm the price",
    text: "Our sales desk calls you back with a price for your quantity and a dispatch date from the Salem plant.",
  },
  {
    title: "Your order is dispatched",
    text: "Tins and cartons are loaded at Kandhampatty and delivered to you, or kept ready for collection.",
  },
];

export default function BulkOrderPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.srijayasaktiedibileoils.com/" },
      { "@type": "ListItem", position: 2, name: "Bulk Orders", item: "https://www.srijayasaktiedibileoils.com/bulk-order" },
    ],
  };
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Bulk Edible Oil Supply",
    provider: { "@id": "https://www.srijayasaktiedibileoils.com/#organization" },
    areaServed: "Tamil Nadu",
    serviceType: "Wholesale edible oil supply",
    description: "Bulk supply of cooking oils, castor oil, and bakery vanaspati for distributors, hotels, caterers, bakeries, and retailers.",
    url: "https://www.srijayasaktiedibileoils.com/bulk-order",
  };
  const table = productGroups.map((g) => {
    const items = productsData.filter((p) =>
      (g.categories as readonly string[]).includes(p.category ?? ""),
    );
    const sizes = Array.from(
      new Set(
        items.map((p) => p.size.replace("Liter", "L").replace("Kg", "kg")),
      ),
    ).sort((a, b) => sizeOrder(a) - sizeOrder(b));
    const brands = Array.from(new Set(items.map(brandOf)));
    return { ...g, sizes, brands, count: items.length };
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Bulk orders" }]}
        title="Bulk edible oil, direct from our Salem plant"
        lead="Distributors, hotels, caterers and bakeries buy straight from the refinery: 15 kg tins, cartons of pouches and commercial bakery packs."
        aside={
          <div
            className="photo zoom relative aspect-[4/3] lg:aspect-[4/5]"
            data-enter-photo
          >
            <Image
              src="/products/suriya-drop-refined-oil-13kg/suriya-drop-refined-oil-13kg-theme.webp"
              alt="A tin of Suriya Drops refined oil in a kitchen"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        }
      >
        <a href="#quote" className="btn btn-primary">
          Request a bulk quote
          <ArrowRight className="btn-arrow size-4" aria-hidden />
        </a>
        <a href={`tel:${site.phones[0].tel}`} className="btn btn-secondary">
          <Phone className="size-4" aria-hidden /> Call sales
        </a>
      </PageHeader>

      {/* What you can order */}
      <section className="section ground-sand" aria-labelledby="packs-title">
        <div className="wrap">
          <h2 id="packs-title" className="t-h2 max-w-[20ch]">
            What you can order in bulk
          </h2>
          <p className="t-lead mt-5">
            Every line ships in commercial packs. Mixed loads across brands are
            welcome.
          </p>
          <div className="mt-12 hidden md:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-ink/70">
                  <th scope="col" className="t-label py-4 pr-6">
                    Product line
                  </th>
                  <th scope="col" className="t-label py-4 pr-6">
                    Brands
                  </th>
                  <th scope="col" className="t-label py-4">
                    Pack sizes
                  </th>
                </tr>
              </thead>
              <tbody>
                {table.map((row) => (
                  <tr key={row.id} className="border-b border-line align-top">
                    <th scope="row" className="py-6 pr-6">
                      <span className="t-h3 block">{row.name}</span>
                      <span className="mt-1 block text-sm font-normal text-muted-foreground">
                        {row.count} products
                      </span>
                    </th>
                    <td className="py-6 pr-6 text-ink-2">
                      {row.brands.join(", ")}
                    </td>
                    <td className="py-6">
                      <ul className="flex flex-wrap gap-2">
                        {row.sizes.map((s) => (
                          <li
                            key={s}
                            className="rounded-full border border-line bg-[#fbfaf6] px-3 py-1 text-sm font-medium text-ink"
                          >
                            {s}
                          </li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="rule-list mt-10 md:hidden">
            {table.map((row) => (
              <li key={row.id} className="py-6">
                <h3 className="t-h3">{row.name}</h3>
                <p className="t-muted mt-1 text-[0.95rem]">
                  {row.brands.join(", ")}
                </p>
                <ul
                  className="mt-3 flex flex-wrap gap-2"
                  aria-label={`${row.name} pack sizes`}
                >
                  {row.sizes.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-line bg-[#fbfaf6] px-3 py-1 text-sm font-medium text-ink"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How an order works */}
      <section className="section" aria-labelledby="steps-title">
        <div className="wrap grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 id="steps-title" className="t-h2">
              How a bulk order works
            </h2>
            <ol className="rule-list mt-10">
              {steps.map((s, i) => (
                <li
                  key={s.title}
                  className="grid grid-cols-[3rem_1fr] gap-4 py-7"
                >
                  <span className="font-display text-3xl leading-none text-leaf">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="t-h3">{s.title}</h3>
                    <p className="t-muted mt-2">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="photo zoom relative aspect-[4/3] lg:col-span-6 lg:aspect-square">
            <Image
              src="/media/factory.webp"
              alt="Loading bays at the Sri Jayasakthi plant in Kandhampatty, Salem"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* The form */}
      <section
        id="quote"
        className="section ground-sand"
        aria-labelledby="quote-title"
      >
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="quote-title" className="t-h2">
              Request a bulk quote
            </h2>
            <p className="t-lead mt-5">
              Tell us the product, pack and quantity. We reply {site.hours}.
            </p>
            <ul className="mt-10 space-y-2">
              {site.phones.map((p) => (
                <li key={p.tel}>
                  <a
                    href={`tel:${p.tel}`}
                    className="inline-flex min-h-11 items-center gap-3 text-ink"
                  >
                    <Phone className="size-4 text-leaf" aria-hidden />
                    <span className="link">{p.display}</span>
                    <span className="text-sm text-muted-foreground">
                      {p.label}
                    </span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-3 text-ink"
                >
                  <BrandIcon name="whatsapp" size={18} />
                  <span className="link">WhatsApp the sales desk</span>
                </a>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-8">
            <Suspense fallback={<QuoteForm />}>
              <BulkQuoteForm />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
