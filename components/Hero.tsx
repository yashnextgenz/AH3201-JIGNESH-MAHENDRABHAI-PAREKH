"use client";

import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import blur from "@/lib/blur.json";
import { EASE, Lines } from "./motion";

const START = 1.35; // after the entrance curtain

const STATS = [
  { value: "140+", label: "Unique Designs" },
  { value: "06", label: "Curated Collections" },
  { value: "22K", label: "Hallmarked Gold" },
  { value: "100%", label: "Bespoke Craft" },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const artY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  const heroShift = { x: useTransform(sx, (v) => v * -12), y: useTransform(sy, (v) => v * -8) };
  const cardShift = { x: useTransform(sx, (v) => v * 18), y: useTransform(sy, (v) => v * 14) };

  return (
    <section
      id="home"
      ref={ref}
      className="relative isolate flex min-h-svh flex-col justify-between overflow-hidden bg-[#24040c] text-ivory"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
    >
      {/* Deep burgundy radial glow */}
      <div
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(ellipse 75% 65% at 62% 45%, #6e162b 0%, #3d0916 52%, #1a0308 100%)",
        }}
        aria-hidden
      />
      <div className="jali pointer-events-none absolute inset-0 -z-10 opacity-[0.04]" aria-hidden />

      {/* Giant background watermark wordmark */}
      <div
        className="pointer-events-none absolute inset-x-0 top-20 -z-10 select-none overflow-hidden text-center sm:top-16 md:top-14"
        aria-hidden
      >
          <span className="block font-display text-[17.5vw] font-semibold uppercase leading-[0.82] tracking-[0.02em] text-ivory/[0.07] sm:text-[17vw]">
            JEWELLERY
          </span>
      </div>

      {/* Main Content */}
        <div className="mx-auto grid w-full max-w-[1500px] flex-1 grid-cols-1 items-center gap-8 px-4 pb-8 pt-24 sm:px-6 md:px-10 lg:grid-cols-12 lg:gap-6 lg:pb-8 lg:pt-32">
          {/* Left Copy */}
          <motion.div style={{ y: textY }} className="relative z-20 lg:col-span-5">
            <motion.div
              className="inline-flex items-center gap-2 text-champagne sm:gap-2.5"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: START }}
            >
              <Sparkles size={13} strokeWidth={1.6} className="text-gold" />
                <span className="label !text-[0.65rem] !tracking-[0.24em] text-champagne sm:!text-[0.68rem] sm:!tracking-[0.26em]">
                  Fine Jewellery
                </span>
            </motion.div>

            <Lines
              as="h1"
              immediate
              delay={START + 0.12}
              stagger={0.1}
              className="mt-4 font-display text-[clamp(2.6rem,11.5vw,4.2rem)] font-semibold uppercase leading-[0.94] tracking-[-0.01em] text-ivory sm:mt-5 sm:text-[clamp(3.6rem,7vw,5.2rem)]"
            >
              <>Timeless</>
              <>Pieces</>
              <>
                <em className="font-normal italic text-champagne">Modern</em>
              </>
              <>Expression</>
            </Lines>

            <motion.p
              className="mt-4 max-w-[27rem] text-[0.9rem] leading-[1.75] text-ivory/80 sm:mt-6 sm:text-[0.94rem] sm:leading-[1.8]"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: START + 0.6 }}
            >
              Exquisite gold jewellery crafted with precision, elegance, and a modern touch to
              celebrate your unique style.
            </motion.p>

            <motion.div
              className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: START + 0.8 }}
            >
              <a
                href="#collections"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-ivory px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-maroon transition-all duration-300 hover:bg-champagne sm:w-auto"
              >
                <span>Explore Collection</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-maroon text-ivory transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight size={14} strokeWidth={1.6} />
                </span>
              </a>

              <a
                href="#contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-ivory/35 bg-ivory/[0.04] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-ivory backdrop-blur-sm transition-all duration-300 hover:border-champagne hover:bg-ivory/10 sm:w-auto"
              >
                Customize Yours
              </a>
            </motion.div>
          </motion.div>

          {/* Center/Right Showcase + Floating Cards */}
          <motion.div
            style={{ y: artY }}
            className="relative z-10 flex items-center justify-center lg:col-span-7 lg:justify-end"
          >
              <div className="relative h-[320px] w-full max-w-[680px] sm:h-[460px] lg:h-[min(66vh,600px)]">
                {/* Main Centerpiece Showcase */}
                <motion.div
                  style={heroShift}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1.4, ease: EASE, delay: START + 0.15 }}
                  className="relative mx-auto h-full w-full max-w-[460px] overflow-hidden rounded-t-[240px] rounded-b-2xl border border-gold/30 bg-espresso shadow-[0_30px_90px_rgba(0,0,0,0.55)] lg:mr-28"
                >
                  <Image
                    src="/images/set-07.webp"
                    alt="Gold pendant set with matching drop earrings on dark stone"
                    fill
                    priority
                    sizes="(min-width:1024px) 40vw, 90vw"
                    quality={90}
                    placeholder="blur"
                    blurDataURL={blur["/images/set-07.webp"]}
                    className="object-cover"
                    style={{ objectPosition: "50% 55%" }}
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(26,3,8,0.72) 0%, rgba(26,3,8,0.08) 40%, transparent 100%)",
                    }}
                  />
                </motion.div>

                {/* Floating Card 1: Craftsmanship (Top Right) */}
                <motion.a
                  href="#craftsmanship"
                  style={cardShift}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.1, ease: EASE, delay: START + 0.55 }}
                  className="group absolute right-0 top-8 hidden w-[176px] overflow-hidden rounded-xl bg-ivory p-2.5 text-maroon shadow-[0_20px_50px_rgba(0,0,0,0.45)] transition-transform duration-500 hover:-translate-y-1 sm:block"
                >
                  <div className="relative aspect-[4/3.6] w-full overflow-hidden rounded-lg bg-espresso">
                    <Image
                      src="/images/pendant-04.webp"
                      alt="Craftsmanship in every detail"
                      fill
                      sizes="180px"
                      quality={90}
                      placeholder="blur"
                      blurDataURL={blur["/images/pendant-04.webp"]}
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      style={{ objectPosition: "50% 50%", transform: "scale(1.18)" }}
                    />
                  </div>
                  <div className="mt-2.5 flex items-end justify-between gap-2 px-0.5 pb-0.5">
                    <p className="text-[0.72rem] font-medium leading-tight text-maroon">
                      Craftsmanship
                      <span className="block font-normal text-espresso/75">In Every Detail</span>
                    </p>
                    <ArrowUpRight
                      size={15}
                      strokeWidth={1.6}
                      className="shrink-0 text-maroon transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                </motion.a>

                {/* Floating Card 2: Signature Nath / Atelier (Bottom Right) */}
                <motion.a
                  href="#signature"
                  style={cardShift}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.1, ease: EASE, delay: START + 0.75 }}
                  className="group absolute bottom-4 right-0 hidden w-[265px] items-center gap-3 rounded-xl border border-ivory/15 bg-[#1b0409]/85 p-2.5 text-ivory shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-md transition-transform duration-500 hover:-translate-y-1 sm:flex"
                >
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-espresso ring-1 ring-gold/40">
                    <Image
                      src="/images/nath-03-hd.webp"
                      alt="Peacock Nath signature piece"
                      fill
                      sizes="64px"
                      quality={90}
                      placeholder="blur"
                      blurDataURL={blur["/images/nath-03-hd.webp"]}
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 text-[0.62rem] uppercase tracking-[0.16em] text-champagne">
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      <span>Signature Craft</span>
                    </div>
                    <p className="mt-0.5 truncate text-[0.82rem] font-medium text-ivory">
                      Peacock Nath
                    </p>
                    <p className="truncate text-[0.68rem] text-ivory/65">Traditional Collection</p>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-ivory text-maroon transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight size={15} strokeWidth={1.6} />
                  </span>
                </motion.a>
              </div>
          </motion.div>
        </div>

        {/* Bottom Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: START + 0.9 }}
          className="relative z-20 border-t border-ivory/10 bg-ivory/10"
        >
            <div className="mx-auto grid max-w-[1500px] grid-cols-2 gap-px bg-ivory/10 md:grid-cols-4">
              {STATS.map((s) => (
                    <div key={s.label} className="bg-[#1b0309]/95 px-4 py-3.5 sm:px-6 sm:py-4 md:px-10">
                      <div className="font-display text-xl font-medium text-ivory sm:text-2xl md:text-[1.75rem]">
                        {s.value}
                      </div>
                      <div className="mt-0.5 text-[0.7rem] tracking-wide text-ivory/70 sm:text-[0.72rem]">
                        {s.label}
                      </div>
                    </div>
          ))}
                  </div>
                </motion.div>
    </section>
            );
}
