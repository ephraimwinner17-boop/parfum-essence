import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Parfum Essence | The Art of Fragrance",
  description: "Discover the world's finest luxury perfumes. An exquisite collection of signature scents from the most prestigious maisons de parfum.",
  keywords: ["luxury perfume", "fragrance", "parfum", "Dior", "Chanel", "YSL", "Tom Ford", "Gucci", "Versace", "Prada", "Lancome"],
  authors: [{ name: "Parfum Essence" }],
  openGraph: {
    title: "Parfum Essence | The Art of Fragrance",
    description: "Discover the world's finest luxury perfumes.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${cormorant.variable}`}>
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
