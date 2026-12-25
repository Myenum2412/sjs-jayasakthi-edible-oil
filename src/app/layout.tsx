import type { Metadata, Viewport } from "next";
import { Figtree, Fraunces } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Toaster } from "sonner";
import { ErrorBoundaryWrapper } from "@/components/ErrorBoundaryWrapper";
import { MobileActionBar } from "@/components/site/MobileActionBar";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { generateMetadata as generateBaseMetadata } from "@/lib/meta";
import { site } from "@/lib/site";

const display = Fraunces({
  variable: "--font-display-face",
  subsets: ["latin"],
  display: "swap",
});

const text = Figtree({
  variable: "--font-text",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#f6f3ec",
  width: "device-width",
  initialScale: 1,
};

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://www.srijayasaktiedibileoils.com";

export const metadata: Metadata = {
  ...generateBaseMetadata({
    title:
      "Edible Oil Manufacturer in Salem, Tamil Nadu | Sri Jayasakthi Edible Oils",
    description:
      "Sri Jayasakthi Edible Oils is a Salem, Tamil Nadu manufacturer of coconut oil, groundnut oil, sunflower oil, rice bran oil, castor oil and bakery vanaspati. Bulk supply and distributor enquiries welcome since 1985.",
    keywords:
      "edible oil manufacturer Salem, cooking oil Tamil Nadu, coconut oil Salem, groundnut oil supplier, sunflower oil wholesale, castor oil manufacturer, bakery vanaspati supplier, bulk edible oil Tamil Nadu, Sri Jayasakthi Edible Oils",
    image: "/media/og.jpg",
    url: "/",
  }),
  metadataBase: new URL(siteUrl),
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
  category: "food",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-5W2ZTPYWMG";

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: site.name,
    alternateName: site.shortName,
    url: siteUrl,
    logo: {
      "@type": "ImageObject",
      url: `${siteUrl}/media/logo.webp`,
    },
    image: `${siteUrl}/media/plant-floor.webp`,
    description:
      "Manufacturer and supplier of edible cooking oils, castor oil and bakery fats in Salem, Tamil Nadu since 1985.",
    email: site.email,
    telephone: site.phones[0].tel,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    areaServed: [
      { "@type": "State", name: "Tamil Nadu" },
      { "@type": "Country", name: "India" },
    ],
    contactPoint: site.phones.map((p) => ({
      "@type": "ContactPoint",
      telephone: p.tel,
      contactType: p.label.toLowerCase().includes("sales")
        ? "sales"
        : "customer service",
      areaServed: "IN",
      availableLanguage: ["en", "ta"],
    })),
    sameAs: [] as string[],
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "FoodEstablishment"],
    "@id": `${siteUrl}/#localbusiness`,
    name: site.name,
    alternateName: site.shortName,
    description:
      "Edible oil manufacturer in Salem, Tamil Nadu producing coconut, groundnut, sunflower, rice bran and palm oils, castor oil and bakery vanaspati since 1985.",
    url: siteUrl,
    telephone: site.phones[0].tel,
    email: site.email,
    priceRange: "₹₹",
    image: `${siteUrl}/media/plant-floor.webp`,
    logo: `${siteUrl}/media/logo.webp`,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 11.6643,
      longitude: 78.146,
    },
    hasMap: site.address.maps,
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
    areaServed: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: 11.6643,
        longitude: 78.146,
      },
      geoRadius: "300000",
    },
    foundingDate: String(site.since),
    parentOrganization: { "@id": `${siteUrl}/#organization` },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: site.name,
    url: siteUrl,
    inLanguage: "en-IN",
    publisher: { "@id": `${siteUrl}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteUrl}/products?search={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html
      lang="en"
      className={`${display.variable} ${text.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/media/icon-512.png" />

        {/* Geo Location Metadata for Salem, Tamil Nadu */}
        <meta name="geo.region" content="IN-TN" />
        <meta name="geo.placename" content="Salem, Tamil Nadu" />
        <meta name="geo.position" content="11.6643;78.1460" />
        <meta name="ICBM" content="11.6643, 78.1460" />

        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://www.googletagmanager.com" crossOrigin="anonymous" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />
      </head>

      <body suppressHydrationWarning>
        {gaId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="lazyOnload"
            />
            <Script id="ga-script" strategy="lazyOnload">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}', { anonymize_ip: true });
              `}
            </Script>
          </>
        ) : null}

        <ErrorBoundaryWrapper>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
          <MobileActionBar />
          <Toaster position="top-center" />
        </ErrorBoundaryWrapper>
      </body>
    </html>
  );
}
