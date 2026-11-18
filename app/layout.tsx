// @ts-ignore
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { CONTACT_EMAIL, LEGAL_NAME, SITE_NAME, SITE_URL } from "@/lib/site";
import Hero from "@/components/sections/Hero";

const DESCRIPTION =
  "Website design, SEO setup and hosting for South African small businesses. Fast, mobile-friendly sites that help local customers find you on Google.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Elif Digital | Website Design, SEO & Hosting in South Africa",
    template: "%s | Elif Digital",
  },
  description: DESCRIPTION,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Elif Digital | Website Design, SEO & Hosting",
    description: DESCRIPTION,
    images: [
      { url: "/og-image.png", width: 1200, height: 630, alt: SITE_NAME },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Elif Digital | Website Design, SEO & Hosting",
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE_NAME,
  legalName: LEGAL_NAME,
  url: SITE_URL,
  email: CONTACT_EMAIL,
  image: `${SITE_URL}/og-image.png`,
  description: DESCRIPTION,
  areaServed: { "@type": "Country", name: "South Africa" },
  serviceType: ["Website design", "Web development", "SEO setup", "Web hosting"],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-ZA">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Hero />
        <Footer />
      </body>
    </html>
  );
}
