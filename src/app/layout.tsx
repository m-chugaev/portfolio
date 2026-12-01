import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import { JsonLd } from "@/components/JsonLd";
import { YandexMetrika } from "@/components/YandexMetrika";
import { profile } from "@/data/profile";
import { site } from "@/data/site";
import { absoluteUrl, getSiteGraph, seo } from "@/lib/seo";
import "./globals.css";

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["cyrillic", "latin"],
  weight: ["400", "600"],
  display: "optional",
  adjustFontFallback: true,
  variable: "--font-ibm",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: seo.title,
  description: seo.description,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: `${site.url.replace(/\/$/, "")}/` }],
  creator: profile.name,
  keywords: [...seo.keywords],
  manifest: "/site.webmanifest",
  alternates: {
    types: {
      "text/plain": "/llms.txt",
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: profile.name,
    title: seo.title,
    description: seo.description,
    images: [
      {
        url: absoluteUrl(site.og.path),
        width: site.og.width,
        height: site.og.height,
        alt: seo.ogAlt,
        type: site.og.type,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    images: [absoluteUrl(site.og.path)],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#2a2d38",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="ru" className={`dark ${ibmPlexSans.variable}`}>
      <body className="overflow-x-clip">
        <JsonLd data={getSiteGraph()} />
        {children}
        <YandexMetrika />
      </body>
    </html>
  );
}
