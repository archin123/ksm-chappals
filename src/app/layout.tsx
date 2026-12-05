import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { LanguageProvider } from "@/context/LanguageContext";
import MainLayoutWrapper from "@/components/MainLayoutWrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: "KSM Chappals - Pollachi's Trusted Footwear Shop (25 Years)",
  description: "Pollachi's trusted footwear shop with 25 years of quality. Buy slippers, shoes, school bags, college bags, umbrellas, raincoats, and accessories. Retail & wholesale with Pan-India shipping.",
  keywords: [
    "KSM Chappals",
    "Chappals in Pollachi",
    "Footwear shop in Pollachi",
    "Slippers in Pollachi",
    "Shoes in Pollachi",
    "Wholesale footwear",
    "Retail footwear",
    "KEY YES YEM Chappals",
    "Pollachi chappals online"
  ],
  authors: [{ name: "KSM Chappals" }],
  icons: {
    icon: "/images/ksm-logo.png",
    apple: "/images/ksm-logo.png",
  },
  openGraph: {
    title: "KSM Chappals - Pollachi's Trusted Footwear Shop",
    description: "Quality footwear and everyday essentials for the whole family. 25 Years of Trust.",
    url: "https://ksmchappals.com",
    siteName: "KSM Chappals",
    images: [
      {
        url: "/images/ksm-logo.png",
        width: 800,
        height: 800,
        alt: "KEY YES YEM Chappals 25 YEARS Official Logo",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="antialiased min-h-screen flex flex-col bg-white text-gray-900">
        <LanguageProvider>
          <StoreProvider>
            <MainLayoutWrapper>{children}</MainLayoutWrapper>
          </StoreProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
