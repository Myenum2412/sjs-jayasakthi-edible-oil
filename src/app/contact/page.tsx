import { ArrowRight, ArrowUpRight, Clock, Mail, Phone } from "lucide-react";
import Link from "next/link";
import { BrandIcon } from "@/components/site/BrandIcon";
import { MapFrame } from "@/components/site/MapFrame";
import { Breadcrumbs } from "@/components/site/PageHeader";
import { QuoteForm } from "@/components/site/QuoteForm";
import { generateMetadata as generateBaseMetadata } from "@/lib/meta";
import { primaryAction, site } from "@/lib/site";

export const metadata = generateBaseMetadata({
  title: "Contact Sri Jayasakthi Edible Oils | Visit Us in Salem",
  description:
    "Call, WhatsApp, email or visit Sri Jayasakthi Edible Oils at Kandhampatty, Salem. Sales enquiries, distributor requests and bulk orders, Monday to Saturday.",
  keywords:
    "contact Sri Jayasakthi Salem, edible oil factory Salem, oil supplier Kandhampatty Salem, customer service Salem",
  url: "/contact",
});

const MAP_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d16893.489647259357!2d78.11643848296636!3d11.653376722994318!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3babf017484ab22f%3A0xf73c87ee28dbf46e!2sSri%20Jayasakthi%20Edible%20Oils%20Pvt%20Ltd.%20Salem!5e1!3m2!1sen!2sin!4v1766330126155!5m2!1sen!2sin";

export default function ContactPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.srijayasaktiedibileoils.com/" },
      { "@type": "ListItem", position: 2, name: "Contact", item: "https://www.srijayasaktiedibileoils.com/contact" },
    ],
  };
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Sri Jayasakthi Edible Oils",
    url: "https://www.srijayasaktiedibileoils.com/contact",
    about: { "@id": "https://www.srijayasaktiedibileoils.com/#organization" },
  };
  const channels = [
    {
      mark: <Phone className="size-5" aria-hidden />,
      brand: false,
      label: "Call sales",
      value: site.phones[0].display,
      note: site.hours,
      href: `tel:${site.phones[0].tel}`,
      external: false,
    },
    {
      mark: <BrandIcon name="whatsapp" size={24} />,
      brand: true,
      label: "WhatsApp",
      value: "Message the sales desk",
      note: "Send product photos, pack sizes or an order list",
      href: site.whatsapp,
      external: true,
    },
    {
      mark: <Mail className="size-5" aria-hidden />,
      brand: false,
      label: "Email",
      value: site.email,
      note: "For quotes, invoices and documents",
      href: `mailto:${site.email}`,
      external: false,
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }} />
      {/* Opening: three ways to reach us */}
      <section className="pb-[var(--section-y)] pt-[calc(var(--nav-h)+48px)] md:pt-[calc(var(--nav-h)+72px)]">
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end" data-enter>
            <div className="lg:col-span-7">
              <Breadcrumbs
                crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
              />
              <h1 className="t-display mt-6 max-w-[14ch]">
                Talk to the people who make your oil.
              </h1>
            </div>
            <p className="t-lead lg:col-span-5 lg:pb-3">
              No call centre: your call, message or email goes straight to our
              sales desk at the plant in Kandhampatty, Salem.
            </p>
          </div>

          <ul className="mt-14 grid gap-4 md:grid-cols-3">
            {channels.map(
              ({ mark, brand, label, value, note, href, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group card card-link flex h-full flex-col p-7 md:p-8"
                  >
                    <span className="flex items-center justify-between">
                      <span
                        className={
                          brand
                            ? "inline-flex size-12 items-center justify-center rounded-full border border-line bg-white"
                            : "inline-flex size-12 items-center justify-center rounded-full bg-leaf text-bone"
                        }
                      >
                        {mark}
                      </span>
                      <ArrowUpRight
                        className="size-5 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                        aria-hidden
                      />
                    </span>
                    <span className="t-label mt-6 md:mt-10">{label}</span>
                    <span
                      className={
                        value.includes("@")
                          ? "mt-2 break-all text-[1.05rem] font-semibold leading-snug text-ink"
                          : "mt-2 font-display text-[1.45rem] leading-tight text-ink"
                      }
                    >
                      {value}
                    </span>
                    <span className="t-muted mt-3 text-[0.95rem]">{note}</span>
                  </a>
                </li>
              ),
            )}
          </ul>
        </div>
      </section>

      {/* The form, beside the direct lines */}
      <section className="section ground-sand" aria-labelledby="message-title">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="message-title" className="t-h2">
              Send us a message
            </h2>
            <p className="t-lead mt-5">
              Product questions, distributor enquiries or feedback. We reply on
              working days.
            </p>

            <h3 className="t-label mt-12">Direct lines</h3>
            <ul className="rule-list mt-4">
              {site.phones.map((p) => (
                <li key={p.tel}>
                  <a
                    href={`tel:${p.tel}`}
                    className="group flex min-h-16 items-center justify-between gap-4 py-3"
                  >
                    <span>
                      <span className="block text-sm text-muted-foreground">
                        {p.label}
                      </span>
                      <span className="link text-[1.05rem] text-ink">
                        {p.display}
                      </span>
                    </span>
                    <Phone className="size-4 text-leaf" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>

            <div className="card mt-10 p-6">
              <p className="font-semibold text-ink">Ordering in bulk?</p>
              <p className="t-muted mt-1 text-[0.95rem]">
                The quote form asks for pack sizes and quantities, so we can
                price it in one reply.
              </p>
              <Link
                href={primaryAction.href}
                className="btn btn-secondary mt-5"
              >
                {primaryAction.label}
                <ArrowRight className="btn-arrow size-4" aria-hidden />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-8">
            <QuoteForm variant="enquiry" />
          </div>
        </div>
      </section>

      {/* Visit */}
      <section className="section" aria-labelledby="visit-title">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="visit-title" className="t-h2">
              Visit the plant
            </h2>
            <dl className="rule-list mt-10">
              <div className="grid grid-cols-[2rem_1fr] gap-3 py-6">
                <BrandIcon name="google-maps" size={20} className="mt-1" />
                <div>
                  <dt className="t-label">Address</dt>
                  <dd className="mt-2 text-ink">
                    {site.address.lines[0]}
                    <br />
                    {site.address.lines[1]}
                  </dd>
                </div>
              </div>
              <div className="grid grid-cols-[2rem_1fr] gap-3 py-6">
                <Clock className="mt-1 size-5 text-leaf" aria-hidden />
                <div>
                  <dt className="t-label">Hours</dt>
                  <dd className="mt-2 text-ink">{site.hours}</dd>
                </div>
              </div>
            </dl>
            <a
              href={site.address.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary mt-8"
            >
              <BrandIcon name="google-maps" size={18} />
              Get directions
              <ArrowUpRight className="btn-arrow size-4" aria-hidden />
            </a>
          </div>
          <div className="lg:col-span-8">
            <MapFrame
              src={MAP_SRC}
              title="Map showing Sri Jayasakthi Edible Oils in Kandhampatty, Salem"
              poster="/media/factory.webp"
            />
          </div>
        </div>
      </section>
    </>
  );
}
