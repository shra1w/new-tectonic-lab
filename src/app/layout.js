import { Bricolage_Grotesque, Figtree } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID || "G-LHGD8PH9P3";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import CookieBanner from "@/components/CookieBanner";
import { SITE_URL, brand } from "@/lib/site";
import { organizationSchema, websiteSchema, jsonLdGraph } from "@/lib/schema";
import FloatingActions from "@/components/FloatingCta";

// Section 12 — self-hosted by next/font, preloaded, font-display: swap.
// No render-blocking request to fonts.googleapis.com at runtime.
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
  preload: true,
});

const body = Figtree({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
  preload: true,
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "IT Courses in Nagpur: Data & SAP | Techtonic Lab",
    template: "%s | Techtonic Lab",
  },
  description:
    "Job-ready IT courses in Nagpur: Data Analytics (₹49,999), Data Science (₹89,999) & SAP S/4HANA modules. Offline & online batches with placement prep.",
  applicationName: brand.name,
  authors: [{ name: brand.name, url: SITE_URL }],
  creator: brand.name,
  publisher: brand.legalName,
  category: "education",
  // SEO-03: no <meta name="keywords"> anywhere.
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}/`,
    siteName: brand.name,
    title: "IT Courses in Nagpur: Data & SAP | Techtonic Lab",
    description:
      "Job-ready IT courses in Nagpur: Data Analytics (₹49,999), Data Science (₹89,999) & SAP S/4HANA modules. Offline & online batches with placement prep.",
    images: [
      {
        url: "/og/homepage.jpg",
        width: 1200,
        height: 630,
        alt: "TECHTONIC LAB — IT training institute in Nagpur",
      },
    ],
  },
  // SEO-06 / SEO-07
  twitter: {
    card: "summary_large_image",
    title: "IT Courses in Nagpur: Data & SAP | Techtonic Lab",
    description:
      "Job-ready IT courses in Nagpur: Data Analytics (₹49,999), Data Science (₹89,999) & SAP S/4HANA modules. Offline & online batches with placement prep.",
    images: ["/og/homepage.jpg"],
  },
  other: {
    "geo.region": "IN-MH",
    "geo.placename": "Nagpur",
    "geo.position": "21.0839766;79.0799313",
    ICBM: "21.0839766, 79.0799313",
  },
};

export const viewport = {
  themeColor: "#09090B",
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
};

export default function RootLayout({ children }) {
  const siteJsonLd = jsonLdGraph([websiteSchema()]);

  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable}`}>
      <head>
        <link rel="preconnect" href="https://www.google.com" />
        <script
          type="application/ld+json"
          // Sitewide entity graph — present on every page (audit Section 8.1).
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
        <script
          type="application/ld+json"
          // Organization as its own top-level block, not inside @graph, so
          // scanners that skip graphs still find contactPoint and address.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema()) }}
        />
      </head>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-acid focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-ink-950"
        >
          Skip to main content
        </a>

        <Header />
        <main id="main">{children}</main>
        <Footer />

        {/* <WhatsAppFab /> */}
        <CookieBanner />
        <FloatingActions />

        {/* Google Analytics 4 (GA4) */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}', { page_path: window.location.pathname });
          `}
        </Script>
      </body>
    </html>
  );
}
