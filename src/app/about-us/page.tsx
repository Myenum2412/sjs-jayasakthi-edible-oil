import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { companyFaq, Faq } from "@/components/site/Faq";
import { Breadcrumbs } from "@/components/site/PageHeader";
import { VideoFrame } from "@/components/site/VideoFrame";
import { generateMetadata as generateBaseMetadata } from "@/lib/meta";
import { primaryAction, site } from "@/lib/site";

export const metadata = generateBaseMetadata({
  title: "About Sri Jayasakthi Edible Oils - Salem's Trusted Brand",
  description:
    "From a family oil shop to a refinery producing 3,000 tonnes a month: the story of Sri Jayasakthi Edible Oils, Salem, Tamil Nadu, trusted since 1985.",
  keywords:
    "about us, Sri Jayasakthi, edible oil manufacturer Salem, oil refinery Kandhampatty, Tamil Nadu oil suppliers",
  url: "/about-us",
});

const timeline = [
  {
    year: "1980",
    title: "A grocery and oil shop",
    text: "Sri Thirupathi Chettiyar, Rangasamy Chettiyar and Rajalingam Chettiyar run a small grocery and oil shop in Salem.",
    scale: "200 tins",
  },
  {
    year: "1990",
    title: "Our first oil mill",
    text: "Sri Srinivasan and Sri Ramalu set up a mill for coconut and castor oil. The family moves from retail to manufacturing.",
    scale: "3,000 tins",
  },
  {
    year: "1992",
    title: "Selling beyond Tamil Nadu",
    text: "Under Sri Boopathi the business reaches interstate markets and builds its distribution network.",
    scale: "8,000 tins",
  },
  {
    year: "2002",
    title: "Refined oils",
    text: "Cotton seed, rice bran and palm oils join the range, and the plant becomes a refinery.",
    scale: "50,000 tins",
  },
  {
    year: "2015",
    title: "Vanaspati for the trade",
    text: "We begin making vanaspati for bakeries, hotels and bulk buyers.",
    scale: "New line",
  },
  {
    year: "2018",
    title: "Vanaspati at scale",
    text: "Bakery fats become a core business alongside cooking oils.",
    scale: "25,000 boxes",
  },
  {
    year: "2024",
    title: "The third generation",
    text: "A new generation takes charge, modernising the plant and its quality standards while keeping the family's name on every tin.",
    scale: "Today",
  },
];

const strengths = [
  [
    "Our own refinery",
    "Refining, filtering and packing lines in one plant at Kandhampatty.",
  ],
  [
    "Quality checked",
    "A quality assurance team checks every batch before it is sealed.",
  ],
  [
    "Distribution",
    "A dealer network across Southern India, with direct supply around Salem.",
  ],
  [
    "Fair sourcing",
    "Sustainable sourcing and fair dealing with the farmers who grow our raw materials.",
  ],
];

