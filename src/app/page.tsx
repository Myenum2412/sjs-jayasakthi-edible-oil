import { ArrowRight, CalendarDays } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Faq, homeFaq } from "@/components/site/Faq";
import { ProductCard } from "@/components/site/ProductCard";
import { SectionHead } from "@/components/site/SectionHead";
import { blogPosts } from "@/data/blog";
import { productsData } from "@/data/products";
import { generateMetadata as generateBaseMetadata } from "@/lib/meta";
import { primaryAction, productGroups, site } from "@/lib/site";

export const metadata = generateBaseMetadata({
  title: "Best Edible Oils in Salem | Sri Jayasakthi Edible Oils",
  description:
    "Sri Jayasakthi Edible Oils refines and packs coconut, groundnut, sunflower, rice bran and palm oils, castor oil and bakery vanaspati in Salem, Tamil Nadu. Bulk supply since 1985.",
  keywords:
    "edible oils in Salem, cooking oils Salem Tamil Nadu, coconut oil near Salem, bulk cooking oil supplier, vanaspati Salem, Sri Jayasakthi oils Salem",
});

const featuredSlugs = [
  "sri-jayasakthi-gold-refined-sunflower-oil-15-liter",
  "gem-groundnut-oil-15kg",
  "arun-gold-coconut-oil-5kg",
  "three-roses-pure-castor-oil",
  "surya-refined-rice-bran-oil-15kg",
  "suriya-drops-refined-oil",
  "arun-gold-coconut-oil-1l-bottle",
  "bakers-day-all-purpose-vanaspati",
];

const buyers = [
  {
    title: "Distributors and wholesalers",
    text: "Regular truck loads of 15 kg tins and cartons of pouches, priced for resale across your district.",
  },
  {
    title: "Hotels, caterers and canteens",
    text: "High smoke point refined oils for deep frying, delivered on a fixed schedule so the kitchen never runs dry.",
  },
  {
    title: "Bakeries and biscuit makers",
    text: "Vanaspati and cream-aerated shortening made for puffs, biscuits and cakes, in 15 kg commercial packs.",
  },
  {
    title: "Retail shops and supermarkets",
    text: "Shelf-ready 500 ml and 1 L pouches and bottles of our own brands: Arun Gold, Gem, Three Roses and Suriya.",
  },
];

