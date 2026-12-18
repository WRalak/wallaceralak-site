import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Chrome from "@/components/sections/Chrome";
import Preloader from "@/components/sections/Preloader";
import LazyCursor from "@/components/ui/LazyCursor";
import SmoothScroll from "@/components/ui/SmoothScroll";
import { contact, offers, siteUrl } from "@/lib/data";

const display = localFont({
  src: [
    { path: "./fonts/InstrumentSerif-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/InstrumentSerif-Italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-display",
  display: "swap",
  preload: true,
});

const mono = localFont({
  src: "./fonts/JetBrainsMono-Variable.woff2",
  weight: "100 800",
  variable: "--font-mono-face",
  display: "swap",
});

const description =
  "Wallace Ralak is a full-stack software engineer in Mombasa, Kenya, building web and mobile apps, M-Pesa, Paystack and Flutterwave payments, AI agents and DevOps for businesses in Kenya and abroad.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Wallace Ralak — Software, shipped like cargo", template: "%s — Wallace Ralak" },
  description,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Wallace Ralak — Software, shipped like cargo",
    description: "Full-stack software engineer in Mombasa, Kenya. Web & mobile apps, M-Pesa, AI and DevOps.",
    url: siteUrl,
    siteName: "Wallace Ralak",
    locale: "en_KE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wallace Ralak — Software, shipped like cargo",
    description: "Full-stack software engineer in Mombasa, Kenya. Web & mobile apps, M-Pesa, AI and DevOps.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Wallace Ralak",
      jobTitle: "Full-stack software engineer",
      url: siteUrl,
      email: `mailto:${contact.email}`,
      telephone: contact.phone.replace(/\s/g, ""),
      address: { "@type": "PostalAddress", addressLocality: "Mombasa", addressCountry: "KE" },
      sameAs: [contact.github, contact.linkedin],
      knowsAbout: ["Next.js", "React", "TypeScript", "Flutter", "React Native", "Node.js", "M-Pesa Daraja", "Paystack", "Flutterwave", "AI agents", "MCP", "DevOps"],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#business`,
      name: "Wallace Ralak",
      url: siteUrl,
      image: `${siteUrl}/opengraph-image`,
      description,
      founder: { "@id": `${siteUrl}/#person` },
      telephone: contact.phone.replace(/\s/g, ""),
      email: contact.email,
      address: { "@type": "PostalAddress", addressLocality: "Mombasa", addressCountry: "KE" },
      areaServed: ["Kenya", "Worldwide"],
      makesOffer: offers.map((o) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: o.title, description: o.text } })),
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Wallace Ralak",
      inLanguage: "en-KE",
      publisher: { "@id": `${siteUrl}/#person` },
    },
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-KE" data-theme="dark" className={`${display.variable} ${mono.variable}`} suppressHydrationWarning>
      <body className="font-serif text-[18px] leading-[1.5]">
        <noscript>
          <style>{`.preloader{display:none!important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <a href="#main" className="skip label">
          Skip to content
        </a>

        {/* displacement filter used by the work tiles on hover */}
        <svg aria-hidden width="0" height="0" className="absolute">
          <filter id="distort">
            <feTurbulence type="fractalNoise" baseFrequency="0.012 0.04" numOctaves="1" seed="4" />
            <feDisplacementMap in="SourceGraphic" scale="18" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>

        <SmoothScroll>
          <Preloader />
          <Chrome />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <LazyCursor />
        </SmoothScroll>
      </body>
    </html>
  );
}
