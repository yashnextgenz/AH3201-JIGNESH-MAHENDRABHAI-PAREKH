/**
 * Single source of truth for brand + content.
 * NOTE: the official brand name has not been confirmed. "JV Gold" is a temporary
 * placeholder taken from the business e-mail handle. Change BRAND here (and the
 * monogram letters in components/Logo.tsx) once it is confirmed.
 *
 * NOTE: no production domain is registered yet. Set NEXT_PUBLIC_SITE_URL to the
 * real domain before deploying — until then this falls back to a reserved
 * placeholder domain (example.com) so canonical/OG/sitemap URLs never silently
 * point at a domain nobody owns.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "https://example.com");

export const BRAND = {
  name: "JV Gold",
  legal: "JV Gold Private Limited",
  initials: ["J", "V"],
  tagline: "The Art of Timeless Beauty",
};

export const CONTACT = {
  email: "jvgoldprivatelimited@gmail.com",
  phoneDisplay: "+91 95745 30514",
  phoneTel: "+919574530514",
  whatsapp: "919574530514",
  addressLines: ["7 Vardhman Nagar Main Road,", "Palace Road, Rajkot,", "Gujarat – 360001, India."],
  addressOneLine: "7 Vardhman Nagar Main Road, Palace Road, Rajkot, Gujarat 360001, India",
};

export const links = {
  tel: `tel:${CONTACT.phoneTel}`,
  mail: `mailto:${CONTACT.email}`,
  wa: (text = "Hello, I would like to enquire about your jewellery collections.") =>
    `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    CONTACT.addressOneLine,
  )}`,
};

export const NAV = [
  { label: "Home", href: "#home", id: "home" },
  { label: "Our Story", href: "#story", id: "story" },
  { label: "Collections", href: "#collections", id: "collections" },
  { label: "Craftsmanship", href: "#craftsmanship", id: "craftsmanship" },
  { label: "Contact", href: "#contact", id: "contact" },
];

const img = (name: string) => `/images/${name}.webp`;
const range = (prefix: string, n: number) =>
  Array.from({ length: n }, (_, i) => img(`${prefix}-${String(i + 1).padStart(2, "0")}`));

export type Collection = {
  slug: string;
  name: string;
  line: string;
  blurb: string;
  cover: string;
  /** zoom applied to the cover so small pieces fill the frame */
  zoom: number;
  pos: string;
  /** background the photograph sits on */
  tone: "dark" | "light" | "white";
  images: string[];
};

/*
 * Photography map (from /Products):
 *  set      – pendant sets on charcoal stone      pendant – pendants in copper hexagon frame
 *  neck     – necklace + earring sets             drop/stud – earrings
 *  bangle   – oval bangles                        chain – chain bracelets
 *  ringw/m  – women's / men's rings               nath/pin – nose rings & nose pins
 */
