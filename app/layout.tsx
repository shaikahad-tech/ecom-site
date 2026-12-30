import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/config";
import { StoreProvider } from "@/context/store-context";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { CompareBar } from "@/components/product/CompareBar";
import { CompareDrawer } from "@/components/product/CompareDrawer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "LOWKEY | Quiet Luxury Apparel & Leather Goods",
    template: "%s | LOWKEY",
  },
  description:
    "Understated, architectural garments and calfskin accessories crafted in small batches from natural fibres.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "LOWKEY",
    title: "LOWKEY | Quiet Luxury Apparel & Leather Goods",
    description:
      "Understated, architectural garments and calfskin accessories crafted in small batches from natural fibres.",
    images: [
      {
        url: "/images/v2/lk-hero-rack.jpg",
        width: 1600,
        height: 1200,
        alt: "Curated LOWKEY neutral wool coats and knitwear arranged on a minimal rack",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} h-full bg-[var(--lk-white)]`}
    >
      <body className="flex min-h-full flex-col">
        <StoreProvider>
          <Header />
          <main id="main-content" tabIndex={-1} className="flex-1">
            {children}
          </main>
          <Footer />
          <CartDrawer />
          <CompareBar />
          <CompareDrawer />
        </StoreProvider>
      </body>
    </html>
  );
}
