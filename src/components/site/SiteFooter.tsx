import { ArrowRight, Mail, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { navItems, primaryAction, productGroups, site } from "@/lib/site";
import { BrandIcon } from "./BrandIcon";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact-footer" className="ground-leaf">
      {/* The close: one statement over the plant, one action */}
      <div className="relative isolate overflow-hidden">
        <Image
          src="/media/factory.webp"
          alt="The Sri Jayasakthi refinery and packing plant in Kandhampatty, Salem"
          fill
          sizes="100vw"
          className="-z-10 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-leaf-deep via-leaf-deep/85 to-leaf-deep/35" />
        <div className="wrap on-photo py-24 md:py-32">
          <h2 className="t-h2 max-w-[18ch]">
            Tell us the oil, the pack and the quantity. We&rsquo;ll send a
            price.
          </h2>
          <p className="t-lead mt-5 max-w-[34rem] text-[#dfe5d6]">
            Distributors, hotels, caterers and bakeries order direct from our
            Salem plant, in 15 kg tins or by the carton.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href={primaryAction.href} className="btn btn-primary">
              {primaryAction.label}
              <ArrowRight className="btn-arrow size-4" aria-hidden />
            </Link>
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <BrandIcon name="whatsapp" size={18} />
              Message us on WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Links and the legal row */}
      <div className="wrap pb-28 pt-16 md:pb-12">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-3"
              aria-label={`${site.shortName} home`}
            >
              <span className="inline-flex rounded-xl bg-bone p-2">
                <Image
                  src="/media/logo.webp"
                  alt=""
                  width={52}
                  height={45}
                  className="h-10 w-auto"
                />
              </span>
              <span className="font-display text-xl text-bone">
                {site.name}
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-[#c9d1bf]">
              Refiners and packers of cooking oils, castor oil and bakery fats
              in Salem, Tamil Nadu, since {site.since}.
            </p>
          </div>

          <nav aria-label="Footer: products" className="md:col-span-2">
            <h3 className="t-label !text-[#a9b49c]">Products</h3>
            <ul className="mt-4 space-y-1">
              {productGroups.map((g) => (
                <li key={g.id}>
                  <Link
                    href={`/products?group=${g.id}`}
                    className="link inline-flex min-h-11 items-center !font-normal text-[#e4e8dc]"
                  >
                    {g.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/salem"
                  className="link inline-flex min-h-11 items-center !font-normal text-[#e4e8dc]"
                >
                  Oils in Salem
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Footer: company" className="md:col-span-2">
            <h3 className="t-label !text-[#a9b49c]">Company</h3>
            <ul className="mt-4 space-y-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="link inline-flex min-h-11 items-center !font-normal text-[#e4e8dc]"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <address className="not-italic md:col-span-4">
            <h3 className="t-label !text-[#a9b49c]">Visit or call</h3>
            <ul className="mt-4 space-y-4 text-[0.95rem] text-[#e4e8dc]">
              <li className="flex gap-3">
                <BrandIcon name="google-maps" size={18} className="mt-0.5" />
                <a
                  href={site.address.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link !font-normal"
                >
                  {site.address.lines[0]}, {site.address.lines[1]}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-1 size-4 shrink-0 text-gold" aria-hidden />
                <span className="flex flex-col">
                  {site.phones.map((p) => (
                    <a
                      key={p.tel}
                      href={`tel:${p.tel}`}
                      className="link inline-flex min-h-11 items-center !font-normal"
                    >
                      {p.display}
                    </a>
                  ))}
                </span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-1 size-4 shrink-0 text-gold" aria-hidden />
                <a
                  href={`mailto:${site.email}`}
                  className="link inline-flex min-h-11 items-center break-all !font-normal"
                >
                  {site.email}
                </a>
              </li>
            </ul>
          </address>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/15 pt-6 text-sm text-[#a9b49c] md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>
            Website by{" "}
            <a
              href="https://myenum.in"
              target="_blank"
              rel="noopener noreferrer"
              className="link !font-normal"
            >
              Myenum
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
