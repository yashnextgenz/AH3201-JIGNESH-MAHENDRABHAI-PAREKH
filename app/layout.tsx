import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope, Montserrat, Playfair_Display } from "next/font/google";
import { MessageCircle } from "lucide-react";
import "./globals.css";
import Cursor from "@/components/Cursor";
import { MotionProvider } from "@/components/motion";
import { BRAND, links } from "@/lib/site";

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
  title: { default: `${BRAND.name} · Fine Jewellery, Rajkot`, template: `%s · ${BRAND.name}` },
  description:
    "A showcase of timeless gold jewellery from Rajkot, Gujarat: pendant sets, necklace sets, earrings, bangles, rings and traditional pieces. Enquire on WhatsApp.",
  openGraph: {
    title: `${BRAND.name} · Fine Jewellery, Rajkot`,
    description: "Elegance, crafted to last. Explore our jewellery collections.",
    images: [{ url: "/images/set-07.webp" }],
    type: "website",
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
        <MotionProvider>{children}</MotionProvider>
        <Cursor />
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
