import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { ScrollEffects } from "@/components/motion/ScrollEffects";
import Script from "next/script";
import { CookieConsent } from "@/components/CookieConsent";
import { AnalyticsEvents } from "@/components/AnalyticsEvents";
import { ccm19ScriptUrl } from "@/lib/cookieConsent";
import { businessId, serviceAreaTowns, serviceGroups, site } from "@/lib/site";
import { jsonLd } from "@/lib/schema";
import "./globals.css";
import "./pages.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#f5f3ed",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Gebäudereinigung Lübeck | ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  formatDetection: { telephone: true, email: true, address: true },
  openGraph: {
    locale: "de_DE",
    siteName: site.name,
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  other: {
    "geo.region": "DE-SH",
    "geo.placename": site.address.city,
  },
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
};

function businessSchema() {
  const services = serviceGroups.flatMap((group) => group.items);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        description: site.description,
        inLanguage: "de-DE",
        publisher: { "@id": businessId },
      },
      {
        "@type": ["LocalBusiness", "ProfessionalService"],
        "@id": businessId,
        name: site.name,
        // Spellings used on Google Maps and the former website, so search engines and AI tools match them to this business.
        alternateName: [site.shortName, "Top Clean Gebäudeservice", "TopClean Gebäudeservice GmbH", "TopClean", "TopClean Nord"],
        legalName: site.legalName,
        ...(site.vatId ? { vatID: site.vatId } : {}),
        description: site.entityDescription,
        slogan: "Gebäudereinigung und Objektservice aus Lübeck",
        url: site.url,
        logo: { "@type": "ImageObject", url: `${site.url}/logo.png` },
        image: [`${site.url}/videos/topclean-hero-poster.jpg`, `${site.url}/logo.png`],
        telephone: site.phone,
        email: site.email,
        priceRange: "Angebot nach Objektaufnahme",
        currenciesAccepted: "EUR",
        employee: { "@type": "Person", name: site.owner, jobTitle: site.ownerRole },
        ...(site.foundingDate ? { foundingDate: site.foundingDate } : {}),
        ...(site.employees ? { numberOfEmployees: { "@type": "QuantitativeValue", description: site.employees } } : {}),
        address: {
          "@type": "PostalAddress",
          streetAddress: site.address.street,
          postalCode: site.address.postalCode,
          addressLocality: site.address.city,
          addressRegion: site.address.region,
          addressCountry: site.address.country,
        },
        ...(site.geo ? { geo: { "@type": "GeoCoordinates", ...site.geo } } : {}),
        ...(site.openingHours
          ? {
              openingHoursSpecification: site.openingHours.map((entry) => ({
                "@type": "OpeningHoursSpecification",
                dayOfWeek: entry.days,
                opens: entry.opens,
                closes: entry.closes,
              })),
            }
          : {}),
        areaServed: [
          ...serviceAreaTowns.map((name) => ({ "@type": "City", name })),
          { "@type": "City", name: "Hamburg" },
        ],
        knowsAbout: services.map((service) => service.label),
        contactPoint: {
          "@type": "ContactPoint",
          telephone: site.phone,
          email: site.email,
          contactType: "customer service",
          availableLanguage: ["German"],
          areaServed: "DE",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Reinigungs- und Objektservice",
          itemListElement: serviceGroups.map((group) => ({
            "@type": "OfferCatalog",
            name: group.title,
            itemListElement: group.items.map((service) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                "@id": `${site.url}${service.href}#service`,
                name: service.label,
                url: `${site.url}${service.href}`,
              },
            })),
          })),
        },
        ...(site.sameAs.length ? { sameAs: site.sameAs } : {}),
      },
    ],
  };
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // CCM19 writes CSS variables onto <html> before React hydrates.
    <html lang="de" className={`${geist.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="flex min-h-full flex-col bg-background text-ink font-sans">
        {ccm19ScriptUrl && (
          // CCM19 asks to be the first script in <head>; beforeInteractive puts it there.
          <Script id="ccm19" src={ccm19ScriptUrl} strategy="beforeInteractive" referrerPolicy="origin" />
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(businessSchema()) }}
        />
        <a className="skip-link" href="#inhalt">Zum Inhalt springen</a>
        <Header />
        <main id="inhalt" className="flex-1">{children}</main>
        <Footer />
        <MobileActionBar />
        <WhatsAppButton />
        <ScrollEffects />
        {ccm19ScriptUrl && <AnalyticsEvents />}
        {!ccm19ScriptUrl && <CookieConsent />}
      </body>
    </html>
  );
}
