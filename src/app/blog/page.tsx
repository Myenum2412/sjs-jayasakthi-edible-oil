import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/site/PageHeader";
import { manualBlogPosts, blogPosts } from "@/data/blog";
import { productsData } from "@/data/products";
import { generateMetadata as generateBaseMetadata } from "@/lib/meta";
import { site } from "@/lib/site";

export const metadata = generateBaseMetadata({
  title: "Cooking Oil Blog | Product Guides, Recipes & Tips | Sri Jayasakthi",
  description:
    "Product-wise guides, recipes, storage tips, and buying advice for coconut oil, groundnut oil, sunflower oil, rice bran oil, castor oil, and bakery vanaspati from Sri Jayasakthi Edible Oils.",
  keywords:
    "cooking oil blog, edible oil guides, coconut oil blog, groundnut oil tips, sunflower oil guide, vanaspati bakery guide, bulk cooking oil Tamil Nadu",
  url: "/blog",
});

export default function BlogIndexPage() {
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://www.srijayasaktiedibileoils.com"
  ).replace(/\/$/, "");

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${siteUrl}/blog#webpage`,
        url: `${siteUrl}/blog`,
        name: "Cooking Oil Blog | Sri Jayasakthi Edible Oils",
        description:
          "Product-wise guides on cooking oils, South Indian cooking, storage, and bulk buying.",
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog` },
        ],
      },
      {
        "@type": "ItemList",
        itemListElement: blogPosts.slice(0, 50).map((post, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${siteUrl}/blog/${post.slug}`,
          name: post.title,
        })),
      },
    ],
  };

  const [featured, ...restGuides] = manualBlogPosts;

  // Group product blogs by primary related product
  const byProduct = productsData.map((p) => {
    const posts = blogPosts.filter((b) => b.relatedProductSlugs?.[0] === p.slug);
    return { product: p, posts };
  }).filter((g) => g.posts.length > 0);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="pb-10 pt-[calc(var(--nav-h)+48px)] md:pt-[calc(var(--nav-h)+72px)]">
        <div className="wrap" data-enter>
          <Breadcrumbs crumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]} />
          <p className="t-label mt-6">Cooking guides & product knowledge</p>
          <h1 className="t-display mt-3 max-w-[16ch]">
            Edible oil guides for every kitchen and business.
          </h1>
          <p className="t-lead mt-6 max-w-[42rem]">
            Practical guides for home cooks, restaurants, caterers, bakeries, and
            distributors. Find product-specific advice for coconut oil, groundnut oil,
            sunflower oil, rice bran oil, castor oil, and bakery vanaspati from {site.shortName}.
          </p>
        </div>
      </section>

      {/* Featured guide */}
      <section className="pb-[var(--section-y)]">
        <div className="wrap">
          <Link
            href={`/blog/${featured.slug}`}
            className="group card card-link grid overflow-hidden lg:grid-cols-12"
          >
            <div className="photo relative aspect-[16/10] !rounded-none lg:col-span-7 lg:aspect-auto lg:min-h-[420px]">
              <Image
                src={featured.image}
                alt={featured.imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col justify-center p-7 md:p-10 lg:col-span-5">
              <p className="t-label">{featured.category}</p>
              <h2 className="t-h2 mt-3">{featured.title}</h2>
              <p className="t-muted mt-4">{featured.excerpt}</p>
              <div className="mt-6 flex flex-wrap gap-4 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <CalendarDays className="size-4" aria-hidden />
                  {new Date(featured.publishedAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock className="size-4" aria-hidden />
                  {featured.readingMinutes} min read
                </span>
              </div>
              <span className="mt-8 inline-flex items-center gap-2 font-semibold text-leaf">
                Read the guide
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
              </span>
            </div>
          </Link>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {restGuides.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group card card-link zoom-host flex flex-col overflow-hidden">
                <div className="photo relative aspect-[4/3] !rounded-none">
                  <Image src={post.image} alt={post.imageAlt} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-sm font-medium text-leaf">{post.category}</p>
                  <h2 className="mt-2 font-display text-[1.45rem] leading-tight tracking-[-0.01em] text-ink">{post.title}</h2>
                  <p className="t-muted mt-3 text-[0.95rem]">{post.excerpt}</p>
                  <div className="mt-auto flex items-center justify-between gap-4 pt-6 text-sm text-muted-foreground">
                    <span>{new Date(post.publishedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
                    <span>{post.readingMinutes} min read</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Product-wise guides */}
      <section className="section ground-sand" aria-labelledby="product-guides-title">
        <div className="wrap">
          <p className="t-label">Product-wise guides</p>
          <h2 id="product-guides-title" className="t-h2 mt-3">20 guides for every Sri Jayasakthi product</h2>
          <p className="t-lead mt-5 max-w-[44rem]">
            Find buying guides, cooking uses, recipes, comparisons, storage tips, and bulk-order information for each product. Every guide mentions the specific product and links you to enquiry options.
          </p>

          <div className="mt-12 space-y-4">
            {byProduct.map(({ product, posts }) => (
              <details key={product.slug} className="card group overflow-hidden">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 p-6">
                  <div className="flex items-center gap-4">
                    <div className="photo relative size-14 shrink-0 overflow-hidden rounded-xl !rounded-xl">
                      <Image src={product.image} alt={product.name} fill sizes="56px" className="object-contain p-1" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl text-ink">{product.name}</h3>
                      <p className="text-sm text-muted-foreground">{product.category} · {posts.length} guides</p>
                    </div>
                  </div>
                  <span className="text-sm font-medium text-leaf group-open:hidden">Show guides</span>
                  <span className="hidden text-sm font-medium text-leaf group-open:inline">Hide guides</span>
                </summary>
                <div className="border-t border-line px-6 py-3">
                  <Link href={`/products/${product.slug}`} className="link text-sm text-leaf">View {product.name} product page →</Link>
                </div>
                <div className="px-6 pb-6 pt-4">
                  <ul className="grid gap-3 md:grid-cols-2">
                    {posts.map((post) => (
                      <li key={post.slug}>
                        <Link href={`/blog/${post.slug}`} className="group/link flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-bone">
                          <ArrowRight className="mt-1 size-4 shrink-0 text-leaf transition-transform group-hover/link:translate-x-1" aria-hidden />
                          <span>
                            <span className="block font-medium text-ink">{post.title}</span>
                            <span className="mt-1 block text-sm text-muted-foreground">{post.category}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="card flex flex-col items-start justify-between gap-6 p-8 md:flex-row md:items-center md:p-10">
            <div>
              <h2 className="t-h3">Looking for the right oil for your business?</h2>
              <p className="t-muted mt-2 max-w-[40rem]">
                We supply cooking oils, castor oil, and bakery vanaspati to distributors, hotels, caterers, bakeries, and retailers across Tamil Nadu and South India.
              </p>
            </div>
            <Link href="/bulk-order#quote" className="btn btn-primary shrink-0">
              Request a bulk quote
              <ArrowRight className="btn-arrow size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
