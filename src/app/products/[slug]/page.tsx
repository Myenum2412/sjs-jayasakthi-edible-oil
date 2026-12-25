import { ArrowRight, Phone } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BrandIcon } from "@/components/site/BrandIcon";
import { Breadcrumbs } from "@/components/site/PageHeader";
import { ProductCard } from "@/components/site/ProductCard";
import { ProductGallery } from "@/components/site/ProductGallery";
import { ProductUtilities } from "@/components/site/ProductUtilities";
import { SectionHead } from "@/components/site/SectionHead";
import { productsData } from "@/data/products";
import {
  generateAllProductStructuredData,
  generateProductMetadata,
} from "@/lib/meta";
import { groupOf, site } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return productsData.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const product = productsData.find((p) => p.slug === slug);
  if (!product) return { title: "Product not found" };
  return generateProductMetadata(product);
}

/** "Title: sentence" benefit strings become a term and its description. */
function splitBenefit(b: string) {
  const i = b.indexOf(":");
  return i > 0 && i < 48
    ? { term: b.slice(0, i).trim(), text: b.slice(i + 1).trim() }
    : { term: "", text: b };
}

export default async function ProductPage({ params }: Params) {
  const { slug } = await params;
  const product = productsData.find((p) => p.slug === slug);
  if (!product) notFound();

  const group = groupOf(product);
  const images = product.imageGallery?.length
    ? product.imageGallery
    : [
        product.image,
        ...(product.imageSecondary ? [product.imageSecondary] : []),
      ];

  const sameGroup = productsData.filter(
    (p) => p.id !== product.id && groupOf(p)?.id === group?.id,
  );
  const related = [
    ...sameGroup,
    ...productsData.filter(
      (p) => p.id !== product.id && !sameGroup.includes(p),
    ),
  ].slice(0, 4);

  const structured = generateAllProductStructuredData(product);
  const quoteHref = `/bulk-order?product=${encodeURIComponent(product.name)}#quote`;
  const waText = encodeURIComponent(
    `Hello, I'd like a price for ${product.name} (${product.size}).`,
  );

  // First sentence as the lead; abbreviations such as "Pvt." do not end a sentence.
  const sentences = product.description.split(
    /(?<!\b(?:Pvt|Co|Sri|No|St)\.)(?<=\.)\s+(?=[A-Z])/,
  );
  const [lead, ...rest] = sentences;
  const restText = rest.join(" ");

  return (
    <>
      {[
        structured.product,
        structured.breadcrumb,
        structured.organization,
        structured.faq,
      ].map((data, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
      ))}

      <section className="pb-[var(--section-y)] pt-[calc(var(--nav-h)+32px)] md:pt-[calc(var(--nav-h)+48px)]">
        <div className="wrap">
          <Breadcrumbs
            crumbs={[
              { label: "Home", href: "/" },
              { label: "Products", href: "/products" },
              ...(group
                ? [{ label: group.name, href: `/products?group=${group.id}` }]
                : []),
              { label: product.name },
            ]}
          />
          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <ProductGallery images={images} name={product.name} />
            </div>

            <div className="lg:col-span-5" data-enter>
              <p className="t-label">
                {product.category}
                {product.type ? ` · ${product.type}` : ""}
              </p>
              <h1 className="t-h2 mt-3">{product.name}</h1>
              <p className="t-lead mt-5">{lead}</p>

              <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-line bg-line">
                {[
                  ["Pack size", product.size],
                  ["Line", group?.name ?? product.category ?? "—"],
                ].map(([k, v]) => (
                  <div key={k} className="bg-[#fbfaf6] p-4">
                    <dt className="text-sm text-muted-foreground">{k}</dt>
                    <dd className="mt-1 font-display text-xl text-ink">{v}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <Link href={quoteHref} className="btn btn-primary">
                  Request a bulk quote
                  <ArrowRight className="btn-arrow size-4" aria-hidden />
                </Link>
                <a
                  href={`${site.whatsapp}?text=${waText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <BrandIcon name="whatsapp" size={18} />
                  Ask on WhatsApp
                </a>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <ProductUtilities id={product.id} name={product.name} />
                <a
                  href={`tel:${site.phones[0].tel}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-[0.95rem] font-medium text-ink-2 hover:text-ink"
                >
                  <Phone className="size-4" aria-hidden />{" "}
                  {site.phones[0].display}
                </a>
              </div>

              {restText ? (
                <p className="t-muted mt-8 border-t border-line pt-8 text-[0.975rem]">
                  {restText}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {product.benefits.length ? (
        <section
          className="section ground-sand"
          aria-labelledby="benefits-title"
        >
          <div className="wrap grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 id="benefits-title" className="t-h2">
                What sets this pack apart
              </h2>
            </div>
            <dl className="grid gap-x-10 gap-y-0 sm:grid-cols-2 lg:col-span-8">
              {product.benefits.map((b) => {
                const { term, text } = splitBenefit(b);
                return (
                  <div key={b} className="border-t border-line py-6">
                    {term ? (
                      <dt className="t-h3 !text-[1.2rem]">{term}</dt>
                    ) : null}
                    <dd className="t-muted mt-2 text-[0.975rem]">{text}</dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </section>
      ) : null}

      <section className="section" aria-labelledby="related-title">
        <div className="wrap">
          <SectionHead
            id="related-title"
            title={
              group
                ? `More ${group.name.toLowerCase()}`
                : "More from Sri Jayasakthi"
            }
            action={
              <Link
                href={group ? `/products?group=${group.id}` : "/products"}
                className="btn btn-secondary"
              >
                See the full range
                <ArrowRight className="btn-arrow size-4" aria-hidden />
              </Link>
            }
          />
          <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