export default function AboutPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: companyFaq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.srijayasaktiedibileoils.com/" },
      { "@type": "ListItem", position: 2, name: "About Us", item: "https://www.srijayasaktiedibileoils.com/about-us" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {/* Hero: the family, full bleed */}
      <section className="relative isolate mt-[var(--nav-h)] flex min-h-[calc(92svh-var(--nav-h))] items-end overflow-hidden bg-leaf-deep">
        <Image
          src="/media/heritage.webp"
          alt="The founding family beside a traditional wooden oil press"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="-z-10 object-cover object-[50%_35%]"
          data-enter-photo
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0f1c09] via-[#0f1c09]/55 to-transparent" />
        <div className="wrap on-photo pb-14 pt-40 md:pb-20" data-enter>
          <div className="[&_a]:text-[#e4e8dc] [&_nav_span]:text-[#f6f3ec] [&_ol]:text-[#c9d1bf]">
            <Breadcrumbs
              crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
            />
          </div>
          <h1 className="t-display mt-6 max-w-[15ch] !text-bone">
            Three generations. One family. One plant in Salem.
          </h1>
          <p className="t-lead mt-6 !text-[#dfe5d6]">
            {site.name} has made edible oil in Salem since {site.since}, and the
            family behind it has sold oil here since 1980.
          </p>
        </div>
      </section>

      {/* Statement: the scale of the change, set large */}
      <section className="section" aria-labelledby="statement-title">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <h2 id="statement-title" className="t-label lg:col-span-3 lg:pt-3">
            Our story in brief
          </h2>
          <div className="lg:col-span-9">
            <p className="font-display text-[clamp(1.75rem,1.2rem+2.3vw,3.1rem)] leading-[1.15] tracking-[-0.02em] text-ink">
              In 1980 we sold about <span className="text-leaf">200 tins</span>{" "}
              of oil from a shop in Salem. Today our Kandhampatty plant refines{" "}
              <span className="text-leaf">3,000 tonnes a month</span> for
              kitchens, bakeries and shops across South India.
            </p>
            <div className="mt-12 grid gap-8 border-t border-line pt-10 sm:grid-cols-3">
              {[
                ["Founded", `${site.since}, Salem`],
                ["Capacity", "3,000 t refined oil / month"],
                [
                  "Brands",
                  "Arun Gold, Gem, Three Roses, Suriya, Baker's Day and more",
                ],
              ].map(([k, v]) => (
                <div key={k}>
                  <p className="text-sm text-muted-foreground">{k}</p>
                  <p className="mt-2 text-[1.05rem] font-semibold text-ink">
                    {v}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Film: a walk through the plant, loaded only on play */}
      <section className="section ground-leaf" aria-labelledby="film-title">
        <div className="wrap">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 id="film-title" className="t-h2 max-w-[16ch]">
              See the plant for yourself
            </h2>
            <p className="t-lead md:max-w-[28rem]">
              A short walk from our gate in Kandhampatty, through the yard and
              tanks, to the office where orders are taken.
            </p>
          </div>
          <div className="mt-12">
            <VideoFrame
              src="https://z1mha2833x.ufs.sh/f/79Y9MKyI6eTfJFQveKMTXeqQpjFZ3mINRBUifgw2GJ1HxV7E"
              poster="/media/plant-tour-poster.webp"
              title="A tour of the Sri Jayasakthi plant"
              duration="1 min 35 s"
            />
          </div>
        </div>
      </section>

      {/* Timeline: a spine through the middle */}
      <section className="section ground-sand" aria-labelledby="history-title">
        <div className="wrap">
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="history-title" className="t-h2">
              From 200 tins to a refinery
            </h2>
            <p className="t-lead mx-auto mt-5">
              Seven moments that shaped the company.
            </p>
          </div>

          <ol className="relative mx-auto mt-16 max-w-5xl">
            <span
              aria-hidden
              className="absolute bottom-2 left-[11px] top-2 w-px bg-[#c9c0ab] md:left-1/2 md:-translate-x-1/2"
            />
            {timeline.map((t, i) => {
              const right = i % 2 === 1;
              return (
                <li
                  key={t.year}
                  className="relative pb-12 pl-12 last:pb-0 md:grid md:grid-cols-2 md:gap-16 md:pl-0"
                >
                  <span
                    aria-hidden
                    className="absolute left-[5px] top-2 size-[13px] rounded-full border-[3px] border-bone-2 bg-leaf md:left-1/2 md:-translate-x-1/2"
                  />
                  <div className={right ? "md:col-start-2" : "md:text-right"}>
                    <p className="font-display text-[2.6rem] leading-none text-leaf">
                      {t.year}
                    </p>
                    <h3 className="t-h3 mt-3">{t.title}</h3>
                    <p
                      className={`t-muted mt-2 max-w-[26rem] ${right ? "" : "md:ml-auto"}`}
                    >
                      {t.text}
                    </p>
                    <p className="mt-4 inline-flex rounded-full border border-line bg-[#fbfaf6] px-3 py-1 text-sm font-semibold text-ink">
                      {t.scale}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Mission and vision */}
      <section className="section ground-leaf" aria-labelledby="purpose-title">
        <div className="wrap grid items-stretch gap-12 lg:grid-cols-12">
          <div className="photo zoom relative aspect-[4/3] lg:col-span-5 lg:aspect-auto lg:min-h-[560px]">
            <Image
              src="/media/lab.webp"
              alt="Quality assurance laboratory testing oil samples"
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center lg:col-span-6 lg:col-start-7">
            <h2 id="purpose-title" className="t-h2">
              What we work for
            </h2>
            <div className="rule-list mt-10">
              <figure className="py-8">
                <figcaption className="t-label !text-gold">
                  Our mission
                </figcaption>
                <blockquote className="mt-3 font-display text-[1.45rem] leading-snug text-bone md:text-[1.7rem]">
                  To make pure, authentic oils that families and businesses can
                  trust, through careful manufacturing, support for the farmers
                  we buy from and care for every customer.
                </blockquote>
              </figure>
              <figure className="py-8">
                <figcaption className="t-label !text-gold">
                  Our vision
                </figcaption>
                <blockquote className="mt-3 font-display text-[1.45rem] leading-snug text-bone md:text-[1.7rem]">
                  To be India&rsquo;s most trusted edible oil maker, setting the
                  standard for purity, and to take the craft of Indian oil
                  making to new markets.
                </blockquote>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* The plant: asymmetric mosaic */}
      <section className="section" aria-labelledby="plant-title">
        <div className="wrap">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 id="plant-title" className="t-h2 max-w-[16ch]">
              The plant at Kandhampatty
            </h2>
            <p className="t-lead md:max-w-[28rem]">
              Every tin we sell is refined, filtered, filled and sealed here,
              under our own quality team.
            </p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-12 md:grid-rows-[300px_300px]">
            <div className="photo zoom relative aspect-[4/3] md:col-span-8 md:row-span-2 md:aspect-auto">
              <Image
                src="/media/factory.webp"
                alt="The Sri Jayasakthi plant buildings and storage tanks"
                fill
                sizes="(min-width: 768px) 66vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="photo zoom relative aspect-[4/3] md:col-span-4 md:aspect-auto">
              <Image
                src="/media/plant-floor.webp"
                alt="Inside the packing hall at the Sri Jayasakthi plant"
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="photo zoom relative aspect-[4/3] !bg-bone-2 md:col-span-4 md:aspect-auto">
              <Image
                src="/media/lineup.webp"
                alt="The Sri Jayasakthi range of oil tins"
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover object-[50%_65%]"
              />
            </div>
          </div>
          <dl className="mt-14 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
            {strengths.map(([k, v], i) => (
              <div key={k} className="border-t border-line py-6">
                <span className="font-display text-sm text-leaf">0{i + 1}</span>
                <dt className="t-h3 mt-2 !text-[1.2rem]">{k}</dt>
                <dd className="t-muted mt-2 text-[0.975rem]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Questions */}
      <section className="section ground-sand" aria-labelledby="faq-title">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="faq-title" className="t-h2">
              About the company
            </h2>
            <Link href={primaryAction.href} className="btn btn-primary mt-8">
              {primaryAction.label}
              <ArrowRight className="btn-arrow size-4" aria-hidden />
            </Link>
          </div>
          <div className="lg:col-span-8">
            <Faq items={companyFaq} />
          </div>
        </div>
      </section>
    </>
  );
}
