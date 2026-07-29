import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tasnuhaa.com"),
  title: "Tasnuhaa | Curated Beauty, Authentically Yours",
  description:
    "Discover authentic makeup, skincare, haircare and fragrance, thoughtfully curated for beauty lovers across Bangladesh.",
  openGraph: {
    title: "Tasnuhaa — Curated Beauty, Authentically Yours",
    description:
      "Premium, authentic beauty essentials delivered across Bangladesh.",
    type: "website",
    locale: "en_BD",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${cormorant.variable}`}>
      <body>{children}</body>
    </html>
  );
}
