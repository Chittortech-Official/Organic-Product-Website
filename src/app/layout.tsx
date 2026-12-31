import type { Metadata } from "next";
import Script from "next/script";
import {
  Noto_Sans_Devanagari,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { LanguageProvider } from "@/context/LanguageContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { MobileBottomBar } from "@/components/MobileBottomBar";
import { PageBackBar } from "@/components/BackButton";
import { JsonLd } from "@/components/JsonLd";
import { getOrganizationSchema, getWebsiteSchema } from "@/lib/seo";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-devanagari",
  display: "swap",
});

const defaultTitle = `Homemade Pickles & Amla Murabba | ${siteConfig.brandName}`;
const defaultDescription =
  "Discover traditional Rajasthani homemade pickles, amla murabba and moringa powder from Rajasthan Organics, Chittorgarh. Explore products and order on WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: defaultTitle,
    template: `%s`,
  },
  description: defaultDescription,
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteConfig.siteUrl,
    siteName: siteConfig.brandName,
    locale: "en_IN",
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: `${siteConfig.siteUrl}/images/editorial/hero-banner.jpg`,
        width: 1200,
        height: 675,
        alt: "Homemade pickles and traditional foods — Rajasthan Organics",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [`${siteConfig.siteUrl}/images/editorial/hero-banner.jpg`],
  },
  verification: {
    google: siteConfig.analytics.googleSiteVerification || undefined,
    other: siteConfig.analytics.bingSiteVerification
      ? { "msvalidate.01": siteConfig.analytics.bingSiteVerification }
      : undefined,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = siteConfig.analytics.gaMeasurementId;

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${playfair.variable} ${jakarta.variable} ${notoDevanagari.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-charcoal">
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}');`}
            </Script>
          </>
        )}

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-forest focus:text-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard"
        >
          Skip to content
        </a>
        <JsonLd data={getOrganizationSchema()} />
        <JsonLd data={getWebsiteSchema()} />
        <LanguageProvider>
          <Header />
          <main id="main-content" className="flex-1">
            <PageBackBar />
            {children}
          </main>
          <Footer />
          <FloatingWhatsApp />
          <MobileBottomBar />
        </LanguageProvider>
      </body>
    </html>
  );
}
