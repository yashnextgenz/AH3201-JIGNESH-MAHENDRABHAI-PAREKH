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
  { src: "/images/set-05.webp", zoom: 1.7, pos: "50% 42%", tone: "dark" as const, speed: -60, cls: "aspect-[3/4]" },
  { src: "/images/set-09.webp", zoom: 1.7, pos: "50% 52%", tone: "dark" as const, speed: 70, cls: "aspect-square" },
  { src: "/images/bangle-06.webp", zoom: 1.8, pos: "32% 62%", tone: "white" as const, speed: -90, cls: "aspect-[3/4]" },
];

function Macro({ m, alt }: { m: (typeof macros)[number]; alt: string }) {
  return (
    <Photo src={m.src} zoom={m.zoom} pos={m.pos} tone={m.tone} alt={alt} className={`${m.cls} ring-1 ring-gold/40`} sizes="(min-width:1024px) 22vw, 45vw" />
  );
}

export default function Craft() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      root.current?.querySelectorAll<HTMLElement>("[data-speed]").forEach((el) => {
        const sp = parseFloat(el.dataset.speed || "0") * (window.innerWidth < 768 ? 0.4 : 1);
        gsap.fromTo(
          el,
          { y: -sp / 2 },
          { y: sp / 2, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 1 } },
        );
      });
      const word = root.current?.querySelector("[data-bigword]");
      if (word)
        gsap.fromTo(
          word,
          { xPercent: 8 },
          { xPercent: -22, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 1.2 } },
        );
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="craftsmanship" ref={root} className="relative overflow-hidden bg-burgundy py-16 text-ivory md:py-40">
      <div className="jali pointer-events-none absolute inset-0 opacity-[0.045]" aria-hidden />
      <div
        data-bigword
        className="pointer-events-none absolute left-0 top-[6%] select-none whitespace-nowrap font-display text-[26vw] italic leading-none text-gold/[0.07]"
        aria-hidden
      >
        Artistry &nbsp; Artistry
      </div>

      <div className="relative mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6 lg:pt-20">
            <FadeUp>
              <div className="flex items-center gap-4 text-champagne">
                <span className="label">Craftsmanship</span>
                <Ornament color="#D6BD8B" />
              </div>
            </FadeUp>
            <Lines className="mt-7 font-display text-[clamp(3rem,7vw,6.6rem)] font-medium leading-[0.95] text-ivory">
              <>Where Every Detail</>
              <>
                Becomes <em className="font-normal italic text-champagne">Art.</em>
              </>
            </Lines>
            <FadeUp delay={0.15} className="mt-9 max-w-md">
              <p className="leading-[1.95] text-ivory/80">
                A celebration of intricate artistry, thoughtful detailing and the timeless beauty of fine jewellery.
              </p>
            </FadeUp>

            <ul className="mt-14 divide-y divide-gold/20 border-y border-gold/20">
              {details.map((d, i) => (
                <FadeUp key={d.n} delay={i * 0.1}>
                  <li className="grid grid-cols-[2.25rem_1fr] items-baseline gap-x-3 gap-y-1.5 py-5 md:grid-cols-[4rem_14rem_1fr] md:gap-4 md:py-6">
                    <span className="font-display text-2xl italic text-gold">{d.n}</span>
                    <h3 className="font-display text-2xl text-champagne">{d.t}</h3>
                    <p className="col-span-2 text-sm leading-relaxed text-ivory/80 md:col-span-1">{d.d}</p>
                  </li>
                </FadeUp>
              ))}
            </ul>
          </div>

          <div className="relative grid grid-cols-2 gap-4 md:gap-6 lg:col-span-6">
            <div className="space-y-4 pt-8 sm:pt-16 md:space-y-6 md:pt-28">
              <div data-speed={macros[0].speed}>
                <ImageReveal>
                  <Macro m={macros[0]} alt="Close-up of a gold pendant with stone-set border" />
                </ImageReveal>
              </div>
              <div data-speed={macros[1].speed}>
                <ImageReveal delay={0.2}>
                  <Macro m={macros[1]} alt="Close-up of interlaced gold pendant work" />
                </ImageReveal>
              </div>
            </div>
            <div data-speed={macros[2].speed}>
              <ImageReveal delay={0.1}>
                <Macro m={macros[2]} alt="Close-up of a stone-set gold bracelet" />
              </ImageReveal>
              <p className="label mt-6 !text-[0.65rem] text-champagne">Detail studies · gold &amp; stone</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
