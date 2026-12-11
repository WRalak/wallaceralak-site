import type { Metadata, Viewport } from "next";
import { Jost } from "next/font/google";
import "./globals.css";
import { contact, services } from "@/lib/data";

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.wallaceralak.co.ke"),
  title: "Wallace Ralak — Full-stack software engineer, Mombasa",
  description:
    "Wallace Ralak is a full-stack software engineer in Mombasa, Kenya, building websites, Flutter and React Native apps, M-Pesa payment flows and AI features for businesses in Kenya and abroad.",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Wallace Ralak",
    description: "Full-stack software engineer in Mombasa, Kenya. Websites, apps, payments and AI.",
    url: "https://www.wallaceralak.co.ke",
    siteName: "Wallace Ralak",
    locale: "en_KE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wallace Ralak — Full-stack software engineer, Mombasa",
    description: "Full-stack software engineer in Mombasa, Kenya. Websites, apps, payments and AI.",
  },
};

const siteUrl = "https://www.wallaceralak.co.ke";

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
      sameAs: [contact.github, contact.linkedin, contact.portfolio],
      knowsAbout: ["Next.js", "React", "TypeScript", "Flutter", "React Native", "Node.js", "M-Pesa Daraja", "AI agents", "DevOps"],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#business`,
      name: "Wallace Ralak",
      url: siteUrl,
      image: `${siteUrl}/opengraph-image`,
      description: metadata.description,
      founder: { "@id": `${siteUrl}/#person` },
      telephone: contact.phone.replace(/\s/g, ""),
      email: contact.email,
      address: { "@type": "PostalAddress", addressLocality: "Mombasa", addressCountry: "KE" },
      areaServed: ["Kenya", "Worldwide"],
      makesOffer: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.text } })),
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
  themeColor: "#000000",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jost.variable}>
      <body className="font-sans text-[18px] leading-[1.65] font-light antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
