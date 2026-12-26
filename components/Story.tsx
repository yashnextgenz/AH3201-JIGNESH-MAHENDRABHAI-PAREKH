"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { links } from "@/lib/site";
import Ornament from "./Ornament";
import Photo from "./Photo";
import { EASE, FadeUp, Lines, Parallax } from "./motion";

const CHAPTERS = [
  {
    id: "tradition",
    num: "01",
    title: "Tradition",
    subtitle: "Heritage forms, preserved in 22K gold",
    body: "Our designs draw on the motifs India has treasured for centuries — palace lattice screens, peacock plumes, lotus blossoms, and temple drops — reimagined for today’s celebrations.",
    src: "/images/nath-05-hd.webp",
    alt: "Traditional gold nose ring with coloured stones",
    tone: "dark" as const,
    detailSrc: "/images/neck-02.webp",
    detailAlt: "Curved gold necklace with matching earrings",
    detailTone: "light" as const,
    badge: "Palace Road · Rajkot",
  },
  {
    id: "detail",
    num: "02",
    title: "Detail",
    subtitle: "Every curve finished by hand",
    body: "From delicate filigree lattices to precision stone-setting, each ornament passes through master karigars in Rajkot who balance weight, comfort, and unmistakable radiance.",
    src: "/images/set-07.webp",
    alt: "22K gold pendant and earring ensemble on dark stone",
    tone: "dark" as const,
    detailSrc: "/images/stud-01.webp",
    detailAlt: "Sculpted 22K gold stud earrings",
    detailTone: "light" as const,
    badge: "Hand-Finished in 22K Gold",
  },
  {
    id: "elegance",
    num: "03",
    title: "Elegance",
    subtitle: "Made for weddings & quiet everyday grace",
    body: "Browse at your own pace and reach out whenever you are ready. We personally guide you through every design on WhatsApp, by phone, or in person at our Rajkot showroom.",
    src: "/images/neck-02.webp",
    alt: "Gold necklace set with teardrop accents",
    tone: "light" as const,
    detailSrc: "/images/bangle-06.webp",
    detailAlt: "Botanical 22K gold bangle",
    detailTone: "white" as const,
    badge: "Heirloom Craftsmanship",
  },
];

const ARCH_PATH =
  "M 50 2.7 C 56.5 7.56 64 7.02 69 12.96 C 75.5 14.58 81.5 20.52 83.5 27 C 90 31.1 94.5 38.34 94.5 46.98 L 94.5 105.3 L 5.5 105.3 L 5.5 46.98 C 5.5 38.34 10 31.1 16.5 27 C 18.5 20.52 24.5 14.58 31 12.96 C 36 7.02 43.5 7.56 50 2.7 Z";

const ARCH_MASK = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 108' preserveAspectRatio='none'><path d='${ARCH_PATH}' fill='black'/></svg>`,
)}")`;

