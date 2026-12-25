import { ArrowRight, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { productsData } from "@/data/products";
import { primaryAction, site } from "@/lib/site";
import { PageHeader } from "./PageHeader";
import { ProductCard } from "./ProductCard";
import { SectionHead } from "./SectionHead";

const reasons = [
  [
    "Made here since 1985",
    "Our plant is in Kandhampatty, so oil reaches Salem shops and kitchens fresh from the line.",
  ],
  [
    "Factory prices",
    "Buy direct from the maker, with no middleman between the refinery and your order.",
  ],
  [
    "Delivery across Salem",
    "Free delivery across Salem, and quick dispatch to Namakkal, Erode and nearby districts.",
  ],
  [
    "Every pack size",
    "From 500 ml pouches for the home to 15 kg tins for hotels, caterers and resellers.",
  ],
];

export function SalemLanding({ path }: { path: string }) {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://www.srijayasaktiedibileoils.com";
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteUrl}${path}`,
    name: "Sri Jayasakthi Edible Oils - Salem",
    description:
      "Edible oil manufacturer in Salem, Tamil Nadu: coconut, groundnut, sunflower, rice bran and palm oils, castor oil and bakery vanaspati, factory direct.",
    url: `${siteUrl}${path}`,
    telephone: site.phones[0].tel,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "383/9, Pillayar Nagar, near Moola Pillaiyar Kovil, Kandhampatty",
      addressLocality: "Salem",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
      postalCode: "636005",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "11.6643",
      longitude: "78.1460",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:00",
        closes: "18:00",
      },
    ],
    priceRange: "₹₹",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <PageHeader
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Edible oils in Salem" },
        ]}
        title="Edible oils made in Salem, sold in Salem"
        lead="Coconut, groundnut, sunflower, rice bran and palm oils, castor oil and vanaspati, straight from our Kandhampatty plant to your shop or kitchen."
        aside={
          <div
            className="photo relative aspect-[4/3] lg:aspect-[4/5]"
            data-enter-photo
          >
            <Image
              src="/products/gem-groundnut-oil-15kg/gem-groundnut-oil-theme.webp"
              alt="A tin of Gem groundnut oil with groundnuts and a bowl of oil"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        }
      >
        <Link href="#salem-products" className="btn btn-primary">
          Browse the range
          <ArrowRight className="btn-arrow size-4" aria-hidden />
        </Link>
        <a href={`tel:${site.phones[0].tel}`} className="btn btn-secondary">
          <Phone className="size-4" aria-hidden /> {site.phones[0].display}
        </a>
      </PageHeader>

      <section className="section ground-sand" aria-labelledby="why-title">
        <div className="wrap grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 id="why-title" className="t-h2">
              Why Salem buys from Sri Jayasakthi
            </h2>
            <dl className="rule-list mt-10">
              {reasons.map(([k, v]) => (
                <div key={k} className="py-6">
                  <dt className="t-h3">{k}</dt>
                  <dd className="t-muted mt-2">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="photo zoom relative aspect-[4/3] lg:col-span-6 lg:aspect-square">
            <Image
              src="/media/factory.webp"
              alt="The Sri Jayasakthi plant in Kandhampatty, Salem"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section
        id="salem-products"
        className="section"
        aria-labelledby="salem-products-title"
      >
        <div className="wrap">
          <SectionHead
            id="salem-products-title"
            title="Our oils available in Salem"
            lead="Every pack below can be delivered across Salem or ordered in bulk."
            action={
              <Link href={primaryAction.href} className="btn btn-secondary">
                {primaryAction.label}
                <ArrowRight className="btn-arrow size-4" aria-hidden />
              </Link>
            }
          />
          <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
            {productsData.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
