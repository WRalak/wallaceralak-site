import type { Metadata, Viewport } from "next";
import { Jost } from "next/font/google";
import "./globals.css";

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
  openGraph: {
    title: "Wallace Ralak",
    description: "Full-stack software engineer in Mombasa, Kenya. Websites, apps, payments and AI.",
    url: "https://www.wallaceralak.co.ke",
    siteName: "Wallace Ralak",
    locale: "en_KE",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jost.variable}>
      <body className="font-sans text-[18px] leading-[1.65] font-light antialiased">{children}</body>
    </html>
  );
}