export default function HomePage() {
  const featured = featuredSlugs
    .map((slug) => productsData.find((p) => p.slug === slug))
    .filter((p): p is (typeof productsData)[number] => Boolean(p));

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  const latestPosts = blogPosts.slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {/* Hero: the statement, then the whole range */}
      <section className="pb-10 pt-[calc(var(--nav-h)+40px)] md:pt-[calc(var(--nav-h)+56px)] lg:flex lg:h-[100svh] lg:max-h-[1040px] lg:min-h-[720px] lg:flex-col">
        <div
          className="wrap grid gap-8 lg:grid-cols-12 lg:items-end"
          data-enter
        >
          <h1 className="t-display lg:col-span-7">
            Cooking oils and bakery fats, refined in Salem since {site.since}.
          </h1>
          <div className="lg:col-span-5 lg:pb-2">
            <p className="t-lead">
              Coconut, groundnut, sunflower, rice bran and palm oils, castor oil
              and vanaspati. Packed in our own plant, {site.capacity}, from 500
              ml pouches to 15 kg tins.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href={primaryAction.href} className="btn btn-primary">
                {primaryAction.label}
                <ArrowRight className="btn-arrow size-4" aria-hidden />
              </Link>
              <Link href="/products" className="btn btn-secondary">
                See all products
              </Link>
            </div>
          </div>
        </div>
        <div className="wrap mt-10 lg:flex lg:flex-1 lg:flex-col">
          <div
            className="photo relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[340px] lg:flex-1"
            data-enter-photo
          >
            <Image
              src="/media/lineup.webp"
              alt="Suriya, Jayasakthi's Gold, Arun Gold and Suriya Drops oil tins lined up on a kitchen counter"
              fill
              priority
              fetchPriority="high"
              sizes="(min-width: 1340px) 1240px, 100vw"
              className="object-cover object-[50%_62%]"
            />
          </div>
        </div>
      </section>

      {/* The range */}
      <section className="section ground-sand" aria-labelledby="range-title">
        <div className="wrap">
          <SectionHead
            id="range-title"
            title="Three product lines from one refinery"
            lead="Every brand we sell is pressed or refined, filled and sealed at our Kandhampatty plant."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {productGroups.map((g) => {
              const count = productsData.filter((p) =>
                (g.categories as readonly string[]).includes(p.category ?? ""),
              ).length;
              return (
                <Link
                  key={g.id}
                  href={`/products?group=${g.id}`}
                  className="group card card-link zoom-host flex flex-col overflow-hidden"
                >
                  <div
                    className={`photo relative aspect-[4/3] !rounded-none ${g.fit === "contain" ? "!bg-gold-soft/60" : ""}`}
                  >
                    <Image
                      src={g.image}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className={
                        g.fit === "contain"
                          ? "object-contain p-8"
                          : "object-cover"
                      }
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6 md:p-7">
                    <h3 className="t-h3">{g.name}</h3>
                    <p className="t-muted mt-2 text-[0.975rem]">{g.blurb}</p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[0.95rem] font-semibold text-leaf">
                      View {count} {g.name.toLowerCase()}
                      <ArrowRight
                        className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden
                      />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Best-selling packs */}
      <section className="section" aria-labelledby="packs-title">
        <div className="wrap">
          <SectionHead
            id="packs-title"
            title="The packs our buyers reorder most"
            lead="Fifteen kilo tins for kitchens and resellers, litre packs for the home shelf."
            action={
              <Link href="/products" className="btn btn-secondary">
                See all {productsData.length} products
                <ArrowRight className="btn-arrow size-4" aria-hidden />
              </Link>
            }
          />
          <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* The plant */}
      <section className="section ground-leaf" aria-labelledby="plant-title">
        <div className="wrap grid items-center gap-12 lg:grid-cols-12">
          <div className="photo zoom relative aspect-[4/3] lg:col-span-7 lg:aspect-[5/4]">
            <Image
              src="/media/plant-floor.webp"
              alt="Filling and storage tanks inside the Sri Jayasakthi plant"
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-5">
            <h2 id="plant-title" className="t-h2">
              Refined, filled and sealed under one roof
            </h2>
            <p className="t-lead mt-5">
              Our Kandhampatty plant runs its own refining, filtering and
              packing lines, so every tin leaves with the same colour, taste and
              weight as the last.
            </p>
            <dl className="rule-list mt-10">
              {[
                ["Refined oils", "3,000 tonnes a month"],
                ["Coconut oil", "200 tonnes a month"],
                ["Castor oil", "200 tonnes a month"],
                ["Standard", "ISO 9001:2015 manufacturing"],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="flex items-baseline justify-between gap-6 py-4"
                >
                  <dt className="text-[0.95rem] text-[#b8c2ab]">{k}</dt>
                  <dd className="text-right font-display text-xl text-bone">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
            <Link href="/about-us" className="btn btn-secondary mt-10">
              Read our story
              <ArrowRight className="btn-arrow size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* Who we supply */}
      <section className="section ground-sand" aria-labelledby="buyers-title">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="buyers-title" className="t-h2">
              Bulk supply for the trade
            </h2>
            <p className="t-lead mt-5">
              Tell us what you sell or cook, and we&rsquo;ll match the oil, the
              pack and a delivery schedule.
            </p>
            <div className="photo zoom relative mt-10 hidden aspect-square lg:block">
              <Image
                src="/products/Nawin-gold-brandi15-kg/nawin-gold-brand-theme.webp"
                alt="A 15 kg tin of Nawin Gold refined cotton seed oil in a commercial kitchen"
                fill
                sizes="40vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ul className="rule-list">
              {buyers.map((b) => (
                <li key={b.title} className="py-7">
                  <h3 className="t-h3">{b.title}</h3>
                  <p className="t-muted mt-2 max-w-[34rem]">{b.text}</p>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/bulk-order" className="btn btn-secondary">
                How bulk orders work
                <ArrowRight className="btn-arrow size-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* From the blog */}
      <section className="section" aria-labelledby="blog-title">
        <div className="wrap">
          <SectionHead
            id="blog-title"
            title="Cooking oil guides and kitchen tips"
            lead="Practical advice for home cooks, restaurants, and food businesses on choosing, using, and storing edible oils."
            action={
              <Link href="/blog" className="btn btn-secondary">
                Read all guides
                <ArrowRight className="btn-arrow size-4" aria-hidden />
              </Link>
            }
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {latestPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group card card-link overflow-hidden"
              >
                <div className="photo relative aspect-[4/3] !rounded-none">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <p className="text-sm font-medium text-leaf">{post.category}</p>
                  <h3 className="mt-2 font-display text-xl leading-tight text-ink">
                    {post.title}
                  </h3>
                  <p className="t-muted mt-2 text-[0.95rem]">{post.excerpt}</p>
                  <p className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground">
                    <CalendarDays className="size-4" aria-hidden />
                    {new Date(post.publishedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Questions */}
      <section className="section ground-sand" aria-labelledby="faq-title">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="faq-title" className="t-h2">
              Questions buyers ask
            </h2>
            <p className="t-lead mt-5">
              Something else? Call{" "}
              <a href={`tel:${site.phones[0].tel}`} className="link text-ink">
                {site.phones[0].display}
              </a>
              .
            </p>
          </div>
          <div className="lg:col-span-8">
            <Faq items={homeFaq} />
          </div>
        </div>
      </section>
    </>
  );
}
