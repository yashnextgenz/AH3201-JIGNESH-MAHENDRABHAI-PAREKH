"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronRight, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { EASE } from "./motion";
import { BRAND, CONTACT, links } from "@/lib/site";

const COLLECTION_MENU = [
  { label: "Pendants & Pendant Sets", href: "/collections/pendant-sets" },
  { label: "Mangalsutra Pendants", href: "/collections/necklace-sets" },
  { label: "Earrings & Hangings", href: "/collections/earrings" },
  { label: "Bangles & Bracelets", href: "/collections/bangles-bracelets" },
  { label: "Ladies & Gents Rings", href: "/collections/rings" },
  {
    label: "Traditional Jewellery",
    href: "/collections/traditional",
    children: [
      { label: "Rajwadi Bali", href: "/collections/traditional" },
      { label: "Single Stone Bali", href: "/collections/traditional" },
      { label: "Bugadi", href: "/collections/traditional" },
      { label: "Elegant Nosepins", href: "/collections/traditional" },
    ],
  },
];

const HEADER_NAV = [
  { label: "Home", href: "#home", id: "home" },
  { label: "Collections", href: "#collections", id: "collections", hasDropdown: true },
  { label: "Craftsmanship", href: "#craftsmanship", id: "craftsmanship" },
  { label: "About", href: "#story", id: "story" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export default function Header({ home = true }: { home?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [subOpen, setSubOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!home) return;
    const ids = ["home", "collections", "craftsmanship", "story", "contact"];
    const updateActive = () => {
      const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
      if (!els.length) return;

      // Snap to last section when near bottom of page
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActive(els[els.length - 1].id);
        return;
      }

      const trigger = window.innerHeight * 0.38;
      let current = els[0].id;
      for (const el of els) {
        if (el.getBoundingClientRect().top <= trigger) {
          current = el.id;
        }
      }
      setActive(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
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
            : "bg-transparent py-5 md:py-6"
        }`}
      >
        <div className="mx-auto grid max-w-[1400px] grid-cols-[1fr_auto] items-center gap-6 px-5 md:px-10 lg:grid-cols-[1fr_auto_1fr]">
          <Link href="/" aria-label={`${BRAND.name} home`} className="justify-self-start" onClick={() => setOpen(false)}>
            <Logo tone="light" className="[&_svg]:h-11 md:[&_svg]:h-13 [&_span_span:first-child]:text-[1.25rem] md:[&_span_span:first-child]:text-[1.55rem]" />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {HEADER_NAV.map((n) =>
              n.hasDropdown ? (
                <div
                  key={n.id}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <Link
                    href={href(n.href)}
                    onClick={() => setDropdownOpen(false)}
                    className={`group relative flex items-center gap-1 py-2 text-[0.86rem] font-normal tracking-[0.04em] transition-colors duration-300 ${
                      active === n.id && home ? "text-ivory" : "text-ivory/85 hover:text-champagne"
                    }`}
                  >
                    <span className="relative block overflow-hidden">
                      <span className="block transition-transform duration-300 ease-[var(--ease-royal)] group-hover:-translate-y-full">
                        {n.label}
                      </span>
                      <span
                        aria-hidden
                        className="absolute inset-x-0 top-0 block translate-y-full text-champagne transition-transform duration-300 ease-[var(--ease-royal)] group-hover:translate-y-0"
                      >
                        {n.label}
                      </span>
                    </span>
                    <ChevronDown
                      size={14}
                      strokeWidth={1.6}
                      className={`transition-transform duration-300 ${dropdownOpen ? "rotate-180" : ""}`}
                    />
                    <span
                      className={`absolute bottom-0.5 left-0 h-[1.5px] w-full origin-left bg-champagne transition-transform duration-500 ease-[var(--ease-royal)] ${
                        active === n.id && home ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.22, ease: EASE }}
                        className="absolute left-1/2 top-full w-64 -translate-x-1/2 pt-2"
                      >
                        <div className="border border-gold/30 bg-maroon/95 p-1.5 shadow-2xl backdrop-blur-md">
                          {COLLECTION_MENU.map((c) =>
                            c.children ? (
                              <div
                                key={c.label}
                                className="relative"
                                onMouseEnter={() => setSubOpen(true)}
                                onMouseLeave={() => setSubOpen(false)}
                              >
                                <div className="flex items-center justify-between">
                                  <Link
                                    href={c.href}
                                    onClick={() => {
                                      setDropdownOpen(false);
                                      setSubOpen(false);
                                    }}
                                    className="flex flex-1 items-center justify-between px-3.5 py-2 text-[0.82rem] text-ivory/85 transition-all duration-300 hover:translate-x-1 hover:bg-white/10 hover:text-champagne"
                                  >
                                    <span>{c.label}</span>
                                    <ChevronRight
                                      size={14}
                                      strokeWidth={1.6}
                                      className={`transition-transform duration-300 ${subOpen ? "translate-x-0.5 text-champagne" : ""}`}
                                    />
                                  </Link>
                                </div>

                                <AnimatePresence>
                                  {subOpen && (
                                    <motion.div
                                      initial={{ opacity: 0, x: -6 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      exit={{ opacity: 0, x: -6 }}
                                      transition={{ duration: 0.18, ease: EASE }}
                                      className="absolute left-full top-0 w-52 pl-1.5"
                                    >
                                      <div className="border border-gold/30 bg-maroon/95 p-1.5 shadow-2xl backdrop-blur-md">
                                        {c.children.map((sub) => (
                                          <Link
                                            key={sub.label}
                                            href={sub.href}
                                            onClick={() => {
                                              setDropdownOpen(false);
                                              setSubOpen(false);
                                            }}
                                            className="block px-3.5 py-2 text-[0.8rem] text-ivory/85 transition-all duration-300 hover:translate-x-1 hover:bg-white/10 hover:text-champagne"
                                          >
                                            {sub.label}
                                          </Link>
                                        ))}
                                      </div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            ) : (
                              <Link
                                key={c.label}
                                href={c.href}
                                onClick={() => setDropdownOpen(false)}
                                className="block px-3.5 py-2 text-[0.82rem] text-ivory/85 transition-all duration-300 hover:translate-x-1 hover:bg-white/10 hover:text-champagne"
                              >
                                {c.label}
                              </Link>
                            ),
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={n.id}
                  href={href(n.href)}
                  className={`group relative py-2 text-[0.86rem] font-normal tracking-[0.04em] transition-colors duration-300 ${
                    active === n.id && home ? "text-ivory" : "text-ivory/80 hover:text-champagne"
                  }`}
                >
                  <span className="relative block overflow-hidden">
                    <span className="block transition-transform duration-300 ease-[var(--ease-royal)] group-hover:-translate-y-full">
                      {n.label}
                    </span>
                    <span
                      aria-hidden
                      className="absolute inset-x-0 top-0 block translate-y-full text-champagne transition-transform duration-300 ease-[var(--ease-royal)] group-hover:translate-y-0"
                    >
                      {n.label}
                    </span>
                  </span>
                  <span
                    className={`absolute bottom-0.5 left-0 h-[1.5px] w-full origin-left bg-champagne transition-transform duration-500 ease-[var(--ease-royal)] ${
                      active === n.id && home ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-5 justify-self-end">
            <a
              href={links.tel}
              className="group relative hidden items-center gap-2.5 border border-gold/45 bg-maroon/30 px-5 py-2.5 text-[0.74rem] font-medium uppercase tracking-[0.2em] text-champagne backdrop-blur-sm transition-colors duration-500 hover:border-champagne hover:text-maroon lg:inline-flex"
            >
              <span
                aria-hidden
                className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-champagne transition-transform duration-500 ease-[var(--ease-royal)] group-hover:scale-y-100"
              />
              <Phone size={12} strokeWidth={1.7} />
              <span>Enquire</span>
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
            className="jali-wrap fixed inset-0 z-[45] flex flex-col overflow-y-auto bg-maroon px-6 pb-8 pt-24 lg:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 2.5rem) 2.5rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <div className="jali pointer-events-none absolute inset-0 opacity-[0.07]" aria-hidden />
            <nav className="relative flex flex-1 flex-col justify-center gap-1" aria-label="Mobile">
              {HEADER_NAV.map((n, i) => (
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
                    className="flex items-baseline gap-4 py-3 font-display text-[clamp(1.85rem,7vw,2.6rem)] leading-none text-ivory"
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
