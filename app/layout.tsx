import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope, Montserrat, Playfair_Display } from "next/font/google";
import { MessageCircle } from "lucide-react";
import "./globals.css";
import Cursor from "@/components/Cursor";
import { MotionProvider } from "@/components/motion";
import ScrollTop from "@/components/ScrollTop";
import SmoothScroll from "@/components/SmoothScroll";
import { BRAND, CONTACT, SITE_URL, links } from "@/lib/site";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap" });
const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BRAND.name} · 22K Fine Gold Jewellery, Rajkot`,
    template: `%s · ${BRAND.name}`,
  },
  description:
    "Handcrafted 22K BIS hallmarked gold jewellery from Rajkot, Gujarat: pendant sets, necklace sets, earrings, bangles, rings and traditional jewellery. Enquire on WhatsApp.",
  keywords: [
    "JV Gold",
    "22K gold jewellery",
    "Rajkot gold jewellery",
    "BIS hallmarked gold",
    "pendant sets",
    "gold necklace sets",
    "gold earrings",
    "bangles and bracelets",
    "traditional gold jewellery",
    "Gujarat jewellers",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    title: `${BRAND.name} · 22K Fine Gold Jewellery, Rajkot`,
    description:
      "Handcrafted 22K gold from the ateliers of Rajkot — pendant sets, necklace sets, earrings, bangles, rings and traditional pieces.",
    url: "/",
    siteName: BRAND.name,
    locale: "en_IN",
    images: [{ url: "/images/hero-model.webp", width: 1200, height: 630, alt: `${BRAND.name} 22K Gold Jewellery` }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} · 22K Fine Gold Jewellery, Rajkot`,
    description: "Handcrafted 22K BIS hallmarked gold jewellery from Rajkot, Gujarat.",
    images: ["/images/hero-model.webp"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "JewelryStore",
  name: BRAND.legal,
  alternateName: BRAND.name,
  url: SITE_URL,
  image: `${SITE_URL}/images/hero-model.webp`,
  telephone: CONTACT.phoneTel,
  email: CONTACT.email,
  priceRange: "₹₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "7 Vardhman Nagar Main Road, Palace Road",
    addressLocality: "Rajkot",
    addressRegion: "GJ",
    postalCode: "360001",
    addressCountry: "IN",
  },
};

export const viewport: Viewport = { themeColor: "#380D19", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${playfair.variable} ${manrope.variable} ${montserrat.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MotionProvider>{children}</MotionProvider>
        <SmoothScroll />
        <Cursor />
        <ScrollTop />
        <a
          href={links.wa()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Enquire on WhatsApp"
          className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center bg-gold text-maroon shadow-[0_8px_30px_rgba(56,13,25,0.35)] transition-transform duration-500 ease-[var(--ease-royal)] hover:-translate-y-1 md:bottom-8 md:right-8"
          style={{ borderRadius: "999px 999px 4px 4px" }}
        >
          <MessageCircle size={22} strokeWidth={1.5} />
        </a>
      </body>
    </html>
  );
}