export default function Story() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.25 });
  const [active, setActive] = useState(0);
  const current = CHAPTERS[active];

  useEffect(() => {
    if (!inView) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % CHAPTERS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [active, inView]);

  return (
    <section ref={sectionRef} id="story" className="relative overflow-hidden bg-[#FAF3E8] py-20 md:py-32">
      {/* Subtle ambient radial warmth */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-1/4 h-[520px] w-[520px] rounded-full bg-gold/10 blur-3xl"
      />

      <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-5 md:px-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Editorial Copy & Interactive Chapters */}
        <div className="lg:col-span-6">
          <FadeUp>
            <div className="flex items-center gap-4 text-gold-deep">
              <span className="label">Brand Story</span>
              <Ornament />
            </div>
          </FadeUp>

          <Lines className="mt-6 font-display text-[clamp(2.6rem,5vw,4.5rem)] font-medium leading-[1.02] text-maroon">
            <>Tradition in Every Detail.</>
            <>
              Elegance in <em className="font-normal italic text-wine">Every Creation.</em>
            </>
          </Lines>

          {/* Interactive 3-Chapter Selector */}
          <FadeUp delay={0.12} className="mt-10 grid grid-cols-3 border-y border-gold/35">
            {CHAPTERS.map((ch, i) => {
              const isSelected = i === active;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`group relative py-5 text-center transition-colors duration-300 ${
                    i ? "border-l border-gold/35" : ""
                  }`}
                >
                  <span
                    className={`block font-label text-[0.6rem] tracking-[0.25em] transition-colors duration-300 ${
                      isSelected ? "text-gold-deep" : "text-espresso/45 group-hover:text-gold-deep"
                    }`}
                  >
                    {ch.num}
                  </span>
                  <span
                    className={`mt-1 block font-display text-xl italic transition-colors duration-300 md:text-2xl ${
                      isSelected ? "text-maroon" : "text-espresso/55 group-hover:text-maroon"
                    }`}
                  >
                    {ch.title}
                  </span>
                  {isSelected && (
                    <motion.span
                      layoutId="story-tab-indicator"
                      transition={{ duration: 0.45, ease: EASE }}
                      className="absolute inset-x-4 bottom-0 h-[2px] bg-maroon"
                    />
                  )}
                </button>
              );
            })}
          </FadeUp>

          {/* Animated Chapter Content */}
          <div className="mt-8 min-h-[150px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <p className="font-display text-xl font-medium text-wine md:text-2xl">{current.subtitle}</p>
                <p className="mt-3 max-w-xl text-[0.96rem] leading-[1.85] text-espresso/80">{current.body}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* CTA Row */}
          <FadeUp delay={0.2} className="mt-8 flex flex-wrap items-center gap-6">
            <a
              href={links.wa()}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-3 overflow-hidden bg-maroon px-7 py-3.5 text-[0.75rem] font-medium uppercase tracking-[0.2em] text-ivory transition-colors duration-300 hover:bg-burgundy"
            >
              <MessageCircle size={15} strokeWidth={1.6} />
              <span>Speak With Us</span>
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 text-[0.78rem] font-medium uppercase tracking-[0.18em] text-maroon transition-colors hover:text-wine"
            >
              <span>Visit Rajkot Atelier</span>
              <ArrowRight
                size={14}
                strokeWidth={1.7}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </FadeUp>
        </div>

        {/* Right Column: Layered Mughal-Arch Visual Composition */}
        <div className="relative mx-auto w-full max-w-[520px] lg:col-span-6 lg:max-w-none">
          <div className="relative mx-auto w-[84%] sm:w-[78%]">
            {/* Main Arch Showcase */}
            <div className="relative aspect-[4/4.6] w-full">
              <div
                className="h-full w-full"
                style={{
                  maskImage: ARCH_MASK,
                  WebkitMaskImage: ARCH_MASK,
                  maskSize: "100% 100%",
                  WebkitMaskSize: "100% 100%",
                  maskRepeat: "no-repeat",
                  WebkitMaskRepeat: "no-repeat",
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.src}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.65, ease: EASE }}
                    className="h-full w-full"
                  >
                    <Photo
                      src={current.src}
                      alt={current.alt}
                      tone={current.tone}
                      className="h-full w-full"
                      sizes="(min-width:1024px) 36vw, 85vw"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Gold Arch Outline */}
              <svg
                viewBox="0 0 100 108"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
                fill="none"
                aria-hidden
              >
                <path d={ARCH_PATH} stroke="#B8955B" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              </svg>
            </div>

            {/* Overlapping Secondary Detail Frame (Bottom Left) */}
            <Parallax
              amount={18}
              className="absolute -bottom-6 -left-6 z-10 w-[40%] shadow-[0_18px_40px_rgba(56,13,25,0.22)] ring-1 ring-gold/60 sm:-bottom-8 sm:-left-10"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.detailSrc}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  <Photo
                    src={current.detailSrc}
                    alt={current.detailAlt}
                    tone={current.detailTone}
                    className="aspect-square w-full"
                    sizes="180px"
                  />
                </motion.div>
              </AnimatePresence>
            </Parallax>

            {/* Floating Maroon & Gold Atelier Stamp (Top Right) */}
            <Parallax
              amount={-14}
              className="absolute -right-4 top-12 z-10 hidden border border-gold/50 bg-maroon/95 px-5 py-3 text-ivory shadow-xl backdrop-blur-sm sm:block md:-right-8"
            >
              <span className="block font-label text-[0.58rem] uppercase tracking-[0.26em] text-champagne">
                JV Gold Atelier
              </span>
              <span className="mt-1 block font-display text-lg italic text-ivory">{current.badge}</span>
            </Parallax>
          </div>
        </div>
      </div>
    </section>
  );
}
