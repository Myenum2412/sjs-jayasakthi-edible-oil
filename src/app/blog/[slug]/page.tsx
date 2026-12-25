import { ArrowLeft, ArrowRight, CalendarDays, Clock, Tag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Faq } from "@/components/site/Faq";
import { Breadcrumbs } from "@/components/site/PageHeader";
import { ProductCard } from "@/components/site/ProductCard";
import { blogPosts, getBlogPost, getRelatedPosts } from "@/data/blog";
import { productsData } from "@/data/products";
import { generateMetadata as generateBaseMetadata } from "@/lib/meta";
import { site } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: "Post not found" };
  return generateBaseMetadata({
    title: `${post.title} | ${site.shortName}`,
    description: post.description,
    keywords: post.keywords.join(", "),
    image: post.image,
    url: `/blog/${post.slug}`,
    type: "article",
  });
}

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://www.srijayasaktiedibileoils.com"
  ).replace(/\/$/, "");
  const url = `${siteUrl}/blog/${post.slug}`;

  const relatedProducts = (post.relatedProductSlugs || [])
    .map((s) => productsData.find((p) => p.slug === s))
    .filter((p): p is (typeof productsData)[number] => Boolean(p))
    .slice(0, 3);

  const relatedPosts = getRelatedPosts(post.slug, 3);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: post.image.startsWith("http") ? post.image : `${siteUrl}${post.image}`,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      "@type": "Organization",
      name: post.author,
      url: siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: site.name,
      logo: { "@type": "ImageObject", url: `${siteUrl}/media/logo.webp` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    keywords: post.keywords.join(", "),
    articleSection: post.category,
    inLanguage: "en-IN",
    about: [
      { "@type": "Thing", name: "Cooking oil" },
      { "@type": "Thing", name: "Edible oil" },
      { "@type": "Thing", name: "Indian cooking" },
    ],
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: url },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: post.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <article className="pb-[var(--section-y)] pt-[calc(var(--nav-h)+32px)] md:pt-[calc(var(--nav-h)+48px)]">
        <div className="wrap">
          <Breadcrumbs
            crumbs={[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/blog" },
              { label: post.title },
            ]}
          />

          <div className="mx-auto mt-8 max-w-4xl">
            <p className="t-label">{post.category}</p>
            <h1 className="t-h1 mt-3 max-w-[20ch]">{post.title}</h1>
            <p className="t-lead mt-6 max-w-3xl">{post.description}</p>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-line pb-8 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <CalendarDays className="size-4" aria-hidden />
                <time dateTime={post.publishedAt}>
                  {new Date(post.publishedAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </time>
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="size-4" aria-hidden />
                {post.readingMinutes} min read
              </span>
              <span className="inline-flex items-center gap-2">
                <Tag className="size-4" aria-hidden />
                By {post.author}
              </span>
            </div>
          </div>

          <div className="photo relative mx-auto mt-10 aspect-[16/9] max-w-5xl overflow-hidden">
            <Image
              src={post.image}
              alt={post.imageAlt}
              fill
              priority
              sizes="(min-width: 1200px) 1100px, 100vw"
              className="object-cover"
            />
          </div>

          <div className="mx-auto mt-12 grid max-w-5xl gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="space-y-10">
                {post.sections.map((section) => (
                  <section key={section.heading} aria-labelledby={section.heading.replace(/\s+/g, "-").toLowerCase()}>
                    <h2
                      id={section.heading.replace(/\s+/g, "-").toLowerCase()}
                      className="t-h3"
                    >
                      {section.heading}
                    </h2>
                    <div className="mt-4 space-y-4">
                      {section.paragraphs.map((para, i) => (
                        <p key={i} className="t-muted text-[1rem] leading-relaxed">
                          {para}
                        </p>
                      ))}
                    </div>
                    {section.bullets?.length ? (
                      <ul className="mt-5 space-y-3">
                        {section.bullets.map((b) => (
                          <li key={b} className="flex gap-3 text-[0.975rem] text-ink-2">
                            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-leaf" aria-hidden />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </section>
                ))}
              </div>

              <div className="mt-14 border-t border-line pt-10">
                <h2 className="t-h2">Frequently asked questions</h2>
                <div className="mt-8">
                  <Faq items={post.faqs} />
                </div>
              </div>

              <div className="card mt-12 p-7 md:p-8">
                <p className="t-label">From Sri Jayasakthi Edible Oils</p>
                <h2 className="t-h3 mt-3">{post.cta.note}</h2>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Link href={post.cta.href} className="btn btn-primary">
                    {post.cta.label}
                    <ArrowRight className="btn-arrow size-4" aria-hidden />
                  </Link>
                  <Link href="/contact" className="btn btn-secondary">
                    Contact sales
                  </Link>
                </div>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="card sticky top-[calc(var(--nav-h)+24px)] p-6">
                <p className="t-label">Need bulk supply?</p>
                <p className="mt-3 font-display text-xl text-ink">
                  Edible oils direct from our Salem plant.
                </p>
                <p className="t-muted mt-3 text-[0.95rem]">
                  Cooking oils, castor oil, and bakery vanaspati for distributors,
                  hotels, caterers, bakeries, and retailers.
                </p>
                <div className="mt-6 space-y-3">
                  <Link href="/bulk-order#quote" className="btn btn-primary w-full">
                    Request a bulk quote
                  </Link>
                  <a
                    href={`tel:${site.phones[0].tel}`}
                    className="btn btn-secondary w-full"
                  >
                    Call {site.phones[0].display}
                  </a>
                </div>
                <hr className="my-6 border-line" />
                <p className="text-sm font-medium text-ink">Popular products</p>
                <ul className="mt-3 space-y-2">
                  {relatedProducts.map((p) => (
                    <li key={p.id}>
                      <Link
                        href={`/products/${p.slug}`}
                        className="link text-[0.95rem] text-ink-2"
                      >
                        {p.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </article>

      {relatedProducts.length > 0 && (
        <section className="section ground-sand" aria-labelledby="related-products">
          <div className="wrap">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="t-label">Related products</p>
                <h2 id="related-products" className="t-h2 mt-3">
                  Products mentioned in this guide
                </h2>
              </div>
              <Link href="/products" className="btn btn-secondary">
                View all products
                <ArrowRight className="btn-arrow size-4" aria-hidden />
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section" aria-labelledby="more-guides">
        <div className="wrap">
          <div className="flex items-end justify-between gap-4">
            <h2 id="more-guides" className="t-h2">More guides</h2>
            <Link href="/blog" className="btn btn-secondary">
              <ArrowLeft className="btn-arrow mr-0 ml-0 size-4" aria-hidden />
              All posts
            </Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {relatedPosts.map((rp) => (
              <Link
                key={rp.slug}
                href={`/blog/${rp.slug}`}
                className="group card card-link overflow-hidden"
              >
                <div className="photo relative aspect-[4/3] !rounded-none">
                  <Image
                    src={rp.image}
                    alt={rp.imageAlt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <p className="text-sm font-medium text-leaf">{rp.category}</p>
                  <h3 className="mt-2 font-display text-xl leading-tight text-ink">
                    {rp.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
