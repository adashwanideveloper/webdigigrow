import { Geist, Geist_Mono, Instrument_Sans } from "next/font/google";
import Analytics from "@/components/common/Analytics";
import { business, SITE_URL } from "@/data/business";
import "./globals.css";
import "@/styles/site.css";
import "@/styles/pastel.css";
import "@/styles/blocks.css";
import "@/styles/pages.css";
import "@/styles/landing.css";
import "@/styles/servicepage.css";
import "@/styles/home.css";
import "@/styles/service.css";

// Self-hosted by Next.js: no request goes to Google when a page loads.
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "Roboto", "Arial", "sans-serif"]
});

// The new look, step by step: the header and the top of the home page use it.
const brand = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-brand",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "Roboto", "Arial", "sans-serif"]
});

// Only the small code samples on the home page use it, so it is not preloaded.
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  preload: false
});

// Site-wide defaults only. Every page sets its own title, description,
// canonical URL and Open Graph tags through pageMetadata() in data/seo.js;
// a canonical here would mark every page as a copy of the homepage.
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "WebDigiGrow Website & App Development Company in Delhi NCR",
  description: business.shortDescription,
  applicationName: business.name,
  authors: [{ name: business.name }],
  creator: business.name,
  publisher: business.name,
  formatDetection: { telephone: true, email: true, address: false },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },
  verification: {
    google: "83_gVg1SLQF2jhJZJPEgfjadaIs7ksIEHV8T7kPIvxA"
  }
};

export const viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geist.variable} ${brand.variable} ${geistMono.variable}`}>
      {/* Browser extensions such as ColorZilla add attributes to <body> before
          React starts; this stops the harmless warning. It covers <body> only. */}
      <body suppressHydrationWarning>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
