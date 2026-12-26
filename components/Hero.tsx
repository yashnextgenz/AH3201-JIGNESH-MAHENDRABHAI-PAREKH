"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import blur from "@/lib/blur.json";
import { links } from "@/lib/site";
import { EASE, Lines } from "./motion";

const START = 0.55; // starts right as the preloader curtain lifts clear of the hero

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-maroon text-ivory md:justify-center"
    >
      {/* Mobile: full edge-to-edge vertical portrait */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden md:hidden">
        <motion.div
          initial={{ scale: 1.07 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, ease: EASE, delay: START - 0.2 }}
          className="relative h-full w-full"
        >
          <Image
            src="/images/hero-mobile-v6.webp"
            alt="Model wearing JV Gold 22K floral necklace set, jhumkas and bangles"
            fill
            priority
            unoptimized
            sizes="(max-width: 767px) 100vw, 1px"
            placeholder="blur"
            blurDataURL={blur["/images/hero-mobile-v6.webp"]}
            className="object-cover object-[50%_14%] opacity-90"
          />
        </motion.div>
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(20,5,8,0.45) 0%, rgba(20,5,8,0) 16%, rgba(28,8,12,0) 48%, rgba(28,8,12,0.86) 66%, rgba(28,8,12,0.98) 85%, rgba(28,8,12,1) 100%)",
          }}
        />
      </div>

      {/* Desktop & Tablet: edge-to-edge photograph with slow settle + scroll parallax */}
      <motion.div
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0 -z-10 hidden md:block"
      >
        <motion.div
          initial={{ scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease: EASE, delay: START - 0.15 }}
          className="relative h-full w-full"
        >
          <Image
            src="/images/hero-model.webp"
            alt="Model wearing JV Gold 22K floral necklace set and drop earrings"
            fill
            priority
            sizes="(min-width: 768px) 100vw, 1px"
            quality={75}
            placeholder="blur"
            blurDataURL={blur["/images/hero-model.webp"]}
            className="object-cover object-[72%_20%] opacity-90 lg:object-right"
          />
        </motion.div>
        {/* Subtle breathing ambient gold warmth */}
        <motion.div
          aria-hidden
          animate={{ opacity: [0.16, 0.3, 0.16], scale: [0.96, 1.04, 0.96] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute left-[10%] top-[28%] h-[420px] w-[420px] rounded-full bg-gold/15 blur-3xl 2xl:h-[580px] 2xl:w-[580px]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(24,6,10,0.84) 0%, rgba(24,6,10,0.52) 42%, rgba(24,6,10,0.06) 72%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(16,6,8,0.38) 0%, rgba(16,6,8,0) 24%, rgba(16,6,8,0) 80%, rgba(16,6,8,0.45) 100%)",
          }}
        />
      </motion.div>

      {/* Main Editorial Content */}
      <motion.div
        style={{ y: contentY }}
        className="relative z-10 mx-auto w-full max-w-[1400px] px-5 pb-7 pt-24 md:px-10 md:pb-16 md:pt-28 2xl:max-w-[1680px] min-[2200px]:max-w-[1960px]"
      >
        <div className="max-w-[38rem] 2xl:max-w-[46rem] min-[2200px]:max-w-[54rem]">
          {/* Commanding Editorial Serif Headline */}
          <Lines
            as="h1"
            immediate
            delay={START}
            stagger={0.12}
            className="group/title cursor-default font-display text-[2.05rem] font-medium uppercase leading-[1.02] tracking-[0.01em] text-ivory sm:text-[3.4rem] lg:text-[4.35rem] 2xl:text-[5.25rem] min-[2200px]:text-[6.2rem]"
          >
            <span className="inline-block origin-left transition-all duration-500 ease-[var(--ease-royal)] hover:tracking-[0.035em] hover:text-champagne">
              Timeless
            </span>
            <span className="inline-block origin-left transition-all duration-500 ease-[var(--ease-royal)] hover:tracking-[0.035em] hover:text-champagne">
              Pieces
            </span>
            <span className="inline-block origin-left transition-all duration-500 ease-[var(--ease-royal)] hover:scale-[1.03]">
              <motion.em
                animate={{ backgroundPosition: ["0% 50%", "200% 50%"] }}
                transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
                className="relative inline-block bg-gradient-to-r from-[#D4B982] via-[#FFF1CC] to-[#D4B982] bg-[length:200%_auto] bg-clip-text pr-1.5 font-serif font-normal italic text-transparent transition-all duration-500 hover:tracking-[0.04em] hover:drop-shadow-[0_0_28px_rgba(230,206,154,0.55)]"
              >
                Modern
              </motion.em>
            </span>
            <span className="inline-block origin-left transition-all duration-500 ease-[var(--ease-royal)] hover:tracking-[0.035em] hover:text-champagne">
              Expression
            </span>
          </Lines>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: START + 0.45 }}
            className="mt-3.5 max-w-[29rem] text-[0.88rem] leading-[1.65] text-ivory/85 transition-colors duration-500 hover:text-ivory sm:mt-6 sm:max-w-[31rem] sm:text-[1.04rem] sm:leading-[1.75] 2xl:max-w-[36rem] 2xl:text-[1.18rem]"
          >
            Exquisite gold jewellery crafted with precision, elegance, and a modern touch to celebrate your
            unique style.
          </motion.p>

          {/* Dual Interactive CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: START + 0.52 }}
            className="mt-5 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:items-center sm:gap-4"
          >
            <motion.a
              href="#collections"
              whileHover={{ y: -3, scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              transition={{ duration: 0.28, ease: EASE }}
              className="group relative inline-flex w-full items-center justify-center gap-3.5 overflow-hidden bg-gradient-to-r from-[#D9C08C] via-[#ECD7A8] to-[#C49E5C] px-7 py-3.5 text-[0.74rem] font-semibold uppercase tracking-[0.2em] text-[#320A15] shadow-[0_12px_34px_rgba(217,192,140,0.26)] ring-1 ring-inset ring-white/45 transition-all duration-500 hover:shadow-[0_18px_46px_rgba(217,192,140,0.48)] hover:ring-white/80 sm:w-auto sm:px-8 sm:py-4 sm:text-[0.78rem]"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-20 bg-gradient-to-r from-transparent via-white/55 to-transparent transition-all duration-700 ease-out group-hover:left-[140%]"
              />
              <span className="relative">Explore Collections</span>
              <ArrowRight
                size={15}
                strokeWidth={2}
                className="relative transition-transform duration-300 group-hover:translate-x-1.5"
              />
            </motion.a>

            <motion.a
              href={links.wa()}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.985 }}
              transition={{ duration: 0.28, ease: EASE }}
              className="group relative inline-flex w-full items-center justify-center gap-2.5 overflow-hidden border border-gold/55 bg-maroon/45 px-6 py-3 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-champagne backdrop-blur-sm transition-colors duration-500 hover:border-champagne hover:text-maroon sm:w-auto sm:py-4 sm:text-[0.76rem]"
            >
              <span
                aria-hidden
                className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-champagne transition-transform duration-500 ease-[var(--ease-royal)] group-hover:scale-y-100"
              />
              <MessageCircle size={14} strokeWidth={1.7} className="transition-transform duration-300 group-hover:scale-110" />
              <span>Book a Viewing</span>
            </motion.a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