export const COLLECTIONS: Collection[] = [
  {
    slug: "pendant-sets",
    name: "Pendants & Pendant Sets",
    line: "Pendant & earring ensembles",
    blurb:
      "Matched pendants and drop earrings, composed as a set. Geometric lattices, leaf motifs and teardrop accents.",
    cover: img("set-07"),
    zoom: 1.12,
    pos: "50% 55%",
    tone: "dark",
    images: [...range("set", 16), ...range("pendant", 20)],
  },
  {
    slug: "necklace-sets",
    name: "Mangalsutra Pendants",
    line: "Mangalsutra & matching earrings",
    blurb: "Curved mangalsutra pendants paired with matching earrings, set with fine stone accents.",
    cover: img("neck-02"),
    zoom: 1.0,
    pos: "50% 82%",
    tone: "light",
    images: range("neck", 16),
  },
  {
    slug: "earrings",
    name: "Earrings & Hangings",
    line: "Drops & studs",
    blurb: "From slender chain drops to sculpted studs: everyday and occasion earrings.",
    cover: img("stud-01"),
    zoom: 1.0,
    pos: "50% 50%",
    tone: "light",
    images: [...range("drop", 8), ...range("stud", 12)],
  },
  {
    slug: "bangles-bracelets",
    name: "Bangles & Bracelets",
    line: "Bangles & chain bracelets",
    blurb: "Slim openable bangles with stone-set crowns, and delicate chain bracelets.",
    cover: img("bangle-06"),
    zoom: 1.05,
    pos: "50% 50%",
    tone: "white",
    images: [...range("bangle", 13), ...range("chain", 14)],
  },
  {
    slug: "rings",
    name: "Ladies & Gents Rings",
    line: "For him & for her",
    blurb: "Bold gents' signet-style rings and fine ladies' rings in graceful, light designs.",
    cover: img("ringm-03"),
    zoom: 1.0,
    pos: "50% 40%",
    tone: "white",
    images: [...range("ringm", 6), ...range("ringw", 6)],
  },
  {
    slug: "traditional",
    name: "Traditional Jewellery",
    line: "Bali, Bugadi & nose pins",
    blurb:
      "Rajwadi Bali, Single Stone Bali, Bugadi and nose-pin designs in traditional forms, set with coloured and white stones.",
    cover: img("nath-03-hd"),
    zoom: 1.0,
    pos: "50% 50%",
    tone: "dark",
    images: [
      ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map((n) => {
        const id = `nath-${String(n).padStart(2, "0")}`;
        return img([1, 2, 3, 5, 6, 7, 9, 10].includes(n) ? `${id}-hd` : id);
      }),
      ...range("bugadi", 18),
      ...range("pin", 8),
    ],
  },
];

export type Piece = {
  name: string;
  category: string;
  description: string;
  src: string;
  tone: "dark" | "white" | "light";
  zoom?: number;
  shape: "arch" | "rect";
  ratio: string;
};

export const PIECES: Piece[] = [
  {
    name: "Marquise Leaf Ensemble",
    category: "Pendant Set",
    description: "A leaf-framed pendant with matching drop earrings and a teardrop finish.",
    src: img("set-03"),
    tone: "dark",
    zoom: 1.1,
    shape: "rect",
    ratio: "aspect-[4/4.5]",
  },
  {
    name: "Entwined Square Ensemble",
    category: "Pendant Set",
    description: "Interlaced open squares, a modern line drawn in gold.",
    src: img("set-09"),
    tone: "dark",
    zoom: 1.1,
    shape: "rect",
    ratio: "aspect-[4/4.5]",
  },
  {
    name: "Jaali Lattice Ensemble",
    category: "Pendant Set",
    description: "Diamond latticework inspired by palace screens.",
    src: img("set-15"),
    tone: "dark",
    zoom: 1.1,
    shape: "rect",
    ratio: "aspect-[4/4.5]",
  },
  {
    name: "Swirl Drop Necklace",
    category: "Necklace Set",
    description: "A sweeping crescent necklace with a single teardrop and matching earrings.",
    src: img("neck-02"),
    tone: "light",
    shape: "rect",
    ratio: "aspect-[4/4.5]",
  },
  {
    name: "Botanical Bracelet",
    category: "Bangles & Bracelets",
    description: "Leaf and blossom work set along a slim, openable bangle.",
    src: img("bangle-06"),
    tone: "white",
    zoom: 1.05,
    shape: "rect",
    ratio: "aspect-[4/4.5]",
  },
  {
    name: "Peacock Nath",
    category: "Traditional",
    description: "A traditional nose ring, with enamel plumage and a heart drop.",
    src: img("nath-03-hd"),
    tone: "dark",
    shape: "rect",
    ratio: "aspect-[4/4.5]",
  },
];

export const FOOTER_COLLECTIONS = COLLECTIONS.map((c) => ({ label: c.name, href: `/collections/${c.slug}` }));
