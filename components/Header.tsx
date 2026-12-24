"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { EASE } from "./motion";
import { BRAND, CONTACT, NAV, links } from "@/lib/site";

export default function Header({ home = true }: { home?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!home) return;
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [home]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const href = (h: string) => (home ? h : `/${h}`);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,padding] duration-700 ${
          scrolled || open
            ? "bg-maroon/95 py-3 shadow-[0_1px_0_rgba(184,149,91,0.25)] backdrop-blur-sm"
            : "bg-transparent py-5 md:py-7"
        }`}
      >
        <div className="mx-auto grid max-w-[1500px] grid-cols-[1fr_auto] items-center gap-6 px-5 md:px-10 lg:grid-cols-[1fr_auto_1fr]">
          <Link href="/" aria-label={`${BRAND.name} home`} className="justify-self-start" onClick={() => setOpen(false)}>
            <Logo tone="light" className="[&_svg]:h-9 md:[&_svg]:h-11 [&_span:first-of-type]:text-[1.35rem] md:[&_span:first-of-type]:text-[1.7rem]" />
          </Link>

          <nav className="hidden items-center gap-10 lg:flex" aria-label="Primary">
            {NAV.map((n) => (
              <Link
                key={n.id}
                href={href(n.href)}
                className={`label group relative py-2 transition-colors duration-500 ${
                  active === n.id && home ? "text-champagne" : "text-ivory/75 hover:text-champagne"
                }`}
              >
                {n.label}
                <span
                  className={`absolute -bottom-0.5 left-1/2 h-px w-full -translate-x-1/2 bg-gold transition-transform duration-700 ease-[var(--ease-royal)] ${
                    active === n.id && home ? "scale-x-100" : "scale-x-0 group-hover:scale-x-50"
                  }`}
                />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-5 justify-self-end">
            <a
              href={links.tel}
              className="label hidden items-center gap-2 border border-gold/60 px-6 py-3 text-champagne transition-colors duration-500 hover:bg-gold hover:text-maroon lg:inline-flex"
            >
              <Phone size={13} strokeWidth={1.6} /> Enquire
            </a>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="relative z-[60] flex h-12 w-12 items-center justify-center lg:hidden"
            >
              <span className="relative block h-3 w-7">
                <span
                  className={`absolute left-0 h-px w-full bg-champagne transition-all duration-500 ease-[var(--ease-royal)] ${
                    open ? "top-1/2 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute right-0 h-px bg-champagne transition-all duration-500 ease-[var(--ease-royal)] ${
                    open ? "top-1/2 w-full -rotate-45" : "bottom-0 w-4/5"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            className="jali-wrap fixed inset-0 z-[45] flex flex-col overflow-y-auto bg-maroon px-7 pb-10 pt-28 lg:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 2.5rem) 2.5rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <div className="jali pointer-events-none absolute inset-0 opacity-[0.07]" aria-hidden />
            <nav className="relative flex flex-1 flex-col justify-center gap-1" aria-label="Mobile">
              {NAV.map((n, i) => (
                <motion.div
                  key={n.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.07, duration: 0.8, ease: EASE }}
                  className="border-b border-gold/15"
                >
                  <Link
                    href={href(n.href)}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 py-3.5 font-display text-[2.6rem] leading-none text-ivory"
                  >
                    <span className="label !text-[0.66rem] text-gold">0{i + 1}</span>
                    {n.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div
              className="relative mt-8 space-y-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.75, duration: 0.8 }}
            >
              <a
                href={links.wa()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold label w-full justify-center"
              >
                <MessageCircle size={16} strokeWidth={1.6} /> WhatsApp Enquiry
              </a>
              <a href={links.tel} className="block text-center font-display text-xl text-champagne">
                {CONTACT.phoneDisplay}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
