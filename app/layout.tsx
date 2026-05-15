// @ts-ignore
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { headers } from "next/headers"


export const metadata: Metadata = {
  metadataBase: new URL("https://elifdigital.co.za"),
  title: {
    default: "Elif Digital | Web Development Solutions",
    template: "%s | Elif Digital",
  },
  description:
    "Professional website design, SEO optimization, and full-stack web development services tailored for businesses . We help local brands build a powerful online presence, rank higher on Google, and turn website visitors into paying customers — all at an affordable price.",

  keywords: [
    "web development South Africa",
    "business directories",
    "website design Johannesburg",
    "SEO setup services",
    "small business websites",
    "directory listings South Africa",
    "e-commerce web design",
    "e-commerce web development",
    "drop shipping website developer South Africa",
    "web development",
    "web developer jobs",
    "web developer near me",
    "web developer positions",
    "web site development",
    "web developer salary",
    "web developer johannesburg",
    "web development companies in johannesburg",
    "web development company",
  ],

  authors: [{ name: "Elif Digital" }],
  creator: "Elif Digital",
  publisher: "Elif Digital",

  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: "https://elifdigital.co.za",
    title: "Elif Digital | Web & Directory Solutions",
    description:
      "Professional website design, SEO optimization, and full-stack web development services tailored for businesses . We help local brands build a powerful online presence, rank higher on Google, and turn website visitors into paying customers — all at an affordable price.",
    siteName: "Elif Digital",
     images: [
    {
      url: "/og-image.png",
      width: 1200,
      height: 630,
      alt: "Elif Digital",
    },
  ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Elif Digital | Web Design & Directory Solutions",
    description:
      "Professional website design, SEO optimization, and full-stack web development services tailored for businesses . We help local brands build a powerful online presence, rank higher on Google, and turn website visitors into paying customers — all at an affordable price.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

type Props = {
  children: ReactNode;
};

export default async function RootLayout({ children }: Props) {
  // Get the current URL path
  const headersList = await headers();
  const pathname = headersList.get("x-pathname") || "";
  
  // Construct the full canonical URL
  const canonicalUrl = `https://elifdigital.co.za${pathname}`;

  return (
    <html lang="en">
      <head>
        <link rel="canonical" href={canonicalUrl} />
        <meta name="robots" content="index, follow" />
      </head>
      <body>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}