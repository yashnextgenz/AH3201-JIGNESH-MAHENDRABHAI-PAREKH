"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import Ornament from "./Ornament";
import Photo from "./Photo";
import { FadeUp, ImageReveal, Lines } from "./motion";

const details = [
  { n: "I", t: "Intricate Detailing", d: "Fine lattice, filigree and open-work, considered up close." },
  { n: "II", t: "Stone-set Accents", d: "Sparkling accents placed to catch the light along every line." },
  { n: "III", t: "A Considered Finish", d: "Clean edges and a warm gold lustre across each piece." },
];

const macros = [
  {
    src: "/images/set-05.webp",
    zoom: 1.5,
    pos: "50% 42%",
    tone: "dark" as const,
    label: "Filigree Lattice",
    alt: "Close-up of a gold pendant with stone-set border",
  },
  {
    src: "/images/set-09.webp",
    zoom: 1.5,
    pos: "50% 52%",
    tone: "dark" as const,
    label: "Stone Setting",
    alt: "Close-up of interlaced gold pendant work",
  },
  {
    src: "/images/nath-03-hd.webp",
    zoom: 1.2,
    pos: "50% 48%",
    tone: "dark" as const,
    label: "Enamel & Finish",
    alt: "Close-up of traditional peacock goldwork with enamel accents",
  },
];

const ARCH_PATH =
  "M 50 2.7 C 56.5 7.56 64 7.02 69 12.96 C 75.5 14.58 81.5 20.52 83.5 27 C 90 31.1 94.5 38.34 94.5 46.98 L 94.5 105.3 L 5.5 105.3 L 5.5 46.98 C 5.5 38.34 10 31.1 16.5 27 C 18.5 20.52 24.5 14.58 31 12.96 C 36 7.02 43.5 7.56 50 2.7 Z";

const ARCH_MASK = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 108' preserveAspectRatio='none'><path d='${ARCH_PATH}' fill='black'/></svg>`,
)}")`;

function Macro({ m, delay = 0 }: { m: (typeof macros)[number]; delay?: number }) {
  return (
    <FadeUp delay={delay} className="group flex flex-col items-center">
      <div className="relative w-full">
        <div
          style={{
            maskImage: ARCH_MASK,
            WebkitMaskImage: ARCH_MASK,
            maskSize: "100% 100%",
            WebkitMaskSize: "100% 100%",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
          }}
        >
          <ImageReveal delay={delay}>
            <Photo
              src={m.src}
              zoom={m.zoom}
              pos={m.pos}
              tone={m.tone}
              alt={m.alt}
              className="aspect-[4/4.6]"
              imgClassName="transition-transform duration-[1600ms] ease-[var(--ease-royal)] group-hover:!scale-[1.06]"
              sizes="(min-width:1024px) 22vw, 45vw"
            />
          </ImageReveal>
        </div>

        {/* Clean gold scalloped arch outline */}
        <svg
          viewBox="0 0 100 108"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
          aria-hidden
        >
          <path
            d={ARCH_PATH}
            stroke="#D6BD8B"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
            className="transition-colors duration-500 group-hover:stroke-[#FAF0D7]"
          />
        </svg>
      </div>

      <span className="mt-3 font-label text-[0.62rem] uppercase tracking-[0.24em] text-champagne/85 transition-colors duration-300 group-hover:text-ivory">
        {m.label}
      </span>
    </FadeUp>
  );
}

export default function Craft() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const word = root.current?.querySelector("[data-bigword]");
      if (word)
        gsap.fromTo(
          word,
          { xPercent: 8 },
          {
            xPercent: -22,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 1.2 },
          },
        );
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="craftsmanship" ref={root} className="relative overflow-hidden bg-burgundy py-20 text-ivory md:py-32">
      <div className="jali pointer-events-none absolute inset-0 opacity-[0.045]" aria-hidden />
      <div
        data-bigword
        className="pointer-events-none absolute left-0 top-[6%] select-none whitespace-nowrap font-display text-[26vw] italic leading-none text-gold/[0.07]"
        aria-hidden
      >
        Artistry &nbsp; Artistry
      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: Editorial Copy & 3 Craft Pillars */}
          <div className="lg:col-span-6">
            <FadeUp>
              <div className="flex items-center gap-4 text-champagne">
                <span className="label">Craftsmanship</span>
                <Ornament color="#D6BD8B" />
              </div>
            </FadeUp>
            <Lines className="mt-6 font-display text-[clamp(2.8rem,5.5vw,5.2rem)] font-medium leading-[0.98] text-ivory">
              <>Where Every Detail</>
              <>
                Becomes <em className="font-normal italic text-champagne">Art.</em>
              </>
            </Lines>
            <FadeUp delay={0.15} className="mt-7 max-w-md">
              <p className="leading-[1.9] text-ivory/80">
                A celebration of intricate artistry, thoughtful detailing and the timeless beauty of fine jewellery.
              </p>
            </FadeUp>

            <ul className="mt-12 divide-y divide-gold/20 border-y border-gold/20">
              {details.map((d, i) => (
                <FadeUp key={d.n} delay={i * 0.1}>
                  <li className="grid grid-cols-[2.25rem_1fr] items-baseline gap-x-3 gap-y-1.5 py-5 md:grid-cols-[3.5rem_13rem_1fr] md:gap-4 md:py-6">
                    <span className="font-display text-2xl italic text-gold">{d.n}</span>
                    <h3 className="font-display text-2xl text-champagne">{d.t}</h3>
                    <p className="col-span-2 text-sm leading-relaxed text-ivory/80 md:col-span-1">{d.d}</p>
                  </li>
                </FadeUp>
              ))}
            </ul>
          </div>

          {/* Right: Clean Balanced 3-Arch Macro Gallery */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 items-center gap-5 sm:gap-7">
              <div className="space-y-6">
                <Macro m={macros[0]} delay={0.05} />
                <Macro m={macros[1]} delay={0.15} />
              </div>
              <div className="pt-8 sm:pt-12">
                <Macro m={macros[2]} delay={0.1} />
                <p className="mt-6 text-center font-label text-[0.62rem] uppercase tracking-[0.26em] text-champagne/75">
                  Detail Studies · 22K Gold
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
